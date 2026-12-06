'use client'
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { startPreviewAutoDemo } from '../utils/previewAutoDemo'
import { installPreviewCanvasGate } from '../utils/previewCanvasGate'

installPreviewCanvasGate()

/** Self-contained signal used by auto-playing previews. No global state. */
export const PREVIEW_INTERACTION_EVENT = 'uihub:preview-interaction'

interface PreviewInteractionProviderProps {
    children: ReactNode
    className?: string
    style?: CSSProperties
    onInteractStart?: () => void
    centerContent?: boolean
    /** Use held-state demo (buttons/text) while idle; still stops on pointer entry. */
    persistAutoDemo?: boolean
    /** Rapid replay instead of held state (buttons). */
    replayAutoDemo?: boolean
    /** Periodically activate carousel/nav controls in the preview. */
    autoClickAutoDemo?: boolean
    /** Enables synthetic idle demo. Disabled by default so previews wait for user interaction. */
    autoDemo?: boolean
    /** Keep inner content interactive while idle so native scroll gestures land on it. */
    allowIdlePointerEvents?: boolean
}

export function PreviewInteractionProvider({ children, className = '', style, onInteractStart, centerContent = false, persistAutoDemo = false, replayAutoDemo = false, autoClickAutoDemo = false, autoDemo = false, allowIdlePointerEvents = false }: PreviewInteractionProviderProps) {
    const ref = useRef<HTMLDivElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)
    const [isInteracting, setIsInteracting] = useState(false)
    const pausedAnimationsRef = useRef(new Map<Animation, { restart: boolean }>())

    useLayoutEffect(() => {
        const content = contentRef.current
        if (!content) return

        // When autoDemo is enabled, keep animations running even while idle.
        if (isInteracting || autoDemo) {
            for (const [animation, record] of pausedAnimationsRef.current) {
                try {
                    if (record.restart) animation.currentTime = 0
                    animation.play()
                } catch {
                    // Animation no longer controls a live effect.
                }
            }
            pausedAnimationsRef.current.clear()
            return
        }

        const suspend = () => {
            if (typeof content.getAnimations !== 'function') return
            for (const animation of content.getAnimations({ subtree: true })) {
                if (pausedAnimationsRef.current.has(animation)) continue
                if (typeof CSSTransition !== 'undefined' && animation instanceof CSSTransition) continue
                if (animation.playState !== 'running') continue
                const timing = animation.effect?.getComputedTiming()
                if (!timing) continue
                try {
                    // Hold finite mount animations on their final frame so the
                    // component stays readable; infinite loops wait on frame 0.
                    if (Number.isFinite(timing.endTime)) {
                        animation.currentTime = timing.endTime
                        pausedAnimationsRef.current.set(animation, { restart: true })
                    } else {
                        pausedAnimationsRef.current.set(animation, { restart: false })
                    }
                    animation.pause()
                } catch {
                    // Non-controllable animations are left untouched.
                }
            }
        }

        suspend()
        const observer = new MutationObserver(suspend)
        observer.observe(content, {
            subtree: true,
            childList: true,
            attributes: true,
            attributeFilter: ['class', 'style'],
        })
        const timer = window.setInterval(suspend, 300)
        return () => {
            observer.disconnect()
            window.clearInterval(timer)
        }
    }, [isInteracting, autoDemo])
    const update = (active: boolean) => {
        setIsInteracting(active)
        if (active) onInteractStart?.()
        const el = ref.current
        if (!el) return
        el.dataset.previewInteracting = active ? 'true' : 'false'
        el.dispatchEvent(new CustomEvent(PREVIEW_INTERACTION_EVENT, { bubbles: true, detail: { active } }))
    }

    useEffect(() => {
        // Synthetic auto-demo is intentionally disabled: previews must stay static
        // until the user hovers/interacts with the preview area.
        if (!autoDemo || !persistAutoDemo || isInteracting) return
        return startPreviewAutoDemo(contentRef.current, true, replayAutoDemo, autoClickAutoDemo)
    }, [autoDemo, persistAutoDemo, replayAutoDemo, autoClickAutoDemo, isInteracting])

    useEffect(() => {
        if (!autoDemo || persistAutoDemo || isInteracting) return
        return startPreviewAutoDemo(contentRef.current, false)
    }, [autoDemo, isInteracting, persistAutoDemo])

    return (
        <div
            ref={ref}
            data-preview-root="true"
            data-preview-interacting={isInteracting ? 'true' : 'false'}
            className={`pointer-events-auto w-full h-full ${className}`}
            style={style}
            onPointerEnter={() => update(true)}
            onPointerDown={() => update(true)}
            onTouchStart={() => update(true)}
            onWheel={() => update(true)}
            onPointerLeave={() => update(false)}
            onPointerCancel={() => update(false)}
            onFocusCapture={() => update(true)}
            onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) update(false)
            }}
        >
            <div
                ref={contentRef}
                onClick={(e) => {
                    // Keep synthetic auto-demo clicks inside the preview so parent cards never navigate on scroll
                    if (!e.isTrusted || e.defaultPrevented) {
                        e.stopPropagation();
                    }
                }}
                className={`uihub-preview-surface w-full h-full ${centerContent ? 'flex items-center justify-center' : ''} ${allowIdlePointerEvents || isInteracting ? 'pointer-events-auto' : 'pointer-events-none'}`}
            >
                {children}
            </div>
        </div>
    )
}

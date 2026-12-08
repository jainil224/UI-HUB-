/**
 * Clipboard writes with a legacy fallback.
 *
 * `navigator.clipboard` is missing on insecure origins (plain http on a LAN
 * address, some in-app browsers) and rejects when the document is not focused.
 * The textarea + `execCommand` path keeps copy working there so a click always
 * produces either a real copy or an explicit failure the UI can surface.
 */
export const writeClipboardText = async (text: string): Promise<boolean> => {
    try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            await navigator.clipboard.writeText(text);
            return true;
        }
    } catch {
        // Fall through to the legacy path below.
    }

    if (typeof document === 'undefined' || !document.body) return false;

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.setAttribute('aria-hidden', 'true');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '0';
    textarea.style.width = '1px';
    textarea.style.height = '1px';
    textarea.style.padding = '0';
    textarea.style.border = '0';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);

    const selection = typeof document.getSelection === 'function' ? document.getSelection() : null;
    const previousRange = selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null;

    try {
        textarea.select();
        textarea.setSelectionRange(0, text.length);
        return document.execCommand('copy');
    } catch {
        return false;
    } finally {
        document.body.removeChild(textarea);
        if (selection && previousRange) {
            selection.removeAllRanges();
            selection.addRange(previousRange);
        }
    }
};

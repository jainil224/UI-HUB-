import { useEffect, useRef, useState } from 'react';
import {
  Bell,
  BellOff,
  Bluetooth,
  Flashlight,
  Lock,
  Moon,
  Plane,
  Radio,
  RotateCw,
  Sun,
  Timer,
  Unlock,
  Volume2,
  VolumeX,
  Wifi,
} from 'lucide-react';
import { AnimatedFlow } from '../lightswind/animated-flow';
import {
  LiquidGlassControl,
  LiquidGlassControlCenter,
  LiquidGlassControlGroup,
  LiquidGlassControlGroupItem,
  LiquidGlassControlSlider,
  LiquidGlassNowPlaying,
} from '../lightswind/liquid-glass-control-center';
import {
  LiquidGlassScene,
  LiquidGlassSource,
  type LiquidGlassMaterial,
} from '../lightswind/liquid-glass-core';

interface CliConnectBrandPanelProps {
    className?: string;
}

/** Brand-blue fluid gradient tuned to the right-side auth UI palette. */
const DIRECT_CONNECT_COLORS = ['#000000', '#031738', '#3D5CFF', '#8CA4FF', '#FFFFFF'];

const symbol = (Icon: typeof Wifi) => <Icon strokeWidth={1.8} />;

/**
 * Right-hand brand surface for the CLI Direct Connect page.
 *
 * The animated WebGL gradient stays visible underneath; an Apple-style liquid
 * glass Control Center floats above it, refracting the live canvas through the
 * WebGL2 glass engine. No extra badges, headings or tags compete with the glass.
 */
export function CliConnectBrandGradient({ className = '' }: { className?: string }) {
    return (
        <AnimatedFlow
            theme="dark"
            variant="custom"
            colors={DIRECT_CONNECT_COLORS}
            flowSpeed={0.85}
            zoomScale={1.15}
            distortionWarp={2.6}
            colorContrast={1.35}
            filmGrain={0.35}
            vignetteStrength={0.45}
            rotationAngle={12}
            interactive
            className={className}
        />
    );
}

const CliConnectBrandPanel = ({ className = '' }: CliConnectBrandPanelProps) => {
    const stageRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [flowCanvas, setFlowCanvas] = useState<HTMLCanvasElement | null>(null);

    const [airplane, setAirplane] = useState(false);
    const [wifi, setWifi] = useState(true);
    const [bluetooth, setBluetooth] = useState(true);
    const [silent, setSilent] = useState(false);
    const [rotation, setRotation] = useState(false);
    const [torch, setTorch] = useState(false);
    const [timer, setTimer] = useState(false);
    const [focus, setFocus] = useState(1);
    const [brightness, setBrightness] = useState(72);
    const [volume, setVolume] = useState(60);
    const [playing, setPlaying] = useState(false);

    useEffect(() => {
        setFlowCanvas(stageRef.current?.querySelector('canvas') ?? null);
    }, []);
    canvasRef.current = flowCanvas;

    const material: LiquidGlassMaterial = 'regular';

    return (
        <LiquidGlassScene
            appearance="dark"
            className={`relative flex h-full min-h-0 items-center justify-center overflow-hidden rounded-sm border-2 border-white/20 bg-black p-5 lg:p-8 ${className}`}
        >
            <div ref={stageRef} className="absolute inset-0">
                <CliConnectBrandGradient className="h-full w-full min-h-0" />
            </div>
            {flowCanvas ? <LiquidGlassSource target={canvasRef} /> : null}

            <div className="relative z-10 flex w-full items-center justify-center overflow-y-auto auth-scrollbar py-4">
                <LiquidGlassControlCenter material={material} tint={0.5} specular>
                    <LiquidGlassControlGroup label="Network">
                        <LiquidGlassControlGroupItem
                            label="Airplane Mode"
                            color="gold"
                            icon={symbol(Plane)}
                            checked={airplane}
                            onChange={(next) => {
                                setAirplane(next);
                                if (next) {
                                    setWifi(false);
                                    setBluetooth(false);
                                }
                            }}
                        />
                        <LiquidGlassControlGroupItem
                            label="Wi-Fi"
                            icon={symbol(Wifi)}
                            checked={wifi}
                            onChange={(next) => {
                                setWifi(next);
                                if (next) setAirplane(false);
                            }}
                        />
                        <LiquidGlassControlGroupItem
                            label="Bluetooth"
                            icon={symbol(Bluetooth)}
                            checked={bluetooth}
                            onChange={(next) => {
                                setBluetooth(next);
                                if (next) setAirplane(false);
                            }}
                        />
                        <LiquidGlassControlGroupItem
                            label="Hotspot"
                            color="emerald"
                            icon={symbol(Radio)}
                            checked={false}
                            onChange={() => undefined}
                        />
                    </LiquidGlassControlGroup>

                    <LiquidGlassNowPlaying
                        title="Not Playing"
                        playing={playing}
                        onPlayingChange={setPlaying}
                    />

                    <LiquidGlassControlSlider
                        label="Brightness"
                        color="yellow"
                        value={brightness}
                        onChange={setBrightness}
                        icon={symbol(Sun)}
                    />
                    <LiquidGlassControlSlider
                        label="Volume"
                        color="cyan"
                        value={volume}
                        onChange={setVolume}
                        icon={(value) => (value > 0 ? symbol(Volume2) : symbol(VolumeX))}
                    />

                    <LiquidGlassControl
                        label="Silent Mode"
                        color="danger"
                        icon={silent ? symbol(BellOff) : symbol(Bell)}
                        checked={silent}
                        onChange={setSilent}
                    />
                    <LiquidGlassControl
                        label="Rotation Lock"
                        color="danger"
                        icon={rotation ? symbol(Lock) : symbol(Unlock)}
                        checked={rotation}
                        onChange={setRotation}
                    />
                    <LiquidGlassControl
                        label="Timer"
                        color="gold"
                        icon={symbol(Timer)}
                        checked={timer}
                        onChange={setTimer}
                    />
                    <LiquidGlassControl
                        label="Torch"
                        color="primary"
                        icon={symbol(Flashlight)}
                        checked={torch}
                        onChange={setTorch}
                    />

                    <LiquidGlassControl
                        wide
                        disc
                        chevron
                        label={['Focus', 'Do Not Disturb', 'Personal'][focus]}
                        color="accent"
                        icon={symbol(Moon)}
                        checked={focus > 0}
                        onChange={() => setFocus((focus + 1) % 3)}
                    />
                    <LiquidGlassControl
                        label="Mirror"
                        color="primary"
                        icon={symbol(RotateCw)}
                        checked={false}
                        onChange={() => undefined}
                    />
                </LiquidGlassControlCenter>
            </div>
        </LiquidGlassScene>
    );
};

export default CliConnectBrandPanel;
import { GrainGradient } from "@paper-design/shaders-react";

export interface CornerGrainGradientProps {
  /** Animation speed for the shader motion. */
  speed?: number;
  /** Overall scale of the gradient pattern. */
  scale?: number;
  /** Rotation angle in degrees. */
  rotation?: number;
  /** Horizontal offset of the gradient pattern. */
  offsetX?: number;
  /** Vertical offset of the gradient pattern. */
  offsetY?: number;
  /** Softness of the gradient edges. */
  softness?: number;
  /** Intensity of the gradient colors. */
  intensity?: number;
  /** Noise/grain amount applied over the gradient. */
  noise?: number;
  /** Shader shape mode. */
  shape?: "corners" | "wave" | "dots" | "truchet" | "ripple" | "blob" | "sphere";
  /** Frame value used by the shader animation. */
  frame?: number;
  /** Gradient color stops. */
  colors?: string[];
  /** Background color behind the gradient. */
  colorBack?: string;
  /** Additional class names for the shader element. */
  className?: string;
  /** Optional content rendered above the gradient. */
  children?: React.ReactNode;
}

/**
 * CornerGrainGradient
 * A full-bleed grain shader gradient background extracted as a standalone UI component.
 * Uses @paper-design/shaders-react GrainGradient with warm corner lighting.
 */
export default function CornerGrainGradient({
  speed = 1,
  scale = 1,
  rotation = 0,
  offsetX = 0,
  offsetY = 0,
  softness = 0.5,
  intensity = 0.5,
  noise = 0.25,
  shape = "corners",
  frame = 2854.5,
  colors = ["#FFFFFF", "#FC7819", "#FC7819", "#FFFFFF"],
  colorBack = "#00000000",
  className = "absolute inset-0 bg-black",
  children,
}: CornerGrainGradientProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      <GrainGradient
        speed={speed}
        scale={scale}
        rotation={rotation}
        offsetX={offsetX}
        offsetY={offsetY}
        softness={softness}
        intensity={intensity}
        noise={noise}
        shape={shape}
        frame={frame}
        colors={colors}
        colorBack={colorBack}
        className={className}
      />
      {children ? <div className="relative z-10 h-full w-full">{children}</div> : null}
    </div>
  );
}

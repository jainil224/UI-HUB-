// Credit: User-provided button snippet (adapted for UI HUB)
// Original structure preserved: .button / .blob1 / .inner with radial gradients.

import React from "react";
import "./RealismButton.css";

export interface RealismButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}

export function RealismButton({
  label = "Realism",
  className = "",
  type = "button",
  ...props
}: RealismButtonProps) {
  return (
    <button type={type} className={`realism-btn ${className}`.trim()} {...props}>
      <div className="realism-btn-blob1" />
      <div className="realism-btn-blob2" />
      <div className="realism-btn-inner">{label}</div>
    </button>
  );
}

export default RealismButton;

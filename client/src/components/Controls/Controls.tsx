import "./Controls.css";

interface ControlsProps {
  onZoomIn: () => void
  onZoomOut: () => void
  onCenter: () => void
}

function Controls({ onZoomIn, onZoomOut, onCenter }: ControlsProps) {
  return (
    <div>
      <button
        className="control-button zoom-in"
        onClick={onZoomIn}
      >+</button>
      <button
        className="control-button zoom-out"
        onClick={onZoomOut}
      >-</button>
      <button
        className="control-button center"
        onClick={onCenter}
      >⊙</button>
    </div>
  )
}

export default Controls;

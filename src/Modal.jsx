import "./Modal.css";

export function Modal(props) {
  if (!props.show) {
    return null;
  }

  return (
    <div className="modal-background">
      <div className="modal-main">
        {props.children}
        <button className="close" onClick={props.onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

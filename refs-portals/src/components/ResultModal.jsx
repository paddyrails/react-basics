import { forwardRef, useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";

const ResultModal = forwardRef(function ResultModal(props, ref) {
  const dialogRef = useRef();

  useImperativeHandle(ref, () => ({
    show() {
      dialogRef.current.showModal();
    },
  }));

  return createPortal(
    <dialog className="result-modal" ref={dialogRef} onClose={props.resetTimer}>
      <h2>YOur Resullt</h2>
      <p>{props.targetTime}</p>
      <form method="dialog" onSubmit={props.resetTimer}>
        <button>Close</button>
      </form>
    </dialog>,
    document.getElementById("modal"),
  );
});

export default ResultModal;

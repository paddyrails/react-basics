import { useState, useRef, useEffect } from "react";
import ResultModal from "./ResultModal";

const TimerChallenge = ({ title, targetTime }) => {
  const [showModal, setShowModal] = useState(false);
  const dialogRef = useRef();

  const handleButtonClick = () => {
    setShowModal(true);
  };

  useEffect(() => {
    console.log(showModal);
  });

  const resetTimer = () => {
    setShowModal(false);
  };

  useEffect(() => {
    console.log("is this called");
    if (showModal) {
      dialogRef.current.show();
    }
  }, [showModal]);

  return (
    <>
      <ResultModal
        ref={dialogRef}
        targetTime={targetTime}
        resetTimer={resetTimer}
      />
      <section>
        <h2>{title}</h2>
        <button onClick={handleButtonClick}>Show Modal</button>
      </section>
    </>
  );
};

export default TimerChallenge;

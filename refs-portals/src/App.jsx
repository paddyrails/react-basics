import { useState } from "react";
import "./App.css";
import TimerChallenge from "./components/TimerChallenge";

function App() {
  return (
    <>
      <div>
        <TimerChallenge title="Timer Challenge" targetTime={200} />
      </div>
    </>
  );
}

export default App;

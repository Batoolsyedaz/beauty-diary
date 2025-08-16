import React, { useState } from "react";

const RoutineTracker = () => {
  const [routine, setRoutine] = useState([]);
  const [input, setInput] = useState("");

  const addRoutine = () => {
    if(input.trim() !== "") {
      setRoutine([...routine, input]);
      setInput("");
    }
  };

  return (
    <div>
      <h1>Daily Routine Tracker</h1>
      <p>Log your skincare or makeup routine.</p>
      <div className="routine-form">
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Add routine step..." />
        <button onClick={addRoutine}>Add</button>
      </div>
      <ul className="routine-list">
        {routine.map((step, idx) => (
          <li key={idx}>{step}</li>
        ))}
      </ul>
    </div>
  );
};

export default RoutineTracker;

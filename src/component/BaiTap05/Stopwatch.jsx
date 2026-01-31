/* eslint-disable no-unused-vars */
import React, { useState, useRef } from "react";
import "./Stopwatch.css";

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const [lapName, setLapName] = useState("");

  const intervalRef = useRef(null);

  const inputRef = useRef(null);

  const startTimer = () => {
    if (isRunning) return;
    setIsRunning(true);

    intervalRef.current = setInterval(() => {
      setTime((prevTime) => prevTime + 10);
    }, 10);
  };

  const pauseTimer = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };

  const addLap = () => {
    if (time === 0) return;
    const newLap = {
      id: Date.now(),
      name: lapName || `Lap ${laps.length + 1}`,
      value: time,
    };
    setLaps([newLap, ...laps]);
    setLapName("");

    inputRef.current.focus();
  };

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}:${milliseconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="stopwatch-container">
      <h2>Bài tập 05: Stopwatch</h2>

      <div className="display">{formatTime(time)}</div>

      <div className="controls">
        {!isRunning ? (
          <button className="btn start" onClick={startTimer}>
            Start
          </button>
        ) : (
          <button className="btn pause" onClick={pauseTimer}>
            Pause
          </button>
        )}
        <button className="btn reset" onClick={resetTimer}>
          Reset
        </button>
      </div>

      <div className="lap-input-group">
        <input
          ref={inputRef}
          type="text"
          placeholder="Nhập tên vòng (Lap)..."
          value={lapName}
          onChange={(e) => setLapName(e.target.value)}
        />
        <button className="btn lap" onClick={addLap}>
          Add Lap
        </button>
      </div>

      <ul className="lap-list">
        {laps.map((lap, index) => (
          <li key={lap.id}>
            <span>{lap.name}</span>
            <strong>{formatTime(lap.value)}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Stopwatch;

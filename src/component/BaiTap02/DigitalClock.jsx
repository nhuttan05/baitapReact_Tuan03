import React, { useEffect, useState } from "react";

function DigitalClock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timerId);
  });

  return (
    <div>
      <h2>Bài Tập 02</h2>
      {time}
    </div>
  );
}

export default DigitalClock;

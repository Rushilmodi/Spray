import React, { useState, useEffect } from "react";
import { FaStopwatch } from "react-icons/fa";

const CountdownTimer = () => {
  const calculateTimeLeft = () => {
    const targetDate = new Date("2025-12-31T23:59:59"); 
    const now = new Date();
    const difference = targetDate - now;

    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer); // cleanup
  }, []);

  return (
    <div className="flex items-center bg-black text-white rounded-xl w-60 mt-3 px-5 py-2 shadow-md">
      <FaStopwatch className="text-lg mr-3 text-gray-300" />
      <div className="flex space-x-2 text-lg font-bold">
        <span>{timeLeft.days.toString().padStart(3, "0")}</span>
        <span>:</span>
        <span>{timeLeft.hours.toString().padStart(2, "0")}</span>
        <span>:</span>
        <span>{timeLeft.minutes.toString().padStart(2, "0")}</span>
        <span>:</span>
        <span>{timeLeft.seconds.toString().padStart(2, "0")}</span>
      </div>
    </div>
  );
};

export default CountdownTimer;

import "./App.css";
import { useState, useEffect } from "react";

const App = () => {
  // State to store the current time
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update the current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    // Cleanup function to clear the interval
    return () => clearInterval(timer);
  }, []);

  // Helper function to format time with leading zero
  const formatTimeWithLeadingZero = (num) => {
    return num < 10 ? `0${num}` : num;
  };

  // Helper function to format hour (12-hour format)
  const formatHour = (hour) => {
    return hour == 0 ? 12 : hour > 12 ? hour - 12 : hour;
  };

  // Helper function to format date (weekday, day, month)
  const formatDate = (date) => {
    const options = {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    };
    return date.toLocaleDateString(undefined, options);
  };

  return (
    <>
      <div className="digital-clock">
        <h1>Digital Clock</h1>
        <div className="time">
          {formatTimeWithLeadingZero(formatHour(currentTime.getHours())) +
            " : " +
            formatTimeWithLeadingZero(currentTime.getMinutes()) +
            " : " +
            formatTimeWithLeadingZero(currentTime.getSeconds())}
          {currentTime.getHours() >= 12 ? " PM" : " AM"}
        </div>
        <div className="date">
          {formatDate(currentTime)}
          {/* {formatDate(currentTime) + " " + currentTime.getFullYear()} */}
        </div>
        {/* <div className="day">{currentTime.toLocaleDateString()}</div> */}
      </div>
    </>
  );
};

export default App;

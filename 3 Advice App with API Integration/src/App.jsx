import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [advice, setAdvice] = useState("");
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(0);

  const fetchAdvice = async () => {
    setLoading(true);

    const response = await fetch("https://api.adviceslip.com/advice", {
      cache: "no-cache", // prevent same advice
    });
    const data = await response.json();
    // console.log(data)
    setAdvice(data.slip.advice);
    setCount((prevCount) => prevCount + 1);
    setLoading(false);
  };

  useEffect(() => {
    fetchAdvice();
  }, []);

  return (
    <>
      <div className="bg-gray-200 flex flex-col justify-center items-center h-screen">
        <h1 className="text-2xl font-bold mb-4">
          Advice App with API Integration
        </h1>
        {loading ? <p>Loading...</p> : <p>{advice}</p>}
        {/* <p>{advice}</p> */}
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4"
          onClick={fetchAdvice}
        >
          Get Advice
        </button>
        <p className="mt-4">
          you have read <span className="font-bold text-red-500 ">{count}</span>{" "}
          pieces of advice
        </p>
      </div>
    </>
  );
}

export default App;

/*

usestate 

api -  https://api.adviceslip.com/advice

async await

state

useEffect


*/

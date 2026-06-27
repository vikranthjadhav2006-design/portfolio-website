import { useEffect, useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [count1, setCount1] = useState(0);
   
  

  function increase() {
    setCount(count + 1);
  }

  function increase1() {
    setCount1(count1 + 1);
  }

 

  useEffect(() => {
    console.log("component rendered");
  }, [count,count1]);

  return (
    <div>
      <h1>{count}</h1>
      <h1>{count1}</h1>
       
      <button onClick={increase}>Increment</button>
      <button onClick={increase1}>Increment</button>
       
    </div>
  );
}

export default App;

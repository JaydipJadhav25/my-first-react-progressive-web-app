import { useState } from "react";
import PWABadge from "./PWABadge.jsx";
import "./App.css";

function App() {
  // const [count, setCount] = useState(0);
  const[todos , setTodos] = useState(null);
//  async function fetchTodos(){
//   try {
//     const response = await fetch("https://dummyjson.com/todos");
//     const result = await response.json();
//     setTodos(result);

//   } catch (error) {
//     alert("server serroR!");
//   }
//  }



async function fetchTodos() {
  try {
    const response = await fetch("https://dummyjson.com/todos");
    const result = await response.json();

    setTodos(result);
    localStorage.setItem("todos", JSON.stringify(result));

  } catch (error) {
    const offlineData = localStorage.getItem("todos");
    if (offlineData) {
      setTodos(JSON.parse(offlineData));
    } else {
      alert("No offline data available");
    }
  }
}


  return (
    <>
     
      <h1>My frist PWA With Vite</h1>
      <h3>fetch data from server</h3>
      <div className="card">
  
         <button onClick={() => fetchTodos()}>
          fetch data
        </button>
         {
          !todos ? <>
          <p>
           no data fetch from server!
        </p>
          </>: <>
          <p>{
    JSON.stringify(todos)       
          }</p>
          </>
         }
      </div>
      

      <PWABadge />
    </>
  );
}

export default App;

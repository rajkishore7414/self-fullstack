import { useState } from 'react' 
import './App.css'

function App() {

  let color = "Red";

  const counter = useState(0)[0];
  const setCounter = useState(0)[1];
  console.log(counter)
  console.log(setCounter)

  // const changeColor = function()
  // {
  //   color = "Blue";
  //   console.log(color);
  // }

  return (
    <>
    <h1>My fav color is {color}!</h1>
    <button>Blue</button>
    </>
  )
}

export default App

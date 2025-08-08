import React from 'react'
import './App.css';

export default function App() {
  return (  
    <div className='work'>
        <h1>Calculator</h1>
        <input type="text" placeholder='Enter a number1' id="n1"/>
        <input type="text" placeholder='Enter a number2' id="n2"/>
        <input type="text" placeholder='Answer' readOnly id="ans"/> 
      <div>
        <button onClick={add1}>Add</button>
        <button onClick={sub1}>sub</button>
        <button onClick={mul1}>Mul</button>
        <button onClick={div1}>Div</button>
      </div>
    </div>

  )
}

  const a = document.getElementById("n1").value;
  const b = document.getElementById("n2").value;
  const ans=document.getElementById("ans");

const add1 = () =>{
  const c = Number(a)+Number(b)
  ans.value = c;
}
const sub1 = () =>{
  const c = Number(a)-Number(b)
  ans.value = c;
}
const mul1 = () =>{
  const c = Number(a)*Number(b)
  ans.value = c;
}
const div1 = () =>{
  const c = Number(a)/Number(b)
  ans.value = c;
}


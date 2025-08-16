import { useState } from 'react';
import './App.css';

function App() {
  const[count, setcount]=useState(0);
  const [step, setstep]=useState(1);
  return (
  
    <div className="App" style={{textAlign:"center",border:'3px solid black', margin:"250px",padding:"100px",marginTop:"150px"}}>
      <header  className="App-header">
       <h1><u>Counter App</u></h1>
      </header>
      <label style={{margin:"10px"}}> Enter Step Count:</label>
      <input id='o' type='number' placeholder='Default 1' value={step} onChange={f}/>
     <h2 style={{fontSize:"30px"}}>{count}</h2>
      <div>
<button style={{marginLeft:5,background:"green",padding:"10px"}} onClick={()=> setcount(count+step)}>Increment</button>
<button style={{marginLeft:5,background:"red",margin:"8px",padding:"10px"}} onClick={()=> setcount(count-step)}>Decrement</button>
<button style={{marginLeft:5,background:"aqua" ,padding:"10px"}} onClick={on}>Reset</button>
</div>  </div>
  );
  function on(){
 alert("starting from zero");
 setcount(0);

}
function f(){
 let e=document.getElementById("o").value
 setstep(Number(e)) 
}
}

export default App;

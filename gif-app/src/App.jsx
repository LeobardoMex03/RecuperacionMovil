import React from "react";
import { useState } from "react"
import Counter from "./counter";



function App() {
//Estado 


const [valorInput, setValorInput] = useState('');

const onChange = (evento) =>{
const valor = evento.target.value
  
  setValorInput(valor)
}


  return (
    <div className="App">
    
    <input  value={valorInput} onChange={onChange}/>
    <h1>Hola bienvenido {valorInput}</h1>

    <div>
      <Counter />
    </div>
    </div>
  

  )
}
export default App

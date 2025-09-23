import React from "react";
import { useState } from "react"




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

    </div>
  

  )
}
export default App
//api.giphy.com/v1/gifs/search
//hYgPfLbJtv9mwHqsZm9nFvlxey7krbTE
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
    <p>{valorInput}</p>
    
    </div>
  )
}

export default App

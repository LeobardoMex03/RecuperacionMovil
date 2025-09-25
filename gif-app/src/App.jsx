import React from "react";
import { useState } from "react"
import { Buscador } from "./Buscador";




function App() {
//Estado 


const [valorInput, setValorInput] = useState('')
const[gifs, setGifs] = useState([]);

const onChange = (evento) =>{
const valor = evento.target.value  
  setValorInput(valor)
}

const getGifs = async (query) =>{
  const url = `https://api.giphy.com/v1/gifs/search?api_key=hYgPfLbJtv9mwHqsZm9nFvlxey7krbTE&q=${query}`
  const response = await fetch(url)
  const dat = await response.json()
  return dat.data

}



const onSubmit = async (evento) =>{
  evento.preventDefault()
  const gifs = await getGifs(valorInput)
  setGifs(gifs)
}


  return (
    <div className="App">
    
    <Buscador
    valorInput={valorInput} 
    onChange={onChange}
    onSubmit={onSubmit}
    />
    {
      gifs.map(gif=>(
        <img key = {gif.id} src={gif.images.original.url} alt={gif.title}/>
      ))
    }
    </div>
  

  )
}
export default App
//api.giphy.com/v1/gifs/search
//hYgPfLbJtv9mwHqsZm9nFvlxey7krbTE
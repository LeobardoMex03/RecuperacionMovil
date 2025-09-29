import React from "react";
import { useState } from "react"
import { Buscador } from "./Buscador";
import { GridGifs } from "./GridGifs";
import { useSearchGifs } from "./useSearchGifs";




function App() {
//Estado 

    const {valorInput,onChange,onSubmit,gifs,estaCargando} = useSearchGifs()


  return (
    <div className="App">
    
    <Buscador
    valorInput={valorInput} 
    onChange={onChange}
    onSubmit={onSubmit}
    />

    {
      estaCargando ?
      (<h2>cargando...</h2>)
      :(
          <GridGifs
            gifs={gifs}
          />
      )
      

    }
    </div>
  

  )
}
export default App
//api.giphy.com/v1/gifs/search
//hYgPfLbJtv9mwHqsZm9nFvlxey7krbTE
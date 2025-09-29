import { useState } from 'react';


export const useSearchGifs = () =>{

    const [valorInput, setValorInput] = useState('')
    const[gifs, setGifs] = useState([]);
    const [estaCargando,setCargando] = useState(false)
    
    const onChange = (evento) =>{
    const valor = evento.target.value  
    setValorInput(valor)
    }
    
    const getGifs = async (query) =>{
    const url = `https://api.giphy.com/v1/gifs/search?api_key=hYgPfLbJtv9mwHqsZm9nFvlxey7krbTE&q=${query}`
    setCargando(true)
    await new Promise(resolv =>{
        setTimeout(() =>{
            resolv(true)
        })
    })
    const response = await fetch(url)
    const dat = await response.json()
    setCargando(false)
    return dat.data
    
    }
    
    
    
    const onSubmit = async (evento) =>{
    evento.preventDefault()
    const gifs = await getGifs(valorInput)
    setGifs(gifs.reverse())
    }



    return{
        onSubmit,
        onChange,
        valorInput,
        gifs,estaCargando
    }
}
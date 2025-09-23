import { useState } from "react"



export const counter =() => {
const[counter,setCounter] = useState(0)
const onclick = () =>{
    setCounter(counter+1)
    }

    return(
    <div>
    <p>{counter}</p>
    <button onClick={onclick}>+1</button>
    </div>
)
}

export default counter;
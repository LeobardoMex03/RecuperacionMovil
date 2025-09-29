import {animate, delay, motion, scale, useInView} from 'framer-motion'
import { use, useRef } from 'react'

const variants = {
    inicial: {
        opacity: 0, scale: 0
    },
    animate:({index}) => ({
        opacity: 1, scale: 1,transition:{
            duration: 1, delay: index*.3
        }
    })
}


export const Gif = ({gif,index}) =>{

    const ref = useRef(null)
    const estaVisto = useInView(ref,{
        once: true
    })
    
    return(

        
            <motion.img 
            
            ref={ref}
            initial="inicial"
            animate={estaVisto ? "animate": ""}
            variants={variants}
            custom={{index}}
            className="gif" 
            src={gif.images.original.url}
            alt={gif.title}/>
        
    )
}
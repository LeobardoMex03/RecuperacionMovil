export const Buscador = ({onSubmit,valorInput,onChange}) =>{


    return(  
    <form className='form-buscador' onSubmit={onSubmit}>
        <input className= "input-buscador" value={valorInput} onChange={onChange} />
    </form>
    )
}
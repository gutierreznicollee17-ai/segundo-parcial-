import { useState } from "react" 

export const Contador = (props: {valorinicial: number})=>{

    const [conteo, setConteo] = useState(props.valorinicial)
    const incrementar = () => {
       setConteo(conteo+1) 
    }
    //funcion decrementar
    const decrementar = () => {
       setConteo(conteo-1) 
    }

    //función resetear

    const resetear = () => {
       setConteo(props.valorinicial) 
    }
    return(
        <>
      <div>El Contador esta en : {conteo}</div>
      <button onClick={incrementar}>Incrementar</button>
      <button onClick={decrementar}>Decrementar</button>
      <button onClick={resetear}>Resetear</button>

      </>
    )
}
export default Contador
import {Contador,Card} from "./Components/"

const App = () => {
//logica del sistema
    const tecnologia = ['react','typescript','vite']
  
  return (//lo que se muestra en pantalla
    <>
    <h1>mi primer componente en react</h1>
    <p>world</p>

    {
      //codigo javascript 
        tecnologia.map((tecno, index) => (
          <div key={index}>{tecno}</div>
        ))
    }

    <Card/>{/*agregando el componente card */}
    <Contador valorinicial={0}/>
    <Contador valorinicial={100}/>
    <Contador valorinicial={800}/>
    
    </>
  )
}

export default App



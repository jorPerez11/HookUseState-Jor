import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Button from './components/Button'
import InputText from './components/InputText'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {

  /*Código JS (Antes de return)*/

  const [numero1, setNumero1] = useState(0)
  const [numero2, setNumero2] = useState(0)
  const [result, setResult] = useState(0)

  const [tarea, setTarea] = useState("");
  const [tareas, setTareas] = useState([]);


  const sumar = () => {
    if(numero1 < 0 || numero2 < 0){
      alert("Error: No es posible ingresar números negativos");
      setNumero1(0);
      setNumero2(0);
      return
    }
    let sumatoria = numero1 + numero2;
    setResult(sumatoria);
  }

  const restar = () => {
    if(numero1 < 0 || numero2 < 0){
      alert("Error: No es posible ingresar números negativos");
      setNumero1(0);
      setNumero2(0);
      return
    }
    let resta = numero1 - numero2;
    setResult(resta);
  }

  const multiplicar = () => {
    let multiply = numero1 * numero2;
    setResult(multiply);
  }

  const division = () => {
    if(numero1 == 0 || numero2 == 0){
      alert("Error: No es posible dividir entre 0");
      setNumero1(0)
      setNumero2(0)
    }
    let division = numero1 / numero2;
    setResult(division);
  }

  const clean = () => {
    setNumero1(0);
    setNumero2(0);
    setResult(0);
  }

  /*Funcion agregar tarea*/

  const agregarTarea = () => {
    if(tarea.trim() !== ""){
      setTareas([...tareas, tarea]);
      setTarea("");
    }
  }

  const eliminarTarea = (indiceAEliminar) => {
    const nuevasTareas = tareas.filter((_, index) => index !== indiceAEliminar);
    setTareas(nuevasTareas);
  };

  return (
    <>
      <h1 className='mt-4'>Ejemplo de HookState</h1>
      <hr />

      <InputText type="number" label="Ingrese primer número" placeholder="Número 1" value={numero1} onChange={(e) => setNumero1(Number(e.target.value))}  />
      <InputText type="number" label="Ingrese segundo número" placeholder="Número 2" value={numero2} onChange={(e) => setNumero2(Number(e.target.value))} />
      <br />
      <div className="d-flex justify-content-center">
      <Button label="Sumar" color="secondary" onClick={sumar}/>
      <Button label="Restar" color="secondary" onClick={restar}/>
      <Button label="Multiplicar" color="secondary" onClick={multiplicar}/>
      <Button label="División" color="secondary" onClick={division}/>
      <Button label="Limpiar campos" color="danger" onClick={clean}/>
      </div>
      
      
      <h3>resultado: {result}</h3>

      <hr />


      <h1 className='pt-4'>TODO: Administrador de tareas</h1>

      <InputText label="Ingrese tarea" placeholder="Ingrese tarea" value={tarea} onChange={(e) => setTarea(e.target.value)} type="text"/>
 
      <Button label="(+) Agregar tarea" color="success" onClick={agregarTarea}/>

      <h2>Lista de Tareas:</h2>

      <ul>
        {tareas.map((tarea, index) => (
          <li key={index}>{tarea} <Button label="Eliminar Tarea" color="danger" onClick={() => eliminarTarea(index)}/></li>
        ))}
      </ul>


    </>
  )
}

export default App

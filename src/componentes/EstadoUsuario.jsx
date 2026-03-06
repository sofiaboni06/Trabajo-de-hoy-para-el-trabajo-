import { useState } from 'react'
import '../styles/usuario.css'


function EstadoUsuario() {
  const[activo, setActivo] = useState(true)
  const cambiarEstado = () => {
    if(activo==true){
        setActivo(false)
    }else{
        setActivo(true)
    }
    
    
  }
  return (
    <div>
      <p className={activo?'activo':'inactivo'}>estado</p>
      <button onClick={cambiarEstado}>cambiar estado</button>
    </div>
  )
}

export default EstadoUsuario

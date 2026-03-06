import '../styles/Padre.css'
import EstadoUsuario from './EstadoUsuario'
import Hijo from './Hijo'
import styles from '../styles/Padrecito.module.css'
function Padre() {

 return(
    <div className={styles.padre}>
        <h1 style={{color :'red'}}>Componente Padre</h1>
        <Hijo></Hijo>
        <EstadoUsuario></EstadoUsuario>
    </div>
 )
}
export default Padre
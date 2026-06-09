import styles from './Sobre.module.css'
import sobreGif from '../assets/sobre.gif'


function Sobre() {
  return (
    <div className={styles.sobre}>
      <img src={sobreGif} alt="" className={styles.gif}/>
      <h1>Sobre</h1>
      <button>Saiba mais</button>
      <button>Contato</button>
    </div>
  )
}

export default Sobre

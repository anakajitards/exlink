import styles from './Contato.module.css'
import contatoGif from '../assets/conato.gif'

function Contato() {
  return (
    <div className={styles.contato}>
      <img src={contatoGif} alt="" className={styles.gif}/>
      <h1>Contato</h1>
      <button>Saiba mais</button>
      <button>Home</button>
    </div>
  )
}

export default Contato

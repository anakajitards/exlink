import { BrowserRouter, Link } from 'react-router-dom'
import styles from './Home.module.css'
import homeGif from '../assets/home.gif'

function Home() {
  return (
    <div className={styles.home}>
      <h1>Home</h1>
      <img src={homeGif} alt="" className={styles.gif}/>

      <BrowserRouter>
        <Link to="/sobre">
          <button>Saiba mais</button>
        </Link>

       <Link to="/sobre">
          <button>Sobre</button>
       </Link>
      </BrowserRouter>
    </div>
  )
}

export default Home

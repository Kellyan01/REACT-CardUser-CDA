import './App.css'
import Card from './Card.jsx'

const USER_ONE = {
  image : "https://picsum.photos/200/200",
  pseudo : "Yoann Depriester",
  email : "yoyo@gmail.fr",
  description : "Le meilleur formateur au monde !"
}

const USER_TWO = {
  image : "https://picsum.photos/200/200",
  pseudo : "Mathieu Mithridate",
  email : "matmit@gmail.fr",
  description : "Le Maître Jedi de Symfony !"
}

const USER_THREE = {
  image : "https://picsum.photos/200/200",
  pseudo : "Jeff Pech",
  email : "jefferson@gmail.fr",
  description : "Le Dompteur de Vue.js !"
}

function App() {

  return (
    <>
      <h1>Liste des utilisateurs</h1>
      <Card image={USER_ONE.image} pseudo={USER_ONE.pseudo} email={USER_ONE.email} description={USER_ONE.description}/>
      <Card image={USER_TWO.image} pseudo={USER_TWO.pseudo} email={USER_TWO.email} description={USER_TWO.description}/>
      <Card image={USER_THREE.image} pseudo={USER_THREE.pseudo} email={USER_THREE.email} description={USER_THREE.description}/>
    </>
  )
}

export default App

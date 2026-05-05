import './App.css'
import Card from './Card.jsx'

const USERS = [
  {
    image : "https://picsum.photos/200/200",
    pseudo : "Yoann Depriester",
    email : "yoyo@gmail.fr",
    description : "Le meilleur formateur au monde !"
  },
  {
    image : "https://picsum.photos/200/200",
    pseudo : "Mathieu Mithridate",
    email : "matmit@gmail.fr",
    description : "Le Maître Jedi de Symfony !"
  },
  {
    image : "https://picsum.photos/200/200",
    pseudo : "Jeff Pech",
    email : "jefferson@gmail.fr",
    description : "Le Dompteur de Vue.js !"
  }
]

function App() {

  return (
    <>
      <h1>Liste des utilisateurs</h1>
      {USERS.map((user,index)=>{
          return <Card key={index} image={user.image} pseudo={user.pseudo} email={user.email} description={user.description}/>
      })}
    </>
  )
}

export default App

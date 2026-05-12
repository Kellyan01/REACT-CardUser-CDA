import './Card.css'
import { useState } from 'react'

function Like(){
    const [count, setCount] = useState(42)

    function handleClick(event){
        event.target.classList.toggle("like")
        if(event.target.classList.contains('like')){
            setCount(count + 1)
        }else{
            setCount(count - 1)
        }
    }
    return <div>
        <div className="countLike" onClick={event => handleClick(event)}></div>
        {count}
    </div>
}

function Card({user}){
    function handleMouseOver(event){
        event.currentTarget.classList.add("border")
    }

    function handleMouseLeave(event){
        event.currentTarget.classList.remove("border")
    }

    return <article className={"card "+user.sexe} onMouseOver={event => handleMouseOver(event)} onMouseLeave={event => handleMouseLeave(event)}>
        <img src={user.image} alt="avatar utilisateur" onMouseOver={event => event.stopPropagation()} onMouseLeave={event => event.stopPropagation()} />
        <h2 onMouseOver={event => event.stopPropagation()} onMouseLeave={event => event.stopPropagation()}>{user.pseudo}</h2>
        <h3 onMouseOver={event => event.stopPropagation()} onMouseLeave={event => event.stopPropagation()}>{user.email}</h3>
        <p onMouseOver={event => event.stopPropagation()} onMouseLeave={event => event.stopPropagation()}>{user.description}</p>
        <Like />
    </article>
}

export default Card
import { useState } from 'react'
const User = props => {
  const [count, setcount] = useState(0)
  return (
    <div className='user-card'>
      <h1>Count:{count}</h1>
      <h2>Name: {props.name}</h2>
      <h3>Location : {props.location}</h3>
      <h4>Contact : prathysuhachalla6@gmail.com</h4>
      <h5>{props.name}</h5>
    </div>
  )
}

export default User

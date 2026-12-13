import React, { useEffect, useState } from 'react'

const Cart = () => {

  const [users,setUsers] = useState([])

 // const [users,dispatch] = useReducer((state,action))

  //useEffect(()=>{
    
  //   fetch("https://jsonplaceholder.typicode.com/users")
  //   .then((res)=>res.json())
  //   .then((data)=>{
  //     setUsers(data)
  //   })
  // },[])

  return (
    <div>
      <h1>Cart Items</h1>
      <span> Add Item:</span>
      <input type="text" placeholder='Add Item' />
      {users.map((user) => {
        return(
          <li key={user.id}>{user.name}</li>
        ) 
      })}
    </div>
  )
}

export default Cart

import React from 'react'
import { useSelector } from 'react-redux'

const Addtocart = () => {
    const selector=useSelector((state)=>state.cart.value)
    console.log(selector)
  return (
    <div>
         <div className="cart">
      <img src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png" alt="Cart Icon"/>
      <span className="cart-count">{selector}</span>
         </div>

    </div>
  )
}

export default Addtocart

//state → means the entire Redux store
//cart → the name we gave in store.js
//value → the property inside initialState   ,   Why cart.state.value is wrong

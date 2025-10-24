import React from 'react'
import { additem } from './redux/slice'
import { useDispatch } from 'react-redux'

const Product = () => {
    const dispatch=useDispatch()
  return (
    <div>
        <main>
  <section className="products">
    <div className="product-card">
      <img src="https://via.placeholder.com/200" alt="Product 1"/>
      <h3>Blue T-Shirt</h3>
      <p className="price">₹499</p>
      <button onClick={()=>dispatch(additem(1))} className="add-btn">Add to Cart</button>
    </div>

    <div className="product-card">
      <img src="https://via.placeholder.com/200" alt="Product 2"/>
      <h3>Running Shoes</h3>
      <p className="price">₹1,299</p>
      <button onClick={()=>dispatch(additem(1))} className="add-btn">Add to Cart</button>
    </div>

    <div className="product-card">
      <img src="https://via.placeholder.com/200" alt="Product 3"/>
      <h3>Smart Watch</h3>
      <p className="price">₹2,999</p>
      <button  onClick={()=>dispatch(additem(1))} className="add-btn">Add to Cart</button>
    </div>
  </section>
</main>
    </div>
  )
}

export default Product
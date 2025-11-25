import React from 'react'
import Product from './Product'
const Productrender = () => {
  return (
    <div className='container'>
        <div className='row'>
            {Product.map((item)=>(
        <div className='col-md-4 mb-4'>
              <div className="card" style={{ width: "18rem"}}>
      <img src={item.image} className="card-img-top" alt="..." />
      <div className="card-body ">
        <h5 className="card-title">{item.title}</h5>
        <p className="card-text">{item.description}</p>
        <p className="card-text">{item.price}</p>
        <p className="card-text">{item.category}</p>
        <a href="#" className="btn btn-primary">Go somewhere</a>
      </div>
    </div>

        </div>
      ))}
        </div>
    </div>
  )
}

export default Productrender

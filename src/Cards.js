import React from 'react'

const Cards = ({image,title,description}) => {
  return (
    <div className='col-md-4'>
         <div className="card" style={{ width: "18rem"}}>
      <img src={image} className="card-img-top" alt={title} />
      <div className="card-body text-center">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{description}</p>
        <a href="#" className="btn btn-primary">Go somewhere</a>
      </div>
    </div>
    </div>
  )
}

export default Cards

import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'

const Fetchbyid = () => {
    const {id} = useParams()
    const [product,setProduct] = useState(null);

    const fetchproduct = async() =>{
        const {data} = await axios.get(`https://dummyjson.com/products/${id}`)
        setProduct(data)
    } 

    useEffect(()=>{
        fetchproduct()
    },[id])
  return (
    <div>
      {product?(
        <div style={{border:"10px solid black",padding:"10px"}}>
            <h1>{product.title}</h1>
            <p>{product.description}</p>
            <p>{product.price}</p>
            <p>{product.category}</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  )
}

export default Fetchbyid

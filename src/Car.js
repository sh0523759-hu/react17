import React from "react";
import Carservice from "./Carservice";
import './Car.css'


const Car = () =>{
    return(
        <>
        <h1 className="text-primary text-center">Car PAge</h1>
        <h2 className="mycars">Cars data</h2>
        <Carservice/>
        </>
    )
}


export default Car;

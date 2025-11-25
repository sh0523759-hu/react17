import React from 'react';
import Cards from './Cards';
import img1 from './img2.jpg'; 

const Cardrender = () => {
  return (
    <div className='container'>
     <div className='row'>
         <Cards  image={img1}  title="Product 1" description="This is my product description" />
      <Cards  image={img1}  title="Product 2" description="This is my product description" />
     </div>
    </div>
  );
};

export default Cardrender;

import React from 'react'

const Filter5 = () => {
    const products = [
        { name: "Notebook", price: 30 },
        { name: "Bag", price: 100 },
        { name: "Pen", price: 10 }
      ];
    const newRate = products.filter((obj) => obj.price < 50)  
    // let newArr = products.filter( (obj) => obj.price < 50 )
    // console.log(newRate);
        
  return (
    <div>
      {newRate.map(function(obj,index){
          return(<div key={index}>
            <p>{obj.name} price is {obj.price}</p>
         </div>)
      })}
    </div>
  )
}

export default Filter5

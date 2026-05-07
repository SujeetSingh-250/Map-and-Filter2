import React from 'react'

const Filter9 = () => {
    const mixedArray = [1, "hello", true, "world", 42, "JavaScript"];
    const newArr = mixedArray.filter((data)=> typeof data === 'string')
    // console.log(newArr);
    
  return (
    <div>
      {/* {newArr.map(function(elem){
           return <div>
            <p>{elem}</p>
           </div>
      })} */}
      <p>{newArr.join(' ')}</p>
    </div>
  )
}

export default Filter9

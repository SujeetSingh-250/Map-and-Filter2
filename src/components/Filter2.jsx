import React from 'react'

const Filter2 = () => {

const words = ["car", "bicycle", "bus", "train"];
const newArr = words.filter((str) => str.length > 4);
// console.log(newArr);

  return (
    <div>
      {/* {newArr.filter(function(elem){
          return <div>
            <p>{elem.join('')}</p>
          </div>
      })} */}
      <p>{newArr.join(' ')}</p>
    </div>
  )
}

export default Filter2

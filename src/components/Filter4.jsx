import React from 'react'

const Filter4 = () => {
    const numbers = [1, 2, 3, 4, 5, 6];
    const newNum = numbers.filter((num) => num % 2 === 0)
    // console.log(newNum);
    
  return (
    <div>
        {/* {newNum.map(function(elem){
            return (<div>
                <p>{elem}</p>
            </div>)
        })} */}
      <p>{newNum.join(' ')}</p>
    </div>
  )
}

export default Filter4

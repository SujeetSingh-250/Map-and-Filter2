import React from 'react'

const Filter7 = () => {
    const numbers = [2, 3, 4, 5, 6, 7, 8, 9, 10];
    function primeNum(num){
        if(num === 0 || num === 1){
            return false
        }
        else if(num === 2){
            return true
        }
        else{
            for(let i = 2; i<num; i++){
                if(num%i === 0){
                    return false
                }
            }
        }
        return true
    }
    let  newNum = numbers.filter(primeNum)
    // console.log(newNum);
    
  return (
    <div>
      {/* {newNum.map(function(elem){
        return <div>
            <p>{elem}</p>
        </div>
      })} */}
      <p>{newNum.join(' ')}</p>
    </div>
  )
}

export default Filter7

// const numbers = [2, 3, 4, 5, 6, 7, 8, 9, 10];

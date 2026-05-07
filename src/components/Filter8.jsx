import React from 'react'

const Filter8 = () => {
    const students = [
        { name: "Alice", marks: 80 },
        { name: "Bob", marks: 70 },
        { name: "Charlie", marks: 90 }
      ];
    const newNum = students.filter((num) => num.marks > 75)   
    // console.log(newNum);
       
  return (
    <div>
      {newNum.map(function(num){
        return <div>
            <p>students {num.name} and mark is {num.marks} </p>
        </div>
      })}
    </div>
  )
}

export default Filter8

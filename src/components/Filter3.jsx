import React from 'react'

const Filter3 = () => {
    const people = [
        { name: "Alice", age: 17 },
        { name: "Bob", age: 20 },
        { name: "Charlie", age: 15 },
      ];
    
      const age = people.filter((person) => person.age >= 18)
    //   console.log(age);
      
  return (
    <div>
       {age.map((person, index) => (
        <div key={index}>
          <p>{person.name} is {person.age} years old.</p>
        </div>
      ))}
    </div>
  )
}

export default Filter3

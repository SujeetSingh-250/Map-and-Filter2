import React from 'react'

const Filter1 = () => {
    const numbers = [5, 10, 15, 20, 25];
    const newArr = numbers.filter((num) => num > 10)
    // console.log(newArr);
    
  return (
    <div>
       {/* {newArr.filter(function(elem){
         return <div>
            <p>{elem + ', '}</p>
         </div>
       })} */}
       <p>{newArr.join(' ')}</p>
    </div>
  )
}

export default Filter1


// import React from 'react';

// const Filter1 = () => {
//   const numbers = [5, 10, 15, 20, 25];
  
//   // Filter numbers greater than 10
//   const newArr = numbers.filter(num => num > 10);

//   return (
//     <div>
//       {newArr.map((elem, index) => (
//         <div key={index}>
//           <p>{elem}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Filter1;

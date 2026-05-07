import React from 'react'

const Filter6 = () => {
    const emails = ["john.doe@gmail.com", "invalid.email.com", "hello@world.com"];
    const newEmail = emails.filter((str) => str.includes('@'))
    // console.log(newEmail);
    
  return (
    <div>
      {newEmail.map(function(str){
        return <div>
            <p>{str}</p>
        </div>
      })}
    </div>
  )
}

export default Filter6

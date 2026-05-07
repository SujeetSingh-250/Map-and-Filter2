import React from 'react'

const Filter10 = () => {
    const tasks = [
        { title: "Learn JavaScript", completed: true },
        { title: "Learn Python", completed: false },
        { title: "Learn React", completed: true }
      ];
    const newTask = tasks.filter((obj) => obj.completed === true)
    // console.log(newTask);
          
  return (
    <div>
      {newTask.map(function(obj){
        return <div>
           <p>{obj.title}</p>
        </div>
      })}
      
    </div>
  )
}

export default Filter10

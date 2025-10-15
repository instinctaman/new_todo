import React from 'react'
export default function Todoitem({todo}) {
  return (
    <div>
        <div className="container">
            <div className="row justify-content-center">
      <h4 className='text-center'>{todo.title}</h4>
      <p className='text-center'>{todo.desc}</p>
      </div>
      </div> 
    </div>
  )
}

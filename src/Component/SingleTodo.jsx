import React from 'react'

function SingleTodo({item}) {
  return (
    <div style={{display:"flex", gap:"16px", justifyContent:"center"}}>
        <p>{item.text}</p>
                <p>{item.status}</p>

    </div>
  )
}

export default SingleTodo
import React from 'react'

function SingleTodo({ item,handleEdit }) {
  return (
    <div style={{ display: "flex", marginBottom:"16px", gap: "16px", justifyContent: "center" }}>
      <p>{item.text}</p>
      <p>{item.status}</p>
      <button style={{ fontSize:"14px"}} onClick={()=>handleEdit(item)}>Edit</button>

    </div>
  )
}

export default SingleTodo
import React, { useState } from 'react'

function InputOrEditTodo({onSuccess}) {
    const [todoInput,setTodoInput]=useState({
        id:"",
        text:"",
        status:""
    })
    const handleAddTodo=()=>{
        // setTodoInput(prev=>({id:Date.now(),text}))
        console.log(todoInput)
        if(!todoInput.text){
            console.log("Enter text")
            return 
        }
        if(!todoInput.status){
            console.log("Select Status")
            return
        }
        setTodoInput(prev=>({...prev,id:Date.now()}))
        onSuccess(todoInput)
        setTodoInput({
        id:"",
        text:"",
        status:""
    })

    }
    // 
    return (
        <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>

            <input placeholder='Enter todo text' value={todoInput.text} onChange={(e)=>setTodoInput(prev=>({...prev,text:e.target.value}))} />
            <div>
                <input type='radio' value={"Active"} name='status' onChange={(e)=>setTodoInput(prev=>({...prev,status:e.target.value   }))} />
                <span>Active</span>
            </div>
            <div>
                <input type='radio' value={"Completed"} name='status'  onChange={(e)=>setTodoInput(prev=>({...prev,status:e.target.value   }))} />
                <span>Completed</span>
            </div>
            <button onClick={()=>handleAddTodo()}>Add</button>
        </div>
    )
}

export default InputOrEditTodo
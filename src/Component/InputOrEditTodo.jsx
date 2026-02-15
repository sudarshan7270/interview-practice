import React, { useEffect, useState } from 'react'

function InputOrEditTodo({ onSuccess, editField }) {
    const [todoInput, setTodoInput] = useState({
        id: "",
        text: "",
        status: "",
        isEdit: false,
    });
    useEffect(() => {
        if (editField) {
            setTodoInput(editField);
        }
    }, [editField]);
    const handleAddTodo = () => {
        if (!todoInput.text) {
            console.log("Enter text")
            return
        }
        if (!todoInput.status) {
            console.log("Select Status")
            return
        }
        const newData = {
            ...todoInput,
            id: todoInput.isEdit ? todoInput.id : Date.now(),
            isEdit: false,
        };

        onSuccess(newData);
        setTodoInput({
            id: "",
            text: "",
            status: "",
            isEdit: false
        })

    }
    // 
    return (
        <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>

            <input placeholder='Enter todo text' value={todoInput.text} onChange={(e) => setTodoInput(prev => ({ ...prev, text: e.target.value }))} />
            <div>
                <input checked={todoInput.status === "Active"} type='radio' value={"Active"} name='status' onChange={(e) => setTodoInput(prev => ({ ...prev, status: e.target.value }))} />
                <span>Active</span>
            </div>
            <div>
                <input type='radio' checked={todoInput.status === "Completed"} value={"Completed"} name='status' onChange={(e) => setTodoInput(prev => ({ ...prev, status: e.target.value }))} />
                <span>Completed</span>
            </div>
            <button onClick={() => handleAddTodo()}>{todoInput.isEdit ? "Update" : "Add"}</button>
        </div>
    )
}

export default InputOrEditTodo
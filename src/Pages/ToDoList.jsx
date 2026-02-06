import React, { Fragment, useState } from 'react'
import TabList from '../Component/TabList'
import SingleTodo from '../Component/SingleTodo'
import InputOrEditTodo from '../Component/InputOrEditTodo'

export default function ToDoList() {
  const tabs=["All","Active","Completed"]
  const [activeTab,setActiveTab]=useState("All")
  const[todoList,setTodoList]=useState([])
  const handleTodoEntry=(singleTodo)=>{
    setTodoList([...todoList,singleTodo])
  }
  return (
    <Fragment>
    <div>ToDoList</div>
    <TabList active={activeTab} tablist={tabs} handleTabClick={(tab)=>setActiveTab(tab)}/>
      {todoList && todoList.length>0 && todoList.map((item)=>(
        <SingleTodo key={item.id+1} item={item}/>
      ))}
      <button style={{marginBottom:"16px"}}>Add Todo</button>
      <InputOrEditTodo onSuccess={handleTodoEntry}/>
    </Fragment>
    
  )
}

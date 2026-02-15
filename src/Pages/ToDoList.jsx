import { Fragment, useMemo, useState } from 'react'
import TabList from '../Component/TabList'
import SingleTodo from '../Component/SingleTodo'
import InputOrEditTodo from '../Component/InputOrEditTodo'
import CustomModal from '../Component/CustomModal/CustomModal'

export default function ToDoList() {
  const tabs = ["All", "Active", "Completed"]
  const [activeTab, setActiveTab] = useState("All")
  const [todoList, setTodoList] = useState([])
  const [editItem, setEditItem] = useState(null)
    const [showModal, setShowModal] = useState(false)


  const handleTodoEntry = (singleTodo) => {
    const exists = todoList.some((item) => item.id === singleTodo.id)

    if (exists) {
      const updatedList = todoList.map((item) =>
        item.id === singleTodo.id
          ? { ...item, ...singleTodo, isEdit: false }
          : item
      );
      setTodoList(updatedList);
    } else {
      // ADD
      setTodoList([...todoList, singleTodo]);
    }
  };

  const handleEdit = (item) => {
    setEditItem({ ...item, isEdit: true })

    const editItemNew = todoList.map((itemMap) => {
      if (itemMap.id === item.id) {
        return { ...itemMap, isEdit: true }
      }
      return itemMap
    })
    setTodoList(editItemNew)
  }
  const filteredTodoList=useMemo(()=>{
    if(activeTab==="All") return todoList
    return todoList.filter((item)=>(
      item.status===activeTab
    ))
  },[todoList,activeTab])
  return (
    <Fragment>
      <div style={{ marginBottom: "16px" }}>ToDoList</div>
      <TabList active={activeTab} tablist={tabs} handleTabClick={(tab) => setActiveTab(tab)} />
      {filteredTodoList && filteredTodoList.length > 0 ? (filteredTodoList.map((item) => (
        <SingleTodo key={item.id} item={item} handleEdit={handleEdit} />
      ))):(
        <p onClick={()=>setShowModal(true)}>No result </p>
      )}
      <InputOrEditTodo editField={editItem} onSuccess={handleTodoEntry} />
      {showModal &&(
      <CustomModal open={showModal} onClose={()=>setShowModal(false)}>
        <p>Modal opened</p>
                <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>
        <p>Modal opened</p>

      </CustomModal>
      )}
    </Fragment>

  )
}

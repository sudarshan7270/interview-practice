import React, { Fragment } from 'react'

function TabList({active,tablist,handleTabClick}) {
  return (

    <div style={{display:"flex", gap:"16px",  marginBottom:"16px",textAlign:"center", justifyContent:"center"}}>
        {tablist && tablist.length>0 && tablist.map((tab)=>(
        <p style={active===tab?{color:"red"}:{}} onClick={()=>handleTabClick(tab)}>{tab}</p>
        ))}

    </div>
    
  )
}

export default TabList
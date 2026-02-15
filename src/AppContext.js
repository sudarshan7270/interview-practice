import { Children, createContext, useEffect, useState } from "react";

export const Context=createContext()

export  const AppContext=({children})=>{
    const [theme,setTheme]=useState(()=>{return localStorage.getItem("theme")||"light"})

    useEffect(()=>{
        if(theme){
        localStorage.setItem("theme",theme)
        }
    },[theme])


    return(
        <Context.Provider value={{theme,setTheme}} >
            {children}
        </Context.Provider>
    )

}
export default AppContext
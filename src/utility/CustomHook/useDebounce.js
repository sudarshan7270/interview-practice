import { useEffect, useState } from "react"

export const useDebounce=(text,delay)=>{

        const [debounceText,setDebounceText]=useState("")

    useEffect(()=>{
        const timer=setTimeout(()=>setDebounceText(text),delay)
        return ()=>clearTimeout(timer)
        
    },[text,delay])

    return debounceText
}
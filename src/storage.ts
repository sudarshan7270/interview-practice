export const setLocalData=(key:any,value:any)=>{
    localStorage.setItem(key,JSON.stringify(value))
}
export const getLocalData=(key:any)=>{
    const data=localStorage.getItem(key)
    return data? JSON.parse(data):{}
}
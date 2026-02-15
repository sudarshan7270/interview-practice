import { useEffect, useState } from "react"

export const useApiCall = ( url ) => {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [data, setData] = useState(null)
    useEffect(() => {
        if(url){
        async function apiCall() {
            try {
                const api = await fetch(url)
                const resp = await api.json()
                setData(resp)
            } catch (err) {
                setError(err)
            } finally {
                setLoading(false)
            }
        }
        apiCall()
    }
    }, [url])

    return {
        loading,error,data
    }
}
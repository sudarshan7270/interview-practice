import React, { Fragment, useCallback, useEffect, useRef, useState } from 'react'

function PaginatedComponent() {
    const [data, setData] = useState("")
    const [currentPage, setCurrentPage] = useState(2)
    const [hasMoreData, setHasMoreData] = useState(true)
    const [loading, setLoading] = useState(false)
    const observer = useRef(null)
    const apiCallFun = useCallback(async () => {
        if (!hasMoreData && loading) return
        let skip = (currentPage * 10) - 10
        let limit = 10
        try {
            setLoading(true)
            const api = await fetch(`https://dummyjson.com/users?limit=${limit}&skip=${skip}`)
            const resp = await api.json()

            let userArr = resp.users
            setData(prev => ([...prev, ...userArr]))
            if (userArr.length===0) {
                setHasMoreData(false)
            }
        } catch (err) {
            console.log(err)
        } finally { setLoading(false) }
    }, [loading, hasMoreData, data, currentPage])

    useEffect(() => {
        apiCallFun()
    }, [currentPage])

    const lastUserref = useCallback((node) => {
        if (loading) return
        if (observer.current) observer.current.disconnect()
        observer.current = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && hasMoreData && !loading) {
                setCurrentPage(prev => prev + 1)
            }
        })
        if (node) observer.current.observe(node)

    }, [apiCallFun, hasMoreData, loading])

    return (
        <Fragment>
            <div>PaginatedComponent</div>
            {data && data.length > 0 && data.map((user, i) => (
                <div key={user.id} ref={i === data.length - 1 ? lastUserref : null}>{user.firstName}</div>
            ))}
            {loading && <p>Loading...</p>}
        </Fragment>
    )
}

export default PaginatedComponent
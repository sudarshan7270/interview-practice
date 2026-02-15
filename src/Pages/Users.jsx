import React, { Fragment, useMemo, useState } from 'react'
import { useApiCall } from '../utility/CustomHook/useApiCall'
import { useDebounce } from '../utility/CustomHook/useDebounce'

export default function Users() {
    const { loading, error, data } = useApiCall("https://dummyjson.com/users")
    const [inputText, setInputText] = useState("")
    const debouncedText = useDebounce(inputText, 500)

    const filteredUser = useMemo(() => {
        if (debouncedText.length === 0) return data?.users || []
        if (debouncedText.length) {
            const filtereList = data?.users.filter((user) => user.firstName.toLowerCase().includes(debouncedText.toLowerCase()))
            return filtereList
        }
    }, [data?.users, debouncedText])
    return (
        <Fragment>
            <div>Users</div>
            <label htmlFor='userSearch'>Search User by Name</label>
            <input aria-label='Search User by Name' id='userSearch' value={inputText} onChange={(e) => setInputText(e.target.value)} placeholder='Enter name to find' />
            <button onClick={()=>setInputText("")}>Reset</button>
            {loading && <p role='status' aria-live='polite'>...Loading API</p>}

            {filteredUser && filteredUser.length > 0 ? (
                filteredUser.map((user) => (
                    <div style={{ display: "flex", gap: "16px" }} key={user.id}>
                        <p>{user.firstName}</p>
                        <p>{user.lastName}</p>
                    </div>))
            ) : (
                <p>No Result found</p>
            )}
            {error && <p>{error}</p>}
        </Fragment>
    )
}

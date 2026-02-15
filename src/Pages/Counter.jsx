import React, { Fragment, useEffect, useState } from 'react'

function Counter() {
    const [count, setCount] = useState(0)
    
 
    const buttonACtion = (action) => {
        if (action === "inc") {
            setCount(prev => prev + 1)
        } else if (action === "dec") {
            setCount(prev => prev - 1)
        } else {
            setCount(0)
        }
    }

    return (
        <div>
            <div style={{ marginBottom: "16px" }}>Counter</div>
            <div style={{ display: "flex", marginBottom: "16px", gap: "16px", justifyContent: "center" }}>
                <button disabled={count<=0} onClick={() => buttonACtion("dec")}>-</button>
                <p >{count}</p>
                <button disabled={count>=20} onClick={() => buttonACtion("inc")}>+</button>
            </div>
            <button disabled={count===0} onClick={() => buttonACtion("")}>Reset</button>
        </div>

    )
}

export default Counter

import React, { useState } from 'react'

const First = () => {
    return (
        <>
            <h1>first</h1>
        </>
    );
}
const Second = () => {
    return (
        <>
            <h1>second</h1>
        </>
    );
}


const Conditional = () => {
    const [no, setno] = useState(9)
    return (
        <div>
            {
                (no % 2 == 0) ? <Second></Second> : <First></First>
            }
        </div>
    );
}
export default Conditional;
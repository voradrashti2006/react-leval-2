

// ==================== 1 TASK =======================

// import React, { createContext, useState } from 'react'
// import First from './First'
// import Second from './Second'

// // /*

// // => useContext
// // => component / props drilling break

// // */

// export const dataContext = createContext()

// const UseContext = () => {

//     const [data, setData] = useState('Hello')

//     return(
//         <div>
//         <dataContext.Provider value={data}>
//             <First></First>
//             <Second></Second>
//         </dataContext.Provider>
//         </div>
//     );
// }

// export default UseContext;


// ==================== 2 TASK =======================



import React, { createContext, useState } from 'react'
import First from './First'
import Second from './Second'


export const dataContext  = createContext()


const UseContext = () => {

    const [data, setData] = useState(0)

    const incre = () => {
         setData(data +1)
    }
    const decre = () => {
         setData(data - 1)
    }

    return (
        <div>
            <dataContext.Provider value={{data, incre, decre}}>
                <First></First>
            </dataContext.Provider>
        </div>
    );
}
export default UseContext;



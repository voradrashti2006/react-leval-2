
// ==================== 1 TASK =======================


// import React, { useContext } from 'react'
// import { dataContext } from './UseContext'

// const First = () => {

//     const st = useContext(dataContext)

//     return (
//         <div>
//             <h1>{st}</h1>
//         </div>
//     );
// }

// export default First;


// ==================== 2 TASK =======================



import React, { useContext } from 'react'
import { dataContext } from './UseContext'

const First = () => {

    const { data, incre, decre } = useContext(dataContext)

    return (
        <div>
            <h1>{data}</h1>
            <button onClick={incre}>+++++++</button>
            <button onClick={decre}>-------</button>
        </div>
    );
}

export default First;



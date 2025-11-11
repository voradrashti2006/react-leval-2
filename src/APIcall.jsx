
// ===========postman==============

// generateapi.onrender.com

// post
// get
// delete
// patch
// put


// POSTMAN

// api testing software

// body

// form-data
// image

// row



import axios from 'axios'
import React, { useEffect, useState } from 'react'

/*
api => application pro. interface
user < = > server => data

http request
=> post => create
=> get => read[view]
=> delete => delete
=> patch => update
=> put => update
*/

const APIcall = () => {

    const [list, setList] = useState([])

    const [no, setNo] = useState(0)

    // try {

    // } catch (error) {

    // }

    // dependency
    // [] => one time [load]
    // [no] => no[state] => value change
    // [one , two] => multi dependency


 const token = "M8X55IPkUfiqvSUR"


    useEffect(() => {
        viewData()
    }, [])
    function viewData() {
        axios.get('https://generateapi.onrender.com/api/userdata', {
            headers: {
                Authorization: token
            }
        })
        .then((res) => {
            setList(res.data.Data)
        })
        .catch((error)=>{
            console.log(error);
            
        })
    }

    return (
        <>

      

             <table border={1}>
                <tr>
                    <td>name</td>
                    <td>product</td>
                </tr>
                {
                    list.map((i, index) => (
                        <tr>
                            <td>{i.name}</td>
                            <td>{i.product}</td>    
                        </tr>
                    ))
                }
            </table>
        </>
    );
}

// project key: M8X55IPkUfiqvSUR

export default APIcall;
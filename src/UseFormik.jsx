


import React, { useState } from 'react'
import { useFormik } from 'formik'

const UseFormik = () => {
  const [list, setlist] = useState([])
  const formik = useFormik({
    initialValues : {
        name : '',
        surname : '',
        lastname:''
    },
    onSubmit : (values) => {
        // console.log(values);

        setlist([...list , values])

        formik.handleReset()
    }
})

const Datadelete = (index)=>{
  let copyData=[...list]
  copyData.splice(index,1)
  setlist(copyData)

}
  return (
    <>
      <form action="" onSubmit={formik.handleSubmit}>
        <input type="text" name="name" value={formik.values.name} id="" onChange={formik.handleChange} /> <br /><br />
        <input type="text" name="surname" value={formik.values.surname} id="" onChange={formik.handleChange} /> <br /><br />
        <input type="text" name="lastname"value={formik.values.lastname} onChange={formik.handleChange} /><br /><br />
        <button type='submit'>Submit</button>
      </form>

       <table border={1}>
            <tr>
                <td>name</td>
                <td>surname</td>
                <td>lastname</td>
                <td>delete</td>
            </tr>
            {
                list.map((i , index) => (
                    <tr>
                        <td>{i.name}</td>
                        <td>{i.surname}</td>
                        <td>{i.lastname}</td>
                        <td><button onClick={()=>Datadelete(index)}>delete</button></td>
                    </tr>
                ))
            }
        </table>
    </>
  )
}

export default UseFormik;
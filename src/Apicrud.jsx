import axios from 'axios'
import { Field, Form, Formik } from 'formik'
import React, { useEffect, useState } from 'react'

const Apicrud = () => {

     const [data, setData] = useState([])
    const [ini, setIni] = useState({
        name: "",
        username: ""
    })
    const [editId, setEditId] = useState(null)


        useEffect(() => {
        console.log("=======================");

        dataView()
    }, [])


     async function dataView() {            
        try {
            const response = await axios.get('https://generateapi.onrender.com/api/userdata', {
                headers: {
                    Authorization: "M8X55IPkUfiqvSUR"
                }
            })
            setData(response.data.Data)
            console.log(response.data.Data);

        } catch (error) {
            console.log(error);

        }
    }

    const handleSubmit = (values, { resetForm }) => {

         const {_id , ...rest} = values
        console.log("values ==> ", rest);
        


        if (editId != null) {
            axios.patch(`https://generateapi.onrender.com/api/userdata/${editId}`, rest, {
                headers: {
                    Authorization: "M8X55IPkUfiqvSUR"
                }
            })
                .then((res) => {
                    console.log(res);
                    setIni({
                        name : '',
                        username : ''
                    })
                    dataView()
                    setEditId(null)

                })
                .catch((error) => {
                    console.log(error);
                })
        }
        else {
            axios.post('https://generateapi.onrender.com/api/userdata', values, {
                headers: {
                    Authorization: "M8X55IPkUfiqvSUR"
                }
            })
                .then((res) => {
                    console.log(res);
                    resetForm()
                    dataView()

                })
                .catch((error) => {
                    console.log(error);
                })
        }
    }

    const deleteData = (id) => {
        
        axios.delete(`https://generateapi.onrender.com/api/userdata/${id}`, {
            headers: {
                Authorization: "M8X55IPkUfiqvSUR"
            }
        })
            .then((res) => {
                console.log(res);
                dataView()
            })
            .catch((error) => {
                console.log(error);
            })
    }


     const editData = (item) => {
        setIni(item)
        setEditId(item._id)
    }

    return (
        <div>

            <Formik
                enableReinitialize
                initialValues={ini}
                onSubmit={handleSubmit}
            >
                <Form>
                    <Field name="name"></Field> <br /><br />
                    <Field name="username"></Field> <br /><br />
                    <button type='submit'>Submit</button>
                </Form>
            </Formik>



            <table border={1}>
                <thead>
                    <tr>
                        <td>id</td>
                        <td>name</td>
                        <td>username</td>
                        <td>DELETE</td>
                        <td>UPDATE</td>
                    </tr>
                </thead>
                <tbody>
                    {
                        data.map((i, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{i.name}</td>
                                <td>{i.username}</td>
                                <td>
                                    <button onClick={() => deleteData(i._id)}>DELETE</button>
                                </td>
                                <td><button onClick={() => editData(i)}>EDIT</button></td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>

        </div>
    )
}

export default Apicrud;



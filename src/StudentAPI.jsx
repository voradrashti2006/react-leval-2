import axios from 'axios'
import { Field, Form, Formik } from 'formik'
import React, { useEffect, useState } from 'react'


const StudentAPI = () => {

    const [data, setData] = useState([])
    const [ini, setIni] = useState({
        name: "",
        s1: "",
        s2: "",
        s3: ""
    })
    const [editId, setEditId] = useState(null)
    useEffect(() => {
        console.log("=======================");

        dataView()
    }, [])

    async function dataView() {            
        try {
            const response = await axios.get('https://generateapi.techsnack.online/api/item', {
                headers: {
                    Authorization: "6GHBijEF1YrQD9CM"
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
            axios.patch(`https://generateapi.techsnack.online/api/item/${editId}`, rest, {
                headers: {
                    Authorization: "6GHBijEF1YrQD9CM"
                }
            })
                .then((res) => {
                    console.log(res);
                    setIni({
                        name : '',
                        s1 : '',
                        s2 : '',
                        s3 : ''
                    })
                    dataView()
                    setEditId(null)

                })
                .catch((error) => {
                    console.log(error);
                })
        }
        else {
            axios.post('https://generateapi.techsnack.online/api/item', values, {
                headers: {
                    Authorization: "6GHBijEF1YrQD9CM"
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
        
        axios.delete(`https://generateapi.techsnack.online/api/item/${id}`, {
            headers: {
                Authorization: "6GHBijEF1YrQD9CM"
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


     const Total = (i) => {
      console.log(i);
        var total = (i.s1) + (i.s2) + (i.s3)
        return total;
    }

   const parsent = (i) =>{
    console.log(i);
    var tot = (i.s1) + (i.s2) + (i.s3)
    var par = ((tot / 300)*100)
    return par;
    
   }
    const minimum = (i) => {
        var Min = Math.min((i.s1), (i.s2), (i.s3));
        return Min;
    }
    const maximum = (i) => {
        var Max = Math.max((i.s1), (i.s2), (i.s3));
        return Max;
    }


    return(

        <>
            <center>
                <Formik
                    enableReinitialize
                    initialValues={ini}
                    onSubmit={handleSubmit}
                >
                    <Form>
                        <Field name="name"></Field> <br /><br />
                        <Field name="s1" type="number"></Field> <br /><br />
                        <Field name="s2" type="number"></Field> <br /><br />
                        <Field name="s3" type="number"></Field> <br /><br />
                        <button type="submit" >Submit</button> <br /><br />
                    </Form>
                </Formik>


                <table border={1} cellPadding={10}>
                    <thead>
                        <tr>
                            <td>id</td>
                            <td>name</td>
                            <td>s1</td>
                            <td>s2</td>
                            <td>s3</td>
                            <td>Total</td>
                            <td>parsentag</td>
                            <td>min</td>
                            <td>max</td>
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
                                    <td>{i.s1}</td>
                                    <td>{i.s2}</td>
                                    <td>{i.s3}</td>
                                    <td>{Total(i)}</td>
                                    <td>{parsent(i)}</td>
                                    <td>{minimum(i)}</td>
                                    <td>{maximum(i)}</td>
                                    <td>
                                        <button onClick={() => deleteData(i._id)}>DELETE</button>
                                    </td>
                                    <td><button onClick={() => editData(i)}>EDIT</button></td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </center>
        </>
    )

}

export default StudentAPI;
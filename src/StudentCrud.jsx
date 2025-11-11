
import { red } from '@mui/material/colors';
import { useState } from 'react';

function StudentCrud() {

  const [Name, setName] = useState("")
  const [Gujrati, setGujrati] = useState("")
  const [English, setEnglish] = useState("")
  const [Hindi, setHindi] = useState("")
  var [total, settotal] = useState("")
    var [per, setper] = useState("")
    var [min, setmin] = useState("")
    var [max, setmax] = useState("")
  const [list, setList] = useState([])
  const [editid, setEditid] = useState(null)

  const myFunction = () => {
    // console.log(Name);
    // console.log(Gujrati);
    // console.log(English);
    // console.log(Hindi);

  


    const obj = { Name, Gujrati, English, Hindi,total, per, min, max  }
    // console.log(obj);
    setList([...list, obj])

if (!Name) {
            document.getElementById('Name-error').innerHTML = "enter your Name"
        }
        else {
            document.getElementById('Name-error').innerHTML = ""
        }

        if (!Gujrati) {
            document.getElementById('Gujrati-error').innerHTML = "enter your Gujrati marksh"
        }
        else {
            document.getElementById('Gujrati-error').innerHTML = ""
        }


        if (!English) {
            document.getElementById('English-error').innerHTML = "enter your English marksh"
        }
        else {
            document.getElementById('English-error').innerHTML = ""
        }


        if (!Hindi) {
            document.getElementById('Hindi-error').innerHTML = "enter your Hindi marksh"
        }
        else {
            document.getElementById('Hindi-error').innerHTML = ""
        }

        if (Name && Gujrati && English && Hindi) {

        }
        else {
            setList([...list, obj])

        }


    if (editid != null) {
      let copyData = [...list]
      copyData[editid] = obj
      setList(copyData)
      setEditid(null)
    }
    else {
      setList([...list, obj])
    }

    setName("")
    setGujrati("")
    setEnglish("")
    setHindi("")
  }

  const deleteData = (index) => {
    let copy = [...list]
    copy.splice(index, 1)
    setList(copy)
  }
  const editData = (data, index) => {
    setName(data.Name)
    setGujrati(data.Gujrati)
    setEnglish(data.English)
    setHindi(data.Hindi)
    setEditid(index)
  }
 const Total = (i) => {
  // console.log(i);
        var total = parseInt(i.Gujrati) + parseInt(i.English) + parseInt(i.Hindi)
        return total;
    }

   const parsent = (i) =>{
    // console.log(i);
    var xyz = parseInt(i.Gujrati) + parseInt(i.English) + parseInt(i.Hindi)
    var par = ((xyz / 300)*100)
    return par;
    
   }
    const minimum = (i) => {
        var Min = Math.min((i.Gujrati), (i.English), (i.Hindi));
        return Min;
    }
    const maximum = (i) => {
        var Max = Math.max((i.Gujrati), (i.English), (i.Hindi));
        return Max;
    }
  return (
    <>
      <h1 style={{ textAlign: 'center', color: 'black' }}>Student Result</h1>

      <input type="text" Name="" value={Name} id="" onChange={(e) => setName(e.target.value)} />
      <p className='color' style={{color:'red'}} id='Name-error'></p>
      <input type="text" value={Gujrati} id="" onChange={(e) => setGujrati(e.target.value)} />
      <p className='color' style={{color:'red'}} id='Gujrati-error'></p>
      <input type="text" value={English} id="" onChange={(e) => setEnglish(e.target.value)} />
      <p className='color' style={{color:'red'}} id='English-error'></p>
      <input type="text" value={Hindi} id="" onChange={(e) => setHindi(e.target.value)} />
      <p className='color' style={{color:'red'}} id='Hindi-error'></p>
      < br />< br />
      <button onClick={myFunction}>Submit</button>

    <table border={1}>
        <tr>
          <td>Name</td>
          <td>Gujrati</td>
          <td>English</td>
          <td>Hindi</td>
          <td>Total</td>
          <td>parsent</td>
          <td>minimum</td>
          <td>maximum</td>
          <td>DELETE</td>
          <td>EDIT</td>
        </tr>
        {
          list.map((i, index) => (
            <tr>
              <td>{i.Name}</td>
              <td>{i.Gujrati}</td>
              <td>{i.English}</td>
              <td>{i.Hindi}</td>
              <td>{Total(i)}</td>
              <td>{parsent(i)}</td>
              <td>{minimum(i)}</td>
              <td>{maximum(i)}</td>
              <td><button onClick={() => deleteData(index)}>DELETE</button></td>
              <td><button onClick={() => editData(i, index)}>EDIT</button></td>
            </tr>
          ))
        }
      </table>

    </>
  );
}
export default StudentCrud;
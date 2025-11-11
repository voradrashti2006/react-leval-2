

import { useState } from 'react';

function Crud() {

const [Name , setName] = useState("")
const [Surname , setSurname] = useState("")
const [list , setList] = useState([])
const [editid , setEditid] = useState(null)

const myFunction = () => {
  // console.log(Name);
  // console.log(Surname);

  const obj = {Name , Surname}
  // console.log(obj);

  if(editid != null)
  {
    let copyData = [...list]
    copyData[editid] = obj 
    setList(copyData)
    setEditid(null)   
  }
  else
  {
    setList([...list , obj])
  }
    
  setName("")
  setSurname("")
}

const deleteData = (index) => {
  let copy = [...list]
  copy.splice(index , 1)
  setList(copy)
}
const editData = (data, index) => {
  setName(data.Name)
  setSurname(data.Surname)
  setEditid(index)  
}

  return (
    <>

<input type="text" Name="" value={Name} id="" onChange={(e) => setName(e.target.value)} />< br />< br />
<input type="text" Surname="" value={Surname} id="" onChange={(e) => setSurname(e.target.value)} />< br />< br />
<button onClick={myFunction}>Submit</button>


<table border={1}>
  <tr>
    <td>Name</td>
    <td>Surname</td>
    <td>DELETE</td>
    <td>EDIT</td>
  </tr>
  {
    list.map((i, index) => (
      <tr>
        <td>{i.Name}</td>
        <td>{i.Surname}</td>
        <td>
          <button onClick={() => deleteData(index)}>DELETE</button>
        </td>
        <td>
          <button onClick={() => editData(i, index)}>EDIT</button>
        </td>
      </tr>
    ))
  }
</table>


    </>
  );
}

export default Crud;



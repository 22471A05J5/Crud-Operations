import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  const [data,setData] = useState([]);
  const [form,setForm] = useState({ name:"",email:""});
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    const{name,value} = e.target;
    setForm({...form,[name]:value})
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if(form.name && form.email){
      setData([...data,form]);
      setForm({name:"",email:""});
    }
    console.log(data);
  };
  
  const handleDelete = (index) => {
    const filteredData = data.filter((_,i)=>i !== index);
    setData(filteredData);
  };
   const handleEdit = (index) => {
    setEditIndex(index);
    setForm(data[index]);
   };

   const handleUpdate = (e) => {
    e.preventDefault();
    const updateData = [...data]
    updateData[editIndex] = form;
    setData(updateData)
    setForm({name : "", email :""})
   }



  return (
   <>
   <div style={{textAlign: "center",marginTop : "30px"}}>
    <h1>CRUD</h1>
    <form onSubmit={editIndex !==null? handleUpdate : handleAdd}>
      <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange}  required />
      <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <button type="submit">{editIndex !== null? "Update" : "Add"}</button>
    </form>
    <table border="1" style={{margin: "20px auto",width:"50%"}}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.length===0?(
          <tr>
            <td colSpan="3">No Data Avalable</td>
          </tr>
        ):(
          data.map((item,index) =>(
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>
                <button onClick={()=> handleEdit(index)}>Edit</button>
                <button onClick={()=> handleDelete(index)}>Delete</button>
              </td> 
            </tr>
          ))
        )}
      </tbody>

    </table>
   </div>
   </>
  );
}

export default App;
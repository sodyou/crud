import React, { useState } from "react";
import { useEffect} from "react";
import  axios  from "axios"
import { Link, useNavigate } from "react-router-dom";


const Home = () => {
    const navigate = useNavigate()
    const [ data,setData ] = useState([])

    useEffect(() => {
          axios.get("http://localhost:3800/users")
           .then(res => setData(res.data) )
           .catch (err => console.log(err))
    },[])

    
    return ( 
        <div className="container">
            <h2> Crud App with JSON Server</h2>
          <Link to="/Create" className="btn btn-success my-3">Create +</Link>
           <table className="table">
             <thead>
                <tr>
                    <th>ID</th>
                    <th>NAME</th>
                    <th>EMAIL</th>
                    <th>Action</th>
                    
                </tr>
             </thead>
             <tbody>
                {data.map((d) =>{
                    return(
                    <tr key={d.id}>
                        <td>{d.id}</td>
                        <td>{d.name}</td>
                        <td>{d.email}</td>
                        <td>
                            <Link className="text-decoration-none btn btn-success btn-sm" to={`/Update/${d.id}`}>Update</Link>
                            <button className="text-decoration-none btn btn-danger btn-sm" onClick={e => handleDelete(d.id) }>Delete</button>
                            <Link className="text-decoration-none btn btn-primary btn-sm" to={`/read/${d.id}`}>Read</Link>
                        </td>
                        
                    </tr>
                );
                })}
             </tbody>
           </table>

        </div>
     );


     function handleDelete(id) {
        const confirm = window.confirm("Do you like to Delete")
        if (confirm){
            axios.delete("http://localhost:3800/users/" +id)
            .then(res => {
                alert("Record Deleted")
                navigate('/')
            })
        }
     }
}
 
export default Home;
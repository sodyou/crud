import axios from "axios";
import React, { useEffect,useState } from "react";
import { useNavigate, useParams } from "react-router-dom";


const Update = () => {
  
    const {id} = useParams() 

    const [inputData, setInputData ] = useState({
        id: id,
        name: "",
        email: ""
    })
 
    useEffect(() => {
        axios.put("http://localhost:3800/users/" +id )
        .then((res) => {
            setInputData(res.data)
        }).catch ((err) => {
            console.log(err)
        })
    }, [id])
      
    const navigate = useNavigate()
     const handleSubmit =(event) => {
        event.preventDefault()
        axios.put("http://localhost:3800/users/"+id, inputData)
        .then(res => {
            alert("Data updated Successfully")
          navigate('/')
        })

     }


    return ( 
        <div className="d-flex mt-5 w-100 justify-content-center align-items-center">
        <div className="w-50 border bg-secondary text-white p-5">
   <form action="" onSubmit={handleSubmit}>
    <div>
      <label htmlFor="id">ID</label>
      <input type="number" name="id" className="form-control" value={inputData.id} 
      /* onChange={e => setInputData({...inputData,name: e.target.value})} */
      />
    </div>
    <div>
      <label htmlFor="name">Name</label>
      <input type="text" name="name" className="form-control" value={inputData.name} 
      onChange={e => setInputData({...inputData,name: e.target.value})}
      />
    </div>
    <div>
      <label htmlFor="email">Email</label>
      <input type="email" name="email" className="form-control" value={inputData.email}
      onChange={e => setInputData({...inputData,email: e.target.value})}
      />
    </div><br />
    <button className="btn btn-info">Update</button>
   </form>
        </div>
        

    </div>
     );
}
 
export default Update;
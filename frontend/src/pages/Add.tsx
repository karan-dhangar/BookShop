import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Add = () => {
    const [ book, setBook] = useState({
        title:"",
        desc:"",
        price:null,
        cover:""
    })
    const handleChange=(e:any)=>{
        setBook((prev:any)=>{
            return {...prev , [e.target.name]:e.target.value }
        })
    }
    const navigate =useNavigate();
    const handleClick=async()=>{
        try{
           const res = await axios.post("http://localhost:8800/books",book);
           console.log("status ",res.status)
           if(res.status === 200){
            navigate("/");
           }
        }
        catch(err){
         console.log("error is ",err);
        }
    }
    return (
        <div className="form">
          <h1>Add New Book</h1>
          <input type="text" placeholder="title" value={book.title} name="title" onChange={handleChange} />
          <input type="text" placeholder="desc" value={book.desc} name="desc" onChange={handleChange} />      
          <input type="number" placeholder="price" value={book.price} name="price" onChange={handleChange} />      
          <input type="text" placeholder="cover" value={book.cover} name="cover" onChange={handleChange} />      
          <button onClick={handleClick} type="button" className="formButton" >Add</button>  
        </div>
    )
}

export default Add
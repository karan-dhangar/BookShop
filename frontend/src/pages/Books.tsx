import React, { useEffect, useState } from 'react'
import axios from "axios"
import {Link} from "react-router-dom"

const Books = () => {
     const [books,setBooks] = useState([]);
    
     const fetchAllBooks = async () =>{
        try{
           const res = await axios.get("http://localhost:8800/books")
           setBooks(res.data)   
          }
        catch(err){
           console.log("error is ",err);
        }
     }

    useEffect(() => {
      fetchAllBooks();
      
    }, []) 
     
    const handleDeleteBook =async(id)=> {
        try{
          const res = await axios.delete(`http://localhost:8800/books/${id}`);
          if(res.status===200){
            fetchAllBooks();
          }
        }
        catch(err){
          console.log("error is ",err);
        }
    }

    return (
        <div>
          <h1>Book Shop</h1>
          <div className="books">
            {
              books.map(book=>(
                <div className="book" key={book.id}>
                  {book.cover && <img src={book.cover} alt="" />}
                   <h2>{book.title}</h2>
                  <p>{book.desc}</p> 
                  <span>{book.price}</span>
                  <button type="button" className="delete" onClick={()=>{handleDeleteBook(book.id)}}>Delete</button>
                  <button type="button" className="update"><Link to={`/update/${book.id}`}>Update</Link></button>
                </div>
                ))
            }
            </div>
            <button>
               <Link to="/add">Add new Book</Link>
            </button>
          
        </div>
    )
}

export default Books

import express from "express"
import mysql from "mysql2"


const app = express();
app.use(express.json())

const db = mysql.createConnection({
    host : "localhost",
    user: "root",
    password: "karan@123",
    database:"test"
});
app.get("/",(req,res)=>{
    res.json("hello this is backend");
})
app.get("/books",(req,res)=>{
    const  q = "select * from books";
    db.query(q,(err,data)=>{
        if(err)
        return res.json(err);
        return res.json(data);
    })
})
app.post("/books",(req,res)=>{
    const q = "insert into books (`title`,`desc`,`cover`) values (?)";
    const values =[
        req.body.title,
        req.body.desc,
        req.body.cover,
    ];
    db.query(q,[values],(err,data)=>{
        if(err){
            return res.json(err);
        }
            return res.json("Book has been created successfully");
    })
})


app.listen(8800,()=>{
    console.log("Connected to backend");
})
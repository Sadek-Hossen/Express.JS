import express, { json } from 'express'
const app = express()

app.use(express.json())// 

 const port = 5000

 app.listen(port , ()=>{
  console.log(`This is my first server http://localhost:${port} `)
 })

 app.get("/", (req,res)=>{
    res.status(200).json({
        name:'Sadek hossen',
        age:20
    })
 })
app.get("/home",(req,res)=>{
   res.end("Hello home page")
})

app.post("/contuct",(req,res)=>{
   const {name, discription} = req.body;
   res.send(`This is my name ${name} and this is my discription ${discription}`)
})

app.post("/blog",(req,res)=>{
   const {mather,father} = req.body;
   res.status(200).json({
      natherName:`my mather name ${mather}`,
      fatherName:`fathers name is ${father}`
   });
})
app.get("/about",(req,res)=>{
   res.end("Hello about")
})

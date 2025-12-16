import express from 'express'
import type { Request, Response } from 'express'


const PORT=process.env.PORT || 4000

const app=express()


app.get('/',(req:Request,res:Response)=>{
    res.json({
        message:"A very warm welcome!!!"
    })
})
app.get('/:name',(req:Request,res:Response)=>{
    res.json({
        name:req.params.name
    })
})

app.listen(PORT,()=>{
    console.log("Server is running at PORT ",PORT)
})
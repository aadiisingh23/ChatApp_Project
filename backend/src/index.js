import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
dotenv.config()


const PORT = process.env.PORT || 5000;

const app = express()

// middlewares
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))


app.listen(PORT,()=>{
    console.log(`Server is running in port ${PORT}`);
    
})
import express from 'express';
import dotenv from 'dotenv';

dotenv.config()
const app = express();

const PORT = process.env.PORT || 3000

import authRouter from "./routes/auth.route.js"
import messageRouter from './routes/message.route.js'

app.use('/api/auth',authRouter)
app.use('/api/message',messageRouter)


app.get('/', (req, res)=> {
    res.send("This is Home Endpoint.")
})




app.listen(PORT, ()=> console.log(`Hi, server is running at ${PORT} this is good and very good`))
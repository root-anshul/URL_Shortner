//EXTERNAL MODULES
const express = require('express')
const app = express()
const urlrouter = require('./routes/url')
const { connectTOMongoDB } = require('./connectDB')
const URL = require('./models/url')



app.use(express.json())

//ROUTERS
app.use('/url' , urlrouter)
app.get('/:shortId' , async (req,res)=>{
const shortId = req.params.shortId
const entry = await URL.findOneAndUpdate({
  shortId
}, {$push : {
  visitHistory : {timestamp : Date.now()}
}} )
res.redirect(entry.redirectURL)
})

//CONNECTION TO DB
connectTOMongoDB('mongodb://127.0.0.1:27017/short-url').then(()=>{
  console.log(`MongoDB connected`)
})

//LISTERNER
const PORT = 3000
app.listen(PORT, ()=>{
  console.log(`listening on port ${PORT}`)
})
const shortid= require('shortid')
const url = require('../models/url')

async function handlegenerateNewShortURL(req,res) {
res.send(`<p>hello world</p>`)
const body = req.body
if(!body.url) {return res.status(400).json({error: 'url is required'})}
const shortID = shortid()


await url.create({
  shortId : shortID,
  redirectURL:body.url,
  visitHistory:[]
})
  return res.json ({id:shortID})
}

module.exports = {
  handlegenerateNewShortURL
}

const mongoose= require('mongoose')
const { connect } = require("mongoose")

async function connectTOMongoDB(url) {
    return mongoose.connect(url)
  }
  
  module.exports = {
    connectTOMongoDB
  }
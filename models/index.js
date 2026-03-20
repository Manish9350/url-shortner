const mongoose = require('mongoose')
const url = 'mongodb://localhost:27017/short-url'

const db = mongoose.connect(url)
.then(() => console.log('db connected successfully.'))
.catch((err) => console.log(`db connection error: ${err}`)
)


module.exports = db;
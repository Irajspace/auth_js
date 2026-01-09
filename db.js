const mongoose=require('mongoose')

async function connectDb(){
  try{
    await mongoose.connect(process.env.MONGO_DB_URL)
  }catch{
    console.log('error connecting to db')
    process.exit(1)
  }
}
module.exports =connectDb
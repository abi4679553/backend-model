const connectDb = async(mongoose)=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("database connected sucessfully ")

    }
    catch(error){
        console.error("database not connected")

    }

}
module.exports = connectDb;
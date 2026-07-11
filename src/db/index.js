import mongoose  from "mongoose";
const connectdb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("✅ mongodb connected")
        
    } catch (error) {
        console.log("❌ mongodb connection failed", error)
        process.exit(1);
      
        
    }
}
export default connectdb;
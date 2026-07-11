import mongoose, { mongoosePopulatedDocumentMarker, Schema } from "mongoose";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import crypto from 'node:crypto'
const userSchema = new Schema({
    avatar: {
        type:{
            url: String,
            localparh: String
        },
        default : {
            url: `https://placehold.co/600x400`,
            localparh : ""
        },
    },
    username: {
        type: String,
        required : true ,
        unique : true,
        lowercase: true,
        trim : true,
        index: true ,
    },
    email : {
         type: String,
        required : true ,
        unique : true,
        lowercase: true,
        trim : true,
        index: true ,

    },
    name : {
         type: String,
        required : true ,
        trim: true,
    },
    password : {
         type: String,
        required : [true, "password is requiered "],
        unique : true,
    },
    isEmailVerified: {
        type: Boolean,
        default : false ,

    },
    refreshtoken:{
        type : String ,
    },
    forgotpasswordToken : {
        type : String,
    },
    forgotpasswordexpiry: {
        type : Date,
    },
    emailVerificationToken : {
        type : String,
    },
    emailVerificationExpiry: {
        type : Date,
    },},
    {timestamps : true}
)
userSchema.pre("save", async  function(next) {
    if(!this.isModified(this.password)) return next();
    this.password = await bcrypt.hash(this.password, 10 );
    next();
});
userSchema.methods.isPasswordCorrect = async function(password) {
    return await bcrypt.compare(password,this.password);
    
}
userSchema.methods.generateaccestoken = async function (){
    return jwt.sign({
        _id : this._id,
        email : this.email,
        username : this.username,
     },
     process.env.ACCESS_TOKEN_SECRET,
     {expiresIn: process.env.ACCESS_TOKEN_EXPIRY}
    )
}
userSchema.methods.generaterefreshtoken = async function () {
    return jwt.sign(
        {   
            _id : this._id,
            email : this.email,
            username : this.username,
        },
        process.env.REFRESH_TOKEN_SECRET,
        {expiresIn :process.env.REFRESH_TOKEN_EXPIRY},
);
};
userSchema.methods.generateTemporaryToken = async function(){
    const unhashedToken = crypto.randomBytes(20).toString("hex");
    const hashedToken = crypto.createHash("sha256").update(unhashedToken).digest("hex");
    const tokenExpiry = Date.now() + (20 * 60 * 1000) // 20 mins
    return {unhashedToken,hashedToken,tokenExpiry}

}
export  const User = mongoose.model("User",userSchema)
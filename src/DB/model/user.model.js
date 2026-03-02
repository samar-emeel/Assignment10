import mongoose from "mongoose";
import { GenderEnum, ProviderEnum, RoleEnum } from "../../common/enums/index.js";

const userSchema= new mongoose.Schema({

   firstName:{type:String,
    minLength:2,
    maxLength:25,
    required:true,
    trim:true
   },

    lastName:{type:String,
    minLength:2,
    maxLength:25,
    required:true,
    trim:true
   },

   email:{
    type:String,
    required:true,
    unique:true
   },

   password:{
    type:String,
    required:function(){
        return this.provider==ProviderEnum.System
    }
   },
    
   phone:String,

    provider:{
        type:Number,
        enum:Object.values(ProviderEnum),
        default:ProviderEnum.System},
    role:{
        type:Number,
        enum:Object.values(RoleEnum),
        default:RoleEnum.User},

   gender:{type:Number,enum:Object.values(GenderEnum),default:GenderEnum.Male},
   profilePicture:String,
   coverprofilePictures:[String],
   confirmEmail:Date,
   changeCredentailsTime:Date
   

},{
    collection:"Route_Users",
    timestamps:true,
    strict:true,
    strictQuery:true,
    optimisticConcurrency:true,
    autoIndex:true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
})

userSchema.virtual("username").set(function(value){
    const [firstName,lastName]=value?.split(' ')|| [];
    this.set({firstName,lastName})
}).get(function(){
    return this.firstName + " " + this.lastName;
})

export const UserModel=mongoose.models.User || mongoose.model("User",userSchema)

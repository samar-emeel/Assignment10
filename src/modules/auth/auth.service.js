
import { ACCESS_TOKEN_SECRET_KEY } from "../../../config/config.service.js"
import { HashApproachEnum } from "../../common/enums/security.enum.js"
import {compareHash, ConflictException ,generateDecryption,generateEncryption,generateHash,NotFoundException} from "../../common/utils/index.js"
import { UserModel,findOne,createOne} from "../../DB/index.js"
import jwt from 'jsonwebtoken'


export const signup = async (inputs) => {

    const{username,email,password,phone}=inputs

    const checkUserExist=await findOne({
        model:UserModel,
        filter:{email}
    })
    if (checkUserExist) {
        throw ConflictException({message:'Email exist'})
    }
    
    const user=await createOne({
        model:UserModel,
        data:{username,
            email,
            password: await generateHash({plaintext:password}),
            phone:await generateEncryption(phone)
        }
    })
   return user
}



export const login = async (inputs) => {

    const{email,password}=inputs

    const user=await findOne({
        model:UserModel,
       filter:{ email},
       options:{
        lean:true
       }
    })
    if (!user){
        throw NotFoundException({message:'Invalid login credentails'})
    }
    if (!await compareHash({plaintext:password,ciphertext:user.password})) {
        throw NotFoundException({message:'Invalid login credentails'})
        
    }
    // user.phone=await generateDecryption(user.phone)
    const access_token=jwt.sign({sub:user._id,extra:250},ACCESS_TOKEN_SECRET_KEY)

   return access_token
}


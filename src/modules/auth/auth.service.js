
import { USER_ACCESS_TOKEN_SECRET_KEY, USER_REFRESH_TOKEN_SECRET_KEY } from "../../../config/config.service.js"
import { HashApproachEnum } from "../../common/enums/security.enum.js"
import {compareHash, ConflictException ,createLoginCredentials,ErrorException,generateDecryption,generateEncryption,generateHash,NotFoundException} from "../../common/utils/index.js"
import { UserModel,findOne,createOne} from "../../DB/index.js"
import jwt from 'jsonwebtoken'
import { OAuth2Client } from "google-auth-library"
import { verify } from "argon2"
import { model } from "mongoose"
import { ProviderEnum } from "../../common/enums/user.enum.js"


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



export const login = async (inputs,issuer) => {

    const{email,password}=inputs

    const user=await findOne({
        model:UserModel,
       filter:{ email,provider:ProviderEnum.System},
       options:{
        // lean:true
       }
    })
    if (!user){
        throw NotFoundException({message:'Invalid login credentails'})
    }
    if (!await compareHash({plaintext:password,ciphertext:user.password})) {
        throw NotFoundException({message:'Invalid login credentails'})
        
    }
    return createLoginCredentials(user,issuer)
}


// {
//   iss: 'https://accounts.google.com',
//   azp: '954142779375-31h458ljv1tv10m0b0vqi7b1o603moej.apps.googleusercontent.com',
//   aud: '954142779375-31h458ljv1tv10m0b0vqi7b1o603moej.apps.googleusercontent.com',
//   sub: '103662552911850221428',
//   email: 'sameremeel@gmail.com',
//   email_verified: true,
//   nbf: 1772378263,
//   name: 'Samer Emeel',
//   picture: 'https://lh3.googleusercontent.com/a/ACg8ocLHrBpGrievz8Q1fYo023jk3iZWkIpsHIrL9wtdAUV1mJpMeA=s96-c',
//   given_name: 'Samer',
//   family_name: 'Emeel',
//   iat: 1772378563,
//   exp: 1772382163,
//   jti: 'febc08be52ab2913cd56434b014de7b07193a09e'
// }





const verifyGoogleAccount=async(idToken)=>{
 
const client = new OAuth2Client();

  const ticket = await client.verifyIdToken({
      idToken ,
      audience: "954142779375-31h458ljv1tv10m0b0vqi7b1o603moej.apps.googleusercontent.com", 
  });
  const payload = ticket.getPayload();
  if (!payload?.email_verified) {
    throw ErrorException({message:"fail to verify by google"})
  }
  return payload
 
}

export const loginWithGmail=async(idToken,issuer)=>{

   const payload= await verifyGoogleAccount(idToken)
   console.log(payload);
   const user= await findOne({
    model:UserModel,
    filter:{email:payload.email,provider:ProviderEnum.Google}
   })
   if (!user) {
    
        throw NotFoundException({message:"Not registered account"})
    }
   
   
   return await createLoginCredentials(user,issuer)
}

  



export const signupWithGmail=async(idToken,issuer)=>{

   const payload= await verifyGoogleAccount(idToken)
   console.log(payload);
   const checkExist= await findOne({
    model:UserModel,
    filter:{email:payload.email}
   })
   if (checkExist) {
    if (checkExist.provider!=ProviderEnum.Google) {
        throw ConflictException({message:"invalid login provider"})
    }
    return {status: 200, credentials: await loginWithGmail(idToken, issuer) };
   }
   const user=await createOne({
    model:UserModel,
    data:{
        firstName:payload.given_name,
        lastName:payload.family_name,
        email:payload.email,
        profilePicture:payload.picture,
        confirmEmail:new Date(),
        provider:ProviderEnum.Google
    }
   })
   return{status:201,credentials:await createLoginCredentials(user,issuer)}

  
}
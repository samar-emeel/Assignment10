import { TokenTypeEnum } from "../common/enums/index.js";
import { ConflictException, decodeToken, ErrorException, NotFoundException } from "../common/utils/index.js";
import{login} from "../modules/auth/auth.service.js"



export const authentication= (tokenType=TokenTypeEnum.Access)=>{
     
    return async(req,res,next)=>{
        
        const[schema,credentails]=req.headers.authorization?.split(" ") || []
        console.log({authorization,schema,credentails});
        if (!schema|| !credentails) {
            throw NotFoundException({mrssage:"missing authontication key or invalid approach"})
        }


        switch (schema) {
            case "Basic":
                const [email,password]=Buffer.from(credentails,'base46').toString().split(":") ||[];
                await login({email,password},`${req.protocol}://${req.host}`);
                
                console.log(data);
                
                break;
          case"Bearer":
       req.user= await decodeToken({token: credentails,tokenType})
       break;
            default:
                throw ConflictException({message:"missing authontication schema"})
                break;
        }
        
       next()
    }
}


export const authorization= (accessRoles=[])=>{
     
    return async(req,res,next)=>{
        if (!accessRoles.includes(req.user.role)) {
            throw ErrorException({message:"Not authorized account"})
            
        }
    
       next()
    }
}
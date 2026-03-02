import { Router } from "express";
import { profile,rotateToken} from "./user.service.js";
import { successResponse } from "../../common/utils/index.js";
import { authentication, authorization } from "../../middleware/authentication.middleware.js";
import { TokenTypeEnum } from "../../common/enums/security.enum.js";
import { endpoint } from "./user.authorization.js";

const router=Router()

router.get("/" ,
    authentication(),
    // authorization(endpoint.profile),
     async(req,res,next)=>{
    const account=await profile(req.user)
    console.log(req.headers.authorization);
    
        return successResponse({res,status:201,data:{account}})
    
})

router.get("/rotate-Token",
    authentication(TokenTypeEnum.Refresh),
    async(req,res,next)=>{
    const credentails=await rotateToken(req.user,`${req.protocol}://${req.host}`)
        return successResponse({res,status:201,data:{credentails}})

})
export default router

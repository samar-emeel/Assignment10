import { Router } from "express";
import { profile} from "./user.service.js";
import { successResponse } from "../../common/utils/index.js";
const router=Router()

router.get("/" , async(req,res,next)=>{
    const account=await profile(req.headers.authorization)
    console.log(req.headers.authorization);
    
        return successResponse({res,status:201,data:{account}})
    
})
export default router

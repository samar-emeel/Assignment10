import { Router } from 'express'
import {  signup,login } from './auth.service.js';
import { successResponse } from '../../common/utils/index.js';

const router = Router(); 

router.post("/signup", async (req, res, next) => {
    const account = await signup(req.body)
    return successResponse({res,status:201,data:{account}})
    
});

router.post("/login", async (req, res, next) => {
    const credentails = await login(req.body)
    return successResponse({res,data:{credentails}})
    
});



export default router
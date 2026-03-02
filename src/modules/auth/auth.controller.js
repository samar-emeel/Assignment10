import { Router } from 'express'
import {  signup,login ,signupWithGmail} from './auth.service.js';
import { successResponse } from '../../common/utils/index.js';

const router = Router(); 

router.post("/signup", async (req, res, next) => {
    const account = await signup(req.body)
    return successResponse({res,status:201,data:{account}})
    
});

router.post("/login", async (req, res, next) => {
    console.log(`${req.protocol}://${req.host}`);
    
    const credentials = await login(req.body,`${req.protocol}://${req.host}`)
    return successResponse({res,data:{credentials}})
    
});

router.post("/signup/gmail", async (req, res, next) => {
    const {status,credentials} = await signupWithGmail(req.body.idToken,`${req.protocol}://${req.host}`)
    return successResponse({res,status,data:{...credentials}})
})
export default router
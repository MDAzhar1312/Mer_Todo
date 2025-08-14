import express from 'express';
import getToken from '../middlewares/getToken.js';
import { getUser } from '../controllers/user.controllers.js';


const userRouter = express.Router()


userRouter.get('/get-user', getToken, getUser)


export default  userRouter
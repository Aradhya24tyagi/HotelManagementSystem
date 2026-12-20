import express from "express";
import {protect} from "../middleware/authMiddleware.js";
import { getUserData, storeRecentSearchedCities } from "../controllers/userController.js";
import { debugUserStatus } from "../controllers/debugController.js";
import { syncUserFromClerk } from "../controllers/syncController.js";



const userRouter = express.Router()

userRouter.get('/', protect, getUserData)
userRouter.get('/debug', protect, debugUserStatus)
userRouter.post('/sync', protect, syncUserFromClerk)
userRouter.post('/store-recent-search', protect, storeRecentSearchedCities)


export default userRouter;
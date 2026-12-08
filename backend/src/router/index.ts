import express from 'express'

import userRouter from './user.router.js'
import categoryRouter from './category.router.js'
import scheduleRouter from './schedule.router.js'
const router = express.Router(

)

router.use('/user', userRouter)
router.use('/category', categoryRouter)
router.use('/schedule', scheduleRouter)
export default router
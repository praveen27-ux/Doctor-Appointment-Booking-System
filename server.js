import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'

// Routes
import adminRouter from './routes/adminRoute.js'
import authRouter from './routes/authRoute.js'
import doctorRouter from './routes/doctorRoute.js'
import appointmentRouter from './routes/appointmentRoute.js'
import paymentRouter from './routes/paymentRoute.js'
import userRouter from './routes/userRoute.js'  // ✅ Make sure this file exists

const app = express()
const port = process.env.PORT || 4000

// Connect to DB and Cloudinary
connectDB()
connectCloudinary()

// Middlewares
app.use(cors())
app.use(express.json())

// Routes
app.use('/api/admin', adminRouter)
app.use('/api/auth', authRouter)
app.use('/api/doctors', doctorRouter)
app.use('/api/appointments', appointmentRouter)
app.use('/api/payments', paymentRouter)
app.use('/api/user', userRouter)  // ✅ Must match your router

// Test root
app.get('/', (req, res) => res.send('API WORKING 🚀'))

app.listen(port, () => console.log(`Server started on port ${port}`))

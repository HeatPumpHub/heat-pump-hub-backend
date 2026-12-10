import express from 'express'
import cors from 'cors'
import routes from './routes/index.js'
import { errorHandler } from './middleware/error.middleware.js'
import { deserializeUser } from './middleware/deserialize-user.middleware.js'

const app = express()

app.use(cors())

app.use(express.json())

app.use(deserializeUser)

app.use('/api/v1', routes)

app.use(errorHandler)

export default app
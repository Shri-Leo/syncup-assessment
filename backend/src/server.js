import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import http from "http"
import redisClient from "./config/redis.js"
import { initializeSocket } from "./sockets/socket.js"
import feedsRouter from "./feed/routes/feedRoutes.js"
import db from "./config/db.js"
import { connectRedis } from "./config/redis.js"

const app = express()

dotenv.config()

app.use(cors())
app.use(express.json())

app.use("/feed", feedsRouter)

app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW")
    res.json({
      message: "Server running successfully",
      time: result.rows[0]
    })
  } catch (error) {
    console.log(error)

    res.status(500).json({
      error: "Database error"
    })
  }
})

const server = http.createServer(app)

initializeSocket(server)

const PORT = process.env.PORT || 5000

const startServer = async () => {
  try {
    await connectRedis()

    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (err) {
    console.log(err)
  }
}

startServer()
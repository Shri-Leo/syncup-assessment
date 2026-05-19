import { createClient } from "redis"
import dotenv from "dotenv"

dotenv.config()

const redisClient = createClient({url: process.env.REDIS_URL})

redisClient.on("connect", () => {
  console.log("Redis Connected")
})

redisClient.on("error", (error) => {
  console.log("Redis Error:", error)
})

export const connectRedis = async () => {
  await redisClient.connect()
}

export const getCache = async (key) => {
  const data = await redisClient.get(key)

  if (!data) {
    return null
  }

  return JSON.parse(data)
}

export const setCache = async (key, value) => {
  await redisClient.set(key, JSON.stringify(value))
}

export const deleteFeedCaches = async () => {

  try {

    const keys = await redisClient.keys("feeds:*")

    if (keys.length > 0) {

      await redisClient.del(keys)
    }

  } catch (error) {

    console.log(
      "Redis Cache Delete Error:",
      error
    )
  }
}

export default redisClient
import { 
  getAllFeedModel,
  createFeedModel,
 } from "../models/feedModel.js"
 import {
  getCache,
  setCache,
  deleteFeedCaches,
 } from "../../config/redis.js"
 import { getIO } from "../../sockets/socket.js"

 export const getAllFeedsController = async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 5
    const offset = Number(req.query.offset) || 0

    const cacheKey = `feeds:${limit}:${offset}`
    const cacheFeeds = await getCache(cacheKey)

    if (cacheFeeds) {
      console.log("Serving feeds from Redis")

      return res.status(200).json({
        success: true,
        source: "redis-cache",
        feeds: cacheFeeds
      })
    }

    const feeds = await getAllFeedModel(limit, offset)

    await setCache(cacheKey, feeds)

    return res.status(200).json({
      success: true,
      source: "database",
      feeds
    })
  } catch (error) {
    console.log(error)

    return res.status(500).json({
      success: false,
      message: "Failed to fetch feeds"
    })
  }
 }

 export const createFeedController = async (req, res) => {
  try {
    const { message } = req.body
    
    if (!message) {
      return res.status(500).json({
        success: false,
        message: "Message is required"
      })
    }

    const newFeed = await createFeedModel(message)

    await deleteFeedCaches()

    const io = getIO()

    io.emit("new-feed", newFeed)

    return res.status(201).json({
      success: true,
      message: "Feed created successfully",
      feed: newFeed
    })
  } catch (error) {
    console.log(error)

    return res.status(500).json({
      success: false,
      message: "Failed to create feed"
    })
  }
 }
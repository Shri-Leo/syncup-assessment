import express from "express"
import {
  getAllFeedsController,
  createFeedController,
} from "../controllers/feedContoller.js"

const feedsRouter =express.Router()

feedsRouter.get("/", getAllFeedsController)
feedsRouter.post("/", createFeedController)

export default feedsRouter
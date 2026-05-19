import axios from "axios"

const API = axios.create({baseURL: "http://localhost:5000"})

export const getFeedsApi = async (limit = 5, offset = 0) => {
  return await API.get(`/feed?limit=${limit}&offset=${offset}`)
}

export const createFeedApi = async (message) => {
  return await API.post("/feed", {
    message
  })
}
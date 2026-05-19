import { io } from "socket.io-client"

const socket = io(
  "http://localhost:5000",
  {
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000
  }
)

socket.on("connect", () => {
  console.log("Socket Connected")
})

socket.on("disconnect", () => {
  console.log("Socket Disconnected")
})

socket.on("reconnect", () => {
  console.log("Socket Reconnected")
})

export default socket
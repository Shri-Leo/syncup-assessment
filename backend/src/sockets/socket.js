import { Server } from "socket.io"

let io

export const initializeSocket = (server) => {
  io = new Server(server, {
    cors: {
        origin:"*"
    }
  })

  io.on("connection", (socket) => {
    console.log(`Socket Connect: ${socket.id}`)

    socket.on("disconeect", () => {
      console.log(`Socket Disconnected: ${socket.id}`)
    })
  })
}

export const getIO = () => {
  if (!io) {
    throw new Error("Socket.io not intitialized")
  }

  return io
}
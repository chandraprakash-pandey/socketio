const express = require("express")
const http = require("http")
const path = require("path")
const { Server } = require("socket.io");


const app = express()
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.resolve("./public")))

//Socket io
io.on("connection", (socket) => {
    // console.log(`A new user has connected ${socket.id}`)
    socket.on('user-message', message => {
        // console.log("A new User messg", message);
        io.emit("message", message)
        
    })
})

app.get("/", (req,res) => {
    return res.status(200).sendFile('/public/index.html')
})

server.listen(9000, () => console.log(`Server started at PORT: 9000`))
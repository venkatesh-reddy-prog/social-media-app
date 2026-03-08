const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

// --------------------
// In-memory storage
// --------------------

let users = []
let posts = [
  {
    _id: Date.now(),
    user: "system",
    content: "Hello from backend post 1",
    createdAt: new Date()
  },
  {
    _id: Date.now() + 1,
    user: "system",
    content: "This is post 2",
    createdAt: new Date()
  },
  {
    _id: Date.now() + 2,
    user: "system",
    content: "Social media platform working",
    createdAt: new Date()
  }
]

let friendRequests = []
let messages = []

// --------------------
// POSTS API
// --------------------

// Get all posts
app.get("/api/posts", (req, res) => {
  res.json(posts)
})

// Create post
app.post("/api/posts", (req, res) => {

  const { content } = req.body

  if (!content) {
    return res.status(400).json({ error: "Post content required" })
  }

  const newPost = {
    _id: Date.now(),
    user: "demoUser",
    content,
    createdAt: new Date()
  }

  posts.unshift(newPost)

  res.json(newPost)
})


// --------------------
// AUTH API
// --------------------

// Register
app.post("/api/auth/register", (req, res) => {

  const { username, email, password } = req.body

  if (!username || !email || !password) {
    return res.status(400).json({ error: "All fields required" })
  }

  const user = {
    id: Date.now(),
    username,
    email,
    password,
    friends: []
  }

  users.push(user)

  res.json({
    message: "User registered successfully",
    user
  })
})


// Login
app.post("/api/auth/login", (req, res) => {

  const { email, password } = req.body

  const user = users.find(
    u => u.email === email && u.password === password
  )

  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" })
  }

  res.json({
    message: "Login successful",
    token: "demo-token",
    user
  })
})


// --------------------
// USERS API
// --------------------

// Get all users
app.get("/api/users", (req, res) => {
  res.json(users)
})


// Search users
app.get("/api/users/search", (req, res) => {

  const { name } = req.query

  const result = users.filter(u =>
    u.username.toLowerCase().includes(name?.toLowerCase())
  )

  res.json(result)

})


// --------------------
// FRIEND REQUEST API
// --------------------

// Send request
app.post("/api/friends/request", (req, res) => {

  const { fromUser, toUser } = req.body

  const request = {
    id: Date.now(),
    fromUser,
    toUser,
    status: "pending"
  }

  friendRequests.push(request)

  res.json({
    message: "Friend request sent",
    request
  })
})


// Accept request
app.post("/api/friends/accept", (req, res) => {

  const { requestId } = req.body

  const request = friendRequests.find(r => r.id === requestId)

  if (!request) {
    return res.status(404).json({ error: "Request not found" })
  }

  request.status = "accepted"

  res.json({
    message: "Friend request accepted",
    request
  })
})


// --------------------
// MESSAGES API
// --------------------

// Send message
app.post("/api/messages", (req, res) => {

  const { sender, receiver, text } = req.body

  const message = {
    id: Date.now(),
    sender,
    receiver,
    text,
    createdAt: new Date()
  }

  messages.push(message)

  res.json(message)
})


// Get conversation
app.get("/api/messages/:user1/:user2", (req, res) => {

  const { user1, user2 } = req.params

  const conversation = messages.filter(
    m =>
      (m.sender === user1 && m.receiver === user2) ||
      (m.sender === user2 && m.receiver === user1)
  )

  res.json(conversation)
})


// --------------------
// SERVER
// --------------------

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000")
})
require("./config/connectDB.js");

const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
require("dotenv").config();

const { setupWebSocket } = require("./services/setupWebSocket");

const product = require("./routes/product");
const review = require("./routes/review");
const order = require("./routes/order");
const faq = require("./routes/faq");
const graph = require("./routes/graph.js");
const ai = require("./routes/ai.js");
const auth = require("./routes/auth");

const PORT = 8080;
const app = express();


// ✅ CORRECT CORS CONFIG (IMPORTANT FIX)
app.use(cors({
  origin: true, // allow any origin (local dev), CORS library sets Access-Control-Allow-Origin to request origin
  credentials: true
}));

// allow preflight to expose credentials headers
app.options("*", cors({
  origin: true,
  credentials: true
}));

app.use(express.json());

const server = http.createServer(app);
const io = new Server(server);

setupWebSocket(io);


// ✅ Health Check
app.get("/", (req, res) => {
  res.send("KisanStore Server is running");
});


// ✅ Routes
app.use("/auth", auth);
app.use("/products", product);
app.use("/reviews", review);
app.use("/order", order);
app.use("/faqs", faq);
app.use("/graph", graph);
app.use("/ai", ai);


// ✅ Start Server
server.listen(PORT, () => {
  console.log(`Server is running on PORT: ${PORT}`);
});
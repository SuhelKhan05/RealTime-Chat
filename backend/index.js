const dotenv = require("dotenv");
const express = require("express");
const authrouter = require("./routes/auth.routes");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const { app, server } = require("./socket/socket");
dotenv.config();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser());

// getting-started.js
const mongoose = require("mongoose");
const userRouter = require("./routes/user.routes");
const messageRouter = require("./routes/message.routes");

main().catch((err) => console.log(err));

async function main() {
  await mongoose.connect(process.env.MONGO_URL);
  console.log(" db CONNECTION IS SUCCESSFULL");
}

app.get("/", (req, res) => {
  res.send("Hello World");
});
app.use("/api/auth", authrouter);
app.use("/api/user", userRouter);
app.use("/api/user", messageRouter);

const port = process.env.PORT;
server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

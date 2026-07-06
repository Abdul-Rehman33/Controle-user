const express = require('express');

const { connectMongoDb } = require('./connection');
const { logReqRes } = require('./Middlewares/index');
const userRouter = require('./routes/user');


const app = express();
const port = 4000;

// Connect to MongoDB
connectMongoDb("mongodb://localhost:27017/data").then(() => console.log("MongoDB Connected!"));


// midleware--pluggin
app.use(express.urlencoded({ extended: false }));
app.use(logReqRes('log.txt' ));

// Routes
app.use("/api/users", userRouter);


app.listen(port, () => console.log(`Server Started at port ${port}`))
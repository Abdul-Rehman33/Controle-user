const express = require('express');
const fs = require('fs');
// const users = require('./MOCK_DATA.json');
const { error } = require('console');
const mongoose = require('mongoose');
const app = express();
const port = 4000;

// Connect to MongoDB

mongoose
    .connect('mongodb://localhost:27017/data')
    .then(() => console.log("MongoDB Conected"))
    .catch((err) => console.log(err));

// Schema
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
    },
    gender: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    jobTitle: {
        type: String,
    },
});


const User = mongoose.model('user', userSchema);

// midleware--pluggin
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
    console.log("middleware 1");
    fs.appendFile('log.txt', `${Date.now()} ${req.method} ${req.paath}\n`, (err, data) => {
        next();
    })

})

app.get("/users", async (req, res) => {
    const allDBusers = await User.find({});

    const html = `
    <ul>
        ${allDBusers.map((user) => `<li>${user.firstName} ${user.email}</li>`).join("")}
    </ul>
    `;
    res.send(html);
});

// REST APIs

app.get("/api/users", async (req, res) => {
    const allDBusers = await User.find({});
    return res.json(allDBusers);
});

app.route('/api/users/:id')
    .get(async (req, res) => {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ error: "User not found" });
        return res.json(user);
    })
    .patch(async (req, res) => {
        // UpDate user with id
        await User.findByIdAndUpdate(req.params.id, { lastName: "Updated" });
        return res.json({ status: 'pending' })
    })
    .delete(async (req, res) => {
        // DELETE user with id
        await User.findByIdAndDelete(req.params.id);
        return res.json({ status: 'Success' })
    })

app.post("/api/users", async (req, res) => {
    // add a new record
    const body = req.body;
    if (!body
        || !body.first_name
        || !body.last_name
        || !body.email
        || !body.gender
        || !body.job_title) {
        return res.status(400).json({ msg: "Bad Request" })
    }
    const result = await User.create({
        firstName: body.first_name,
        lastName: body.last_name,
        email: body.email,
        gender: body.gender,
        jobTitle: body.job_title,
    })
    console.log(result);
    return res.status(201).json({ msg: "User Created" });

})

// app.get("/api/users/:id", (req, res) => {
//     const id = Number(req.params.id);
//     const user = users.find((user) => user.id === id );
//     return res.json(user);
// });



app.listen(port, () => console.log(`Server Started at port ${port}`))
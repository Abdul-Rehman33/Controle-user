const User = require('../models/user');

async function handleGetAllUsers(req, res) {
    const allDbUsers = await User.find({});
    return res.json(allDbUsers);   
}
async function handleGetUserById(req, res) {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    return res.json(user);
}
async function handleUpdateUserById(req, res) {
    // UpDate user with id
    await User.findByIdAndUpdate(req.params.id, { lastName: "Updated" });
    return res.json({ status: 'pending' })
}
async function handleDeleteUserById(req, res) {
    // DELETE user with id
    await User.findByIdAndDelete(req.params.id);
    return res.json({ status: 'Success' })
}
async function handleCreateNewUser(req, res) {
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
    return res.status(201).json({ msg: "User Created", id: result._id });
}

module.exports = {
    handleGetAllUsers,
    handleGetUserById,
    handleUpdateUserById,
    handleDeleteUserById,
    handleCreateNewUser
}
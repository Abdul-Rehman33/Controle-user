const express = require('express');
const {
    handleGetAllUsers,
    handleGetUserById,
    handleUpdateUserById,
    handleDeleteUserById,
    handleCreateNewUser
} = require('../controller/user');

const router = express.Router();


// router.get("/", async (req, res) => {
//     const allDBusers = await User.find({});

//     const html = `
//     <ul>
//         ${allDBusers.map((user) => `<li>${user.firstName} ${user.email}</li>`).join("")}
//     </ul>
//     `;
//     res.send(html);
// });

// REST APIs

router
    .route('/:id')
    .get(handleGetUserById)
    .patch(handleUpdateUserById)
    .delete(handleDeleteUserById)

router
    .route("/")
    .get(handleGetAllUsers)
    .post(handleCreateNewUser);

module.exports = router;

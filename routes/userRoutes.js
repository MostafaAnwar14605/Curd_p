const express = require("express");
const router = express.Router();
const controller = require("../controllers/userController");

router.get("/", controller.getUsers);
router.post("/add", controller.addUser);
router.get("/delete/:id", controller.deleteUser);
router.post("/update/:id", controller.updateUser);

module.exports = router;
const router = require("express").Router();
const authentication = require("../middleware/authentication");
const authorization = require("../middleware/authorization");
const userController = require('../controller/user.controller')
const multer = require("multer");
const upload = multer();

router.post("/register", upload.none(), userController.register);
router.post("/login", upload.none(), userController.login);
router.delete("/:id", authentication, authorization("Librarian"), userController.deleteUser);

module.exports = router;

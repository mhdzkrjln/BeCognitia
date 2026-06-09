const router = require("express").Router();
const authentication = require("../middleware/authentication");
const authorization = require("../middleware/authorization");
const memberController = require('../controller/member.controller')

router.get("/profile", authentication, memberController.getProfile);
router.put("/profile", authentication, memberController.updateProfile);
router.get("/", authentication, authorization("Librarian"), memberController.getAll);

module.exports = router;

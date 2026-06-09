const router = require("express").Router();
const multer = require('multer')
const authentication = require('../middleware/authentication')
const authorization = require('../middleware/authorization')
const upload = multer()
const fineController = require('../controller/fine.controller')

router.get("/", authentication, authorization("Librarian", "Member"), fineController.getAll);
router.get("/:id", authentication, authorization("Librarian", "Member"), fineController.getById);
router.put("/:id", authentication, authorization("Librarian", "Member"), upload.none(), fineController.update);

module.exports = router;


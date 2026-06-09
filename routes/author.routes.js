const router = require("express").Router();
const multer = require("multer");
const authorController = require('../controller/author.controller')
const authentication = require('../middleware/authentication')
const authorization = require('../middleware/authorization')
const upload = multer()

router.get("/", authorController.getAll);
router.get("/:id", authorController.getById);

router.post("/", authentication, authorization("Librarian"), upload.none(), authorController.create);
router.put("/:id", authentication, authorization("Librarian"), upload.none(), authorController.update);
router.delete("/:id", authentication, authorization("Librarian"), authorController.delete);

module.exports = router;
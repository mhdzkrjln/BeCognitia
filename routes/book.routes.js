const router = require("express").Router();
const authentication = require('../middleware/authentication')
const authorization = require('../middleware/authorization')
const upload = require("../middleware/multer");
const bookController = require('../controller/book.controller')

router.get("/", bookController.getAll);
router.get("/:id", bookController.getById);

router.post("/", authentication, authorization("Librarian"), upload.single("image"), bookController.create);
router.put("/:id", authentication, authorization("Librarian"), upload.single("image"), bookController.update);
router.delete("/:id", authentication, authorization("Librarian"), bookController.delete);

module.exports = router;
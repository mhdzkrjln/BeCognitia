const router = require("express").Router();
const multer = require("multer");
const authentication = require('../middleware/authentication')
const authorization = require('../middleware/authorization')
const upload = multer()
const loanController = require('../controller/loan.controller')

router.post("/", authentication, authorization("Librarian"), upload.none(), loanController.create);
router.get("/", authentication, authorization("Librarian", "Member"), loanController.getAll);
router.get("/:id", authentication, authorization("Librarian", "Member"),loanController.getById);
router.put("/:id", authentication, authorization("Librarian"), upload.none(), loanController.update);
router.delete("/:id", authentication, authorization("Librarian"), loanController.delete);

module.exports = router;
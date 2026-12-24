const express = require('express');
const router = express.Router();
const Contact = require("../contact");

const CreateController = require("../controllers/createController");
const DeleteController = require("../controllers/deleteController");
const UpdateController = require("../controllers/updateController");
const ReadController = require("../controllers/readController");

router.post("/user", CreateController.create);

router.get("/user", ReadController.read);

router.get("/user/:id", ReadController.readById);

router.delete("/user/:id", DeleteController.Delete);

router.put("/user/:id", UpdateController.update);

module.exports = router;
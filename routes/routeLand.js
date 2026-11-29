const express = require("express");
const router = express.Router();
const LandControl = require("../controllers/LandControl");

router.get("/all", LandControl.showAll);
router.get("/details/:id", LandControl.detail);
router.get("/add", LandControl.form);
router.post("/create", LandControl.created);
router.get("/", LandControl.home);

module.exports = router;

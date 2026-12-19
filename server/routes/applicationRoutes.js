const express = require("express");
const router = express.Router();

const {
  getApplications,
  getApplication,
  createApplication,
  updateApplication,
  deleteApplication,
} = require("../controllers/applicationController");

// GET all applications and POST a new application
router.route("/")
  .get(getApplications)
  .post(createApplication);

// GET, UPDATE and DELETE a single application
router.route("/:id")
  .get(getApplication)
  .put(updateApplication)
  .delete(deleteApplication);

module.exports = router;

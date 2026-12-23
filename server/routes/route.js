const express = require("express");
const router = express.Router();
const upload = require("../service/multerConfig");
const { requireAdmin } = require("../service/auth");

const { createUser, userLogin } = require("../controllers/user");
const {
  createCategory,
  getAllCategories,
  deleteCategory,
  addCity,
  getAllCities,
  deleteCity,
} = require("../controllers/cityAndCategory");
const { newJob, getAllJobs, deleteJob } = require("../controllers/jobs");
const { Auth, logout } = require("../controllers/auth");

// router.route("/signup").post(createUser);
router.post("/signup", upload.single("image"), createUser);
router.route("/login").post(userLogin);
router.route("/check-auth").get(Auth);
router.route("/logout").post(logout);

router
  .route("/add/category")
  .post(requireAdmin, createCategory)
  .get(getAllCategories);
router.route("/delete/category/:id").delete(requireAdmin, deleteCategory);
router.route("/add/city").post(requireAdmin, addCity).get(getAllCities);
router.route("/delete/city/:id").delete(requireAdmin, deleteCity);

router.post("/create/job", requireAdmin, upload.single("image"), newJob);
router.route("/get/jobs").get(getAllJobs);

router.route("/delete/job/:id").delete(requireAdmin, deleteJob);
module.exports = router;

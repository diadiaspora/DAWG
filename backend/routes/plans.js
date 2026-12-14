const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });
const plansCtrl = require("../controllers/plans");
const ensureLoggedIn = require("../middleware/ensureLoggedIn");

router.post("/", ensureLoggedIn, plansCtrl.create);

router.get("/", ensureLoggedIn, plansCtrl.index);

router.get("/destination-images", plansCtrl.searchDestinationImages);

router.post(
  "/destination-images/download",
  plansCtrl.trackDestinationImageDownload,
);

router.get("/destination-weather", plansCtrl.getDestinationWeather);

router.get("/:id", ensureLoggedIn, plansCtrl.show);

router.put(
  "/:id",
  ensureLoggedIn,
  upload.fields([
    { name: "receipt", maxCount: 1 },
    { name: "ticket", maxCount: 1 },
  ]),
  plansCtrl.update,
);

router.delete("/:id", ensureLoggedIn, plansCtrl.deletePlan);



module.exports = router;
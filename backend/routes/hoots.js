const express = require("express");
const router = express.Router();
const hootsCtrl = require("../controllers/hoots");
const ensureLoggedIn = require("../middleware/ensureLoggedIn");

router.get("/", hootsCtrl.index);
router.get("/paginated", hootsCtrl.getPaginatedHoots);

router.get("/:id", hootsCtrl.show);

// Allow guests to create anonymous hoots
router.post("/", hootsCtrl.create);
router.post("/:id/comments", hootsCtrl.comment);

router.put("/:id/like", hootsCtrl.likeHoot);
router.put("/:id/unlike", ensureLoggedIn, hootsCtrl.unlikeHoot);

router.put(
  "/:hootId/comments/:commentId/like",
  hootsCtrl.likeComment,
);
router.put(
  "/:hootId/comments/:commentId/unlike",
  ensureLoggedIn,
  hootsCtrl.unlikeComment,
);

router.use(ensureLoggedIn);



router.put("/:id", hootsCtrl.update);
router.delete("/:id", hootsCtrl.deleteHoot);



module.exports = router;

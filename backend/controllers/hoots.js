const Hoot = require("../models/hoot.js");

module.exports = {
  create,
  index,
  show,
  update,
  comment,
  deleteHoot,
  likeHoot,
  unlikeHoot,
  likeComment,
  unlikeComment,
  getPaginatedHoots,
};

async function create(req, res) {
  try {
    const Profile = require("../models/profile");
    let profile;

    if (req.user) {
      // Registered user: use their existing profile
      profile = await Profile.findOne({ author: req.user._id });

      if (!profile) {
        return res.status(404).json({ message: "Profile not found" });
      }
    } else {
      // Guest: find or create the shared Anonymous profile
      profile = await Profile.findOne({ username: "Anonymous", author: null });

      if (!profile) {
        profile = new Profile({
          username: "Anonymous",
        });
      }

      profile.username = "Anonymous";
      profile.avatar = "/dawgmoney.png";
      await profile.save();
    }

    req.body.author = profile._id;

    if (req.file) {
      req.body.imageUrl = await uploadFile(req.file);
    }

    const hoot = await Hoot.create(req.body);
    await hoot.populate("author");

    res.json(hoot);
  } catch (err) {
    console.log(err);
    res.status(400).json({ message: "Create Hoot Failed" });
  }
}

async function index(req, res) {
  try {
    const Profile = require("../models/profile");
    const hoots = await Hoot.find({})
      .populate("author")
      .sort({ createdAt: -1 });

    res.json(hoots);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Failed to fetch hoots" });
  }
}

async function show(req, res) {
  try {
    const hoot = await Hoot.findById(req.params.id).populate([
      "author",
      "comments.author",
    ]);

    res.json(hoot);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Failed to show hoot" });
  }
}

async function update(req, res) {
  try {
    const hoot = await Hoot.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!hoot) {
      return res.status(404).json({ message: "Hoot not found for update" });
    }

    res.json(hoot);
  } catch (err) {
    console.error("Failed to update hoot:", err);
    res.status(500).json({ message: "Failed to update hoot." });
  }
}

async function comment(req, res) {
  try {
    const Profile = require("../models/profile");
    let profile;

    if (req.user) {
      // Registered user
      profile = await Profile.findOne({ author: req.user._id });

      if (!profile) {
        return res.status(404).json({ message: "Profile not found" });
      }
    } else {
      // Anonymous guest
      profile = await Profile.findOne({
        username: "Anonymous",
        author: null,
      });

      if (!profile) {
        profile = new Profile({ username: "Anonymous" });
      }

      profile.username = "Anonymous";
      profile.avatar = "/dawgmoney.png";
      await profile.save();
    }

    const hoot = await Hoot.findById(req.params.id);

    if (!hoot) {
      return res.status(404).json({ message: "Hoot not found" });
    }

    hoot.comments.push({
      text: req.body.text,
      author: profile._id,
      parentId: req.body.parentId || null,
    });

    await hoot.save();
    await hoot.populate("comments.author");

    const savedComment = hoot.comments[hoot.comments.length - 1];

    res.status(201).json(savedComment);
  } catch (err) {
    console.error("Error creating comment:", err);
    res.status(500).json({ message: err.message });
  }
}

async function deleteHoot(req, res) {
  try {
    const hoot = await Hoot.findByIdAndDelete(req.params.id);
    if (!hoot) {
      return res.status(404).json({ message: "Hoot not found for deletion" });
    }
    res.json(hoot);
  } catch (err) {
    console.error("Error in hoot delete:", err);
    res
      .status(500)
      .json({ message: "Failed to delete hoot", error: err.message });
  }
}

async function likeHoot(req, res) {
  try {
    const hoot = await Hoot.findById(req.params.id);
    if (!hoot) {
      return res.status(404).json({ message: "Hoot not found" });
    }

    if (req.user) {
      // Registered user
      const profileId = req.user._id;

      if (!hoot.likes.includes(profileId)) {
        hoot.likes.push(profileId);
      }
    } else {
      // Anonymous visitor
      const guestId = req.headers["x-guest-id"];

      if (!guestId) {
        return res.status(400).json({ message: "Guest ID required" });
      }

      if (!hoot.guestLikes.includes(guestId)) {
        hoot.guestLikes.push(guestId);
      }
    }

    await hoot.save();
    await hoot.populate("author");

    res.status(200).json(hoot);
  } catch (err) {
    console.error("Error liking hoot:", err);
    res.status(500).json({ message: "Failed to like hoot" });
  }
}

async function unlikeHoot(req, res) {
  try {
    const profileId = req.user._id;

    const hoot = await Hoot.findById(req.params.id);
    if (!hoot) return res.status(404).json({ message: "Hoot not found" });

    hoot.likes = hoot.likes.filter(
      (id) => id.toString() !== profileId.toString(),
    );
    await hoot.save();

    await hoot.populate("author"); // 🔥 Add this

    res.status(200).json(hoot); // 🔥 Return full hoot
  } catch (err) {
    console.error("Error unliking hoot:", err);
    res.status(500).json({ message: "Failed to unlike hoot" });
  }
}

async function likeComment(req, res) {
  try {
    const hoot = await Hoot.findById(req.params.hootId);
    if (!hoot) {
      return res.status(404).json({ message: "Hoot not found" });
    }

    const comment = hoot.comments.id(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    if (req.user) {
      // Registered user
      const userId = req.user._id;

      if (!comment.likes.includes(userId)) {
        comment.likes.push(userId);
      }
    } else {
      // Anonymous visitor
      const guestId = req.headers["x-guest-id"];

      if (!guestId) {
        return res.status(400).json({ message: "Guest ID required" });
      }

      if (!comment.guestLikes.includes(guestId)) {
        comment.guestLikes.push(guestId);
      }
    }

    await hoot.save();

    res.status(200).json({
      likes: comment.likes,
      guestLikes: comment.guestLikes,
    });
  } catch (err) {
    console.error("Error liking comment:", err);
    res.status(500).json({ message: "Failed to like comment" });
  }
}

async function unlikeComment(req, res) {
  try {
    const hoot = await Hoot.findById(req.params.hootId);
    if (!hoot) return res.status(404).json({ message: "Hoot not found" });

    const comment = hoot.comments.id(req.params.commentId);
    if (!comment) return res.status(404).json({ message: "Comment not found" });

    const userId = req.user._id;

    comment.likes = comment.likes.filter(
      (id) => id.toString() !== userId.toString(),
    );

    await hoot.save();

    res.status(200).json({ likes: comment.likes });
  } catch (err) {
    console.error("Error unliking comment:", err);
    res.status(500).json({ message: "Failed to unlike comment" });
  }
}

async function getPaginatedHoots(req, res) {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  const category = req.query.category || "";
  const search = req.query.search || "";
  const sort = req.query.sort || "newest";

  try {
    const filter = {};

    if (category) {
      filter.category = category;
    }

    if (search.trim()) {
      const searchRegex = new RegExp(
        search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i",
      );

      const Profile = require("../models/profile");

      const matchingProfiles = await Profile.find({
        username: searchRegex,
      }).select("_id");

      filter.$or = [
        { title: searchRegex },
        { text: searchRegex },
        { author: { $in: matchingProfiles.map((p) => p._id) } },
      ];
    }

    let sortOption = { createdAt: -1 };

    if (sort === "oldest") {
      sortOption = { createdAt: 1 };
    } else if (sort === "liked") {
      sortOption = { likeCount: -1, createdAt: -1 };
    } else if (sort === "commented") {
      sortOption = { commentCount: -1, createdAt: -1 };
    }

    const hoots = await Hoot.aggregate([
      { $match: filter },
      {
        $addFields: {
          likeCount: {
            $add: [
              { $size: { $ifNull: ["$likes", []] } },
              { $size: { $ifNull: ["$guestLikes", []] } },
            ],
          },
          commentCount: {
            $size: { $ifNull: ["$comments", []] },
          },
        },
      },
      { $sort: sortOption },
      { $skip: (page - 1) * limit },
      { $limit: limit },
    ]);

    await Hoot.populate(hoots, {
      path: "author",
      select: "username avatar",
    });

    const total = await Hoot.countDocuments(filter);
    const hasMore = page * limit < total;

    res.json({ data: hoots, hasMore });
  } catch (err) {
    console.error("Failed to fetch paginated hoots:", err);
    res.status(500).json({ error: "Failed to fetch hoots" });
  }
}
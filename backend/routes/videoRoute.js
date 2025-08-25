const express = require("express");
const Video = require("../models/videoModel.js");
const router = express.Router();

//create
router.post("/", async (req, res) => {
  const { title, url, by, img } = req.body;
  try {
    const videoAdded = await Video.create({
      title: title,
      url: url,
      by: by,
      img: img,
    });
    // If successful, return the added video in the response
    res.status(201).json(videoAdded);
  } catch (error) {
    // Check if the error is a duplicate key error
    if (error.code === 11000) {
      // This happens when the `title` and `by` combination is already taken
      return res.status(400).json({
        error:
          "A video with the same title and instructor already exists. Please use a different combination of title and instructor.",
      });
    }

    console.error(error);
    res.status(400).json({ error: error.message });
  }
});

// get all video links
router.get("/", async (req, res) => {
  try {
    const showAll = await Video.find();
    res.status(200).json(showAll);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
// get single video
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const singleVideo = await Video.findById({ _id: id });
    res.status(200).json(singleVideo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// delete
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const singleVideo = await Video.findByIdAndDelete({ _id: id });
    res.status(200).json(singleVideo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

//put / update
router.patch("/:id", async (req, res) => {
  const { id } = req.params;
  // const { title, url, by, img } = req.body;  
  try {
    const updateVideo = await Video.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.status(200).json(updateVideo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

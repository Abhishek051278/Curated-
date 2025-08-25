const mongoose = require("mongoose");

const VideoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    url: {
      type: String,
      required: true,
      unique: true, // Ensures that `url` is unique across all documents
    },
    img: {
      type: String,
      set: (v) =>
        v === ""
          ? "https://t4.ftcdn.net/jpg/03/37/00/77/240_F_337007700_pxx7o6uwvWoANcoLwkZoADiHTeSQGUev.jpg"
          : v,
    },
    by: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

// Compound unique index on title and by fields to ensure unique combination
VideoSchema.index({ title: 1, by: 1 }, { unique: true });

const Video = mongoose.model("Video", VideoSchema);
module.exports = Video;

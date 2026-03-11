const mongoose = require("mongoose");

const cabSchema = new mongoose.Schema(
  {
    cabType: { type: String, required: true }, // e.g. "economy", "premium", "suv"
    driver: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    currentLocation: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: { type: [Number], required: true }, // [longitude, latitude]
    },
    isAvailable: { type: Boolean, default: true },
    farePerKm: { type: Number, required: true },
  },
  { timestamps: true }
);

cabSchema.index({ currentLocation: "2dsphere" });

module.exports = mongoose.model("Cab", cabSchema);

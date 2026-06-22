import mongoose from 'mongoose';

const TripSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  destination: { type: String, required: true },
  durationDays: { type: Number, required: true },
  budgetType: { type: String, required: true },
  interests: [{ type: String }],
  itinerary: [{
    day: { type: Number, required: true },
    activities: [{ type: String }]
  }],
  budgetEstimation: {
    flights: Number,
    accommodation: Number,
    food: Number,
    activities: Number,
    total: Number
  },
  packingList: [{ type: String }]
}, { timestamps: true });

const Trip = mongoose.model('Trip', TripSchema);
export default Trip; // Clean Default Export
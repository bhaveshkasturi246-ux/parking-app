import mongoose from 'mongoose';

const slotSchema = new mongoose.Schema({
  slotName: { type: String, required: true },
  zone: { type: String, required: true }, // e.g., 'Bandra', 'Andheri', 'Nariman Point'
  isBooked: { type: Boolean, default: false },
  pricePerHour: { type: Number, required: true },
  lat: { type: Number, required: true },
  lng: { type: Number, required: true }
}, { timestamps: true });

export default mongoose.model('Slot', slotSchema);
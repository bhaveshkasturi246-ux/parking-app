import Slot from '../models/Slot.js';

// Get all slots
export const getSlots = async (req, res) => {
  try {
    const slots = await Slot.find({});
    res.json(slots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Seed initial slots data
export const seedSlots = async (req, res) => {
  try {
    await Slot.deleteMany({});
    const sampleSlots = [
      { slotName: 'Slot A1', zone: 'Bandra', isBooked: false, pricePerHour: 50, lat: 19.0596, lng: 72.8295 },
      { slotName: 'Slot A2', zone: 'Bandra', isBooked: true, pricePerHour: 50, lat: 19.0600, lng: 72.8300 },
      { slotName: 'Slot B1', zone: 'Andheri', isBooked: false, pricePerHour: 40, lat: 19.1197, lng: 72.8464 },
      { slotName: 'Slot C1', zone: 'Nariman Point', isBooked: false, pricePerHour: 60, lat: 18.9256, lng: 72.8242 },
    ];
    const createdSlots = await Slot.insertMany(sampleSlots);
    res.status(201).json(createdSlots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Book a slot
export const bookSlot = async (req, res) => {
  try {
    const slot = await Slot.findById(req.params.id);
    if (!slot) return res.status(404).json({ message: 'Slot not found' });
    if (slot.isBooked) return res.status(400).json({ message: 'Slot is already booked' });

    slot.isBooked = true;
    await slot.save();
    res.json({ message: 'Slot booked successfully', slot });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
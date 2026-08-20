import React, { useState } from 'react';

const Dashboard = ({ user, onLogout }) => {
  // Driving GPS Coordinates (Default: Mumbai area)
  const [userPos, setUserPos] = useState({ lat: 19.0760, lng: 72.8777, label: 'Your Car (Driving)' });
  const [isLocating, setIsLocating] = useState(false);

  // Parking spots with relative map coordinates
  const [slots, setSlots] = useState([
    { _id: '1', slotName: 'Bandra West Spot #1', zone: 'Bandra West', pricePerHour: 50, x: 25, y: 35, isBooked: false },
    { _id: '2', slotName: 'Andheri Hub Spot #2', zone: 'Andheri East', pricePerHour: 40, x: 70, y: 20, isBooked: false },
    { _id: '3', slotName: 'Nariman Point Lot #3', zone: 'Nariman Point', pricePerHour: 60, x: 30, y: 80, isBooked: true },
    { _id: '4', slotName: 'Lower Parel Spot #4', zone: 'Lower Parel', pricePerHour: 55, x: 60, y: 65, isBooked: false },
  ]);

  // Infinite Location & Search State
  const [customZone, setCustomZone] = useState('');
  const [customSlotName, setCustomSlotName] = useState('');
  const [customRate, setCustomRate] = useState(50);
  const [searchTerm, setSearchTerm] = useState('');

  // Booking Modal State
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [vehicleType, setVehicleType] = useState('Car');
  const [vehicleNo, setVehicleNo] = useState('');

  // Add Any Custom Infinite Location
  const handleAddCustomLocation = (e) => {
    e.preventDefault();
    if (!customZone.trim() || !customSlotName.trim()) {
      return alert('Please enter both location/zone name and spot identifier.');
    }

    // Generate random positions (between 15% and 85%) to render new spots on the radar map
    const randomX = Math.floor(Math.random() * 70) + 15;
    const randomY = Math.floor(Math.random() * 70) + 15;

    const newSlot = {
      _id: Date.now().toString(),
      slotName: customSlotName,
      zone: customZone,
      pricePerHour: Number(customRate) || 50,
      x: randomX,
      y: randomY,
      isBooked: false,
    };

    setSlots((prev) => [newSlot, ...prev]);
    setCustomSlotName('');
    setCustomZone('');
  };

  // Get Live Driving GPS
  const handleGetLocation = () => {
    if (!navigator.geolocation) return alert('Geolocation not supported by browser.');
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserPos({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          label: 'Live Vehicle GPS Active',
        });
        setIsLocating(false);
      },
      () => {
        alert('Could not detect GPS location.');
        setIsLocating(false);
      }
    );
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!vehicleNo.trim()) return alert('Please enter vehicle number.');

    setSlots((prev) =>
      prev.map((s) =>
        s._id === selectedSlot._id
          ? { ...s, isBooked: true, vehicleNo: vehicleNo.toUpperCase(), vehicleType }
          : s
      )
    );
    setSelectedSlot(null);
  };

  const handleRelease = (id) => {
    setSlots((prev) =>
      prev.map((slot) =>
        slot._id === id ? { ...slot, isBooked: false, vehicleNo: null } : slot
      )
    );
  };

  // Filter slots dynamically based on the search query across any custom location
  const filteredSlots = slots.filter((slot) =>
    slot.zone.toLowerCase().includes(searchTerm.toLowerCase()) ||
    slot.slotName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-md">
        <div>
          <h2 className="text-2xl font-bold text-cyan-400">Welcome, {user.name}</h2>
          <p className="text-xs text-slate-400 mt-1">Live Driving Radar & Infinite Location Mobility</p>
        </div>
        <button
          onClick={onLogout}
          className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg border border-red-500/30 text-sm font-medium transition"
        >
          Logout
        </button>
      </div>

      {/* Dynamic Infinite Location Creator */}
      <div className="bg-slate-900 p-5 rounded-xl border border-cyan-500/30 shadow-lg space-y-3">
        <h3 className="text-md font-bold text-cyan-400 flex items-center gap-2">
          📍 Add Any Custom / Infinite Location
        </h3>
        <form onSubmit={handleAddCustomLocation} className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            type="text"
            placeholder="Any Location / City / Zone..."
            value={customZone}
            onChange={(e) => setCustomZone(e.target.value)}
            className="p-2.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
            required
          />
          <input
            type="text"
            placeholder="Spot Name (e.g. Spot #101)..."
            value={customSlotName}
            onChange={(e) => setCustomSlotName(e.target.value)}
            className="p-2.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
            required
          />
          <input
            type="number"
            placeholder="Rate (₹/hr)"
            value={customRate}
            onChange={(e) => setCustomRate(e.target.value)}
            className="p-2.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
            required
          />
          <button
            type="submit"
            className="py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-xs transition shadow"
          >
            + Add Spot to Location
          </button>
        </form>
      </div>

      {/* Live Driving Map Visualizer */}
      <div className="bg-slate-900 p-6 rounded-xl border border-cyan-500/30 shadow-xl space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
              🚗 Driving Navigation & Nearest Parking Radar
            </h3>
            <p className="text-xs text-slate-400">GPS: {userPos.lat.toFixed(4)}, {userPos.lng.toFixed(4)}</p>
          </div>
          <button
            onClick={handleGetLocation}
            disabled={isLocating}
            className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-xs transition shadow"
          >
            {isLocating ? 'Scanning GPS...' : '🎯 Locate My Vehicle'}
          </button>
        </div>

        {/* Visual Map Canvas */}
        <div className="relative w-full h-80 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden p-4">
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>

          {/* User Vehicle Center Indicator */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
            <div className="w-5 h-5 bg-cyan-500 rounded-full animate-ping opacity-75 absolute"></div>
            <div className="w-5 h-5 bg-cyan-400 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-[9px] font-bold text-slate-950 z-10">
              🚘
            </div>
            <span className="text-[10px] bg-slate-900/90 text-cyan-400 px-2 py-0.5 rounded border border-cyan-500/30 mt-1 font-semibold">
              {userPos.label}
            </span>
          </div>

          {/* Dynamic Parking Markers */}
          {filteredSlots.map((slot) => (
            <div
              key={slot._id}
              onClick={() => !slot.isBooked && setSelectedSlot(slot)}
              style={{ top: `${slot.y}%`, left: `${slot.x}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition transform hover:scale-110 z-20"
            >
              <div
                className={`px-3 py-1.5 rounded-lg border text-center shadow-lg backdrop-blur-md ${
                  slot.isBooked
                    ? 'bg-rose-500/20 border-rose-500 text-rose-400'
                    : 'bg-emerald-500/20 border-emerald-500 text-emerald-400 hover:bg-emerald-500/30'
                }`}
              >
                <p className="text-[11px] font-bold">{slot.slotName}</p>
                <p className="text-[9px] opacity-90">{slot.isBooked ? 'OCCUPIED' : `₹${slot.pricePerHour}/hr - BOOK`}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Infinite Location Search Bar */}
      <div className="flex justify-between items-center">
        <h3 className="text-md font-bold text-slate-200">Available Parking Locations</h3>
        <input
          type="text"
          placeholder="Search any custom location/city..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-80 p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
        />
      </div>

      {/* Grid View */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredSlots.map((slot) => (
          <div
            key={slot._id}
            className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-3"
          >
            <div className="flex justify-between items-center">
              <span className="font-bold text-lg text-slate-100">{slot.slotName}</span>
              <span
                className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${
                  slot.isBooked
                    ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                    : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                }`}
              >
                {slot.isBooked ? 'Occupied' : 'Available'}
              </span>
            </div>

            <div className="space-y-1 text-xs text-slate-400">
              <p>Location: <span className="text-cyan-400 font-medium">{slot.zone}</span></p>
              <p>Rate: <span className="text-slate-200 font-semibold">₹{slot.pricePerHour}/hr</span></p>
              {slot.isBooked && (
                <div className="mt-2 p-2 bg-slate-950 rounded border border-slate-800 text-slate-300">
                  <p className="text-[11px]">Type: <span className="text-cyan-400 font-medium">{slot.vehicleType}</span></p>
                  <p className="text-[11px]">Plate: <span className="text-amber-400 font-mono font-medium">{slot.vehicleNo}</span></p>
                </div>
              )}
            </div>

            {slot.isBooked ? (
              <button
                onClick={() => handleRelease(slot._id)}
                className="w-full py-2 bg-slate-800 text-slate-300 font-medium rounded-lg text-xs"
              >
                Release Reservation
              </button>
            ) : (
              <button
                onClick={() => setSelectedSlot(slot)}
                className="w-full py-2 bg-cyan-500 text-slate-950 font-semibold rounded-lg text-xs"
              >
                Reserve Spot
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedSlot && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex justify-center items-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl w-full max-w-md space-y-4">
            <h3 className="text-lg font-bold text-cyan-400">Reserve {selectedSlot.slotName}</h3>
            <form onSubmit={handleConfirmBooking} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Vehicle Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {['Car', 'Bike'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setVehicleType(type)}
                      className={`py-2 rounded-lg text-xs font-semibold border ${
                        vehicleType === type
                          ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500'
                          : 'bg-slate-950 text-slate-400 border-slate-800'
                      }`}
                    >
                      {type === 'Car' ? '🚗 Car' : '🏍️ Bike'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Vehicle Registration</label>
                <input
                  type="text"
                  placeholder="e.g. MH02AB1234"
                  value={vehicleNo}
                  onChange={(e) => setVehicleNo(e.target.value)}
                  className="w-full p-3 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 uppercase focus:outline-none focus:border-cyan-500"
                  required
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedSlot(null)}
                  className="w-1/2 py-2.5 bg-slate-800 text-slate-300 font-medium rounded-lg text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-cyan-500 text-slate-950 font-bold rounded-lg text-xs shadow"
                >
                  Confirm & Reserve
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
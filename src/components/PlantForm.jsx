import React, { useState } from 'react'

export default function PlantForm({ onAddPlant }) {
  // State for the plant name and care schedule
  const [plantName, setPlantName] = useState('')
  const [watering, setWatering] = useState('')
  const [sunlight, setSunlight] = useState('')
  const [feeding, setFeeding] = useState('')

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()

    // Create a new plant object with separate care schedules
    const newPlant = {
      name: plantName,
      watering: watering,
      sunlight: sunlight,
      feeding: feeding
    }

    // Pass the new plant to parent
    onAddPlant(newPlant)

    // Reset input fields after adding
    setPlantName('')
    setWatering('')
    setSunlight('')
    setFeeding('')
  }

  return (
    <div className="container mx-auto px-4 w-full">
      <section className="bg-white p-6 rounded-2xl shadow-lg border-2 border-green-200 w-full max-w-md mx-auto">
        <h1 className="text-2xl font-semibold text-green-700 mb-6">
          Add a New Plant
        </h1>

        {/* Form to add plant details */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Plant Name */}
          <div>
            <label className="block mb-1">Plant Name</label>
            <input
              value={plantName}
              onChange={(e) => setPlantName(e.target.value)}
              type="text"
              placeholder="Enter Plant Name..."
              required
              className="w-full px-4 py-2 border border-green-300 rounded"
            />
          </div>

          {/* Watering Schedule */}
          <div>
            <label className="block mb-1">Watering Schedule</label>
            <input
              value={watering}
              onChange={(e) => setWatering(e.target.value)}
              type="text"
              placeholder="e.g., Every 3 days"
              required
              className="w-full px-4 py-2 border border-green-300 rounded"
            />
          </div>

          {/* Sunlight Needs */}
          <div>
            <label className="block mb-1">Sunlight Needs</label>
            <input
              value={sunlight}
              onChange={(e) => setSunlight(e.target.value)}
              type="text"
              placeholder="e.g., 6 hours daily"
              required
              className="w-full px-4 py-2 border border-green-300 rounded"
            />
          </div>

          {/* Feeding Schedule */}
          <div>
            <label className="block mb-1">Feeding Schedule</label>
            <input
              value={feeding}
              onChange={(e) => setFeeding(e.target.value)}
              type="text"
              placeholder="e.g., Once a month"
              required
              className="w-full px-4 py-2 border border-green-300 rounded"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Add Plant
          </button>
        </form>
      </section>
    </div>
  )
}

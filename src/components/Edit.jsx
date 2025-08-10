import React, { useState, useEffect } from 'react'

export default function Edit({ plant, onClose, onUpdate }) {
  // State for editable fields
  const [name, setName] = useState('')
  const [watering, setWatering] = useState('')
  const [sunlight, setSunlight] = useState('')
  const [feeding, setFeeding] = useState('')

  // Fill form when editing starts
  useEffect(() => {
    if (plant) {
      setName(plant.name || '')
      setWatering(plant.watering || '')
      setSunlight(plant.sunlight || '')
      setFeeding(plant.feeding || '')
    }
  }, [plant])

  // Handle save
  const handleSubmit = (e) => {
    e.preventDefault()

    // Send updated plant back to parent
    onUpdate({
      id: plant.id,
      name,
      watering,
      sunlight,
      feeding
    })
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-md bg-black/50 z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-red-500 text-2xl"
        >
          ✖
        </button>

        <h2 className="text-xl font-bold mb-4 text-green-700">Edit Plant</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Plant Name */}
          <div>
            <label className="block text-sm font-medium">Plant Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-green-300 rounded px-3 py-2"
              type="text"
              required
            />
          </div>

          {/* Watering */}
          <div>
            <label className="block text-sm font-medium">Watering</label>
            <input
              value={watering}
              onChange={(e) => setWatering(e.target.value)}
              className="w-full border border-green-300 rounded px-3 py-2"
              type="text"
              required
            />
          </div>

          {/* Sunlight */}
          <div>
            <label className="block text-sm font-medium">Sunlight</label>
            <input
              value={sunlight}
              onChange={(e) => setSunlight(e.target.value)}
              className="w-full border border-green-300 rounded px-3 py-2"
              type="text"
              required
            />
          </div>

          {/* Feeding */}
          <div>
            <label className="block text-sm font-medium">Feeding</label>
            <input
              value={feeding}
              onChange={(e) => setFeeding(e.target.value)}
              className="w-full border border-green-300 rounded px-3 py-2"
              type="text"
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

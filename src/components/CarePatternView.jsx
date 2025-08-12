import React, { useState } from 'react'

export default function CarePatternView({ plants }) {
  // State to hold the currently selected plant ID
  const [selectedPlantId, setSelectedPlantId] = useState('')

  // Find the selected plant object based on selectedPlantId
  const selectedPlant = plants.find(p => p.id.toString() === selectedPlantId)

  return (
    <div className="w-max mx-auto mt-8 bg-white p-6 rounded-xl shadow-2xl">
      <h2 className="text-xl font-bold text-green-700 mb-4">Plant Care Patterns</h2>

      {/* Dropdown to select a plant */}
      <select
        value={selectedPlantId}
        onChange={(e) => setSelectedPlantId(e.target.value)}
        className="w-full border border-green-300 rounded px-3 py-2 mb-4"
      >
        <option value="">Select a plant...</option>
        {plants.map((plant) => (
          <option key={plant.id} value={plant.id}>
            {plant.name}
          </option>
        ))}
      </select>

      {/* Show care pattern details if a plant is selected */}
      {selectedPlant ? (
        <div className="text-green-700">
          <p><strong>Watering Schedule:</strong> {selectedPlant.watering}</p>
          <p><strong>Sunlight Needs:</strong> {selectedPlant.sunlight}</p>
          <p><strong>Feeding Schedule:</strong> {selectedPlant.feeding}</p>
        </div>
      ) : (
        <p className="text-green-600">Please select a plant to see its care pattern.</p>
      )}
    </div>
  )
}

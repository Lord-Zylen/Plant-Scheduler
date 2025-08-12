import React from 'react'

// This component displays all plants with their care schedule
export default function PlantList({ plants, onDelete, onEdit }) {
  return (
    <div className="mt-8 w-full max-w-md">
      <section className="bg-white p-6 rounded-2xl shadow-lg border-2 border-green-200 w-full max-w-md mx-auto">
      <h1 className="text-2xl font-semibold text-green-700 mb-6">Plant Lists</h1>
      {/* If there are no plants, show a message */}
      {plants.length === 0 ? (
        <p className="text-center text-green-700">No plants added yet.</p>
      ) : (
        <ul className="space-y-4">
          {plants.map((plant) => (
            <li
              key={plant.id}
              className="bg-white p-4 rounded-lg shadow"
            >
              {/* Plant name */}
              <h3 className="font-bold text-green-800">{plant.name}</h3>
              
              {/* Care schedule */}
              <p className="text-sm text-green-600">
                💧 Watering: {plant.watering}
              </p>
              <p className="text-sm text-green-600">
                ☀ Sunlight: {plant.sunlight}
              </p>
              <p className="text-sm text-green-600">
                🌱 Feeding: {plant.feeding}
              </p>

              {/* Buttons */}
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => onEdit(plant)}
                  className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(plant.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      </section>
    </div>
  )
}

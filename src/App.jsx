import React, { useState } from 'react'
import PlantForm from './components/PlantForm'
import PlantList from './components/PlantList'
import Edit from './components/Edit'

export default function App() {
  // State to store all plants
  const [plants, setPlants] = useState([])

  // State to store which plant is being edited
  const [editingPlant, setEditingPlant] = useState(null)

  // Add a new plant
  const handleAddPlant = (newPlant) => {
    // Give the plant an ID so we can edit/delete it later
    const plantWithId = { ...newPlant, id: Date.now() }
    setPlants([...plants, plantWithId])
  }

  // Delete a plant by its ID
  const handleDeletePlant = (id) => {
    setPlants(plants.filter((p) => p.id !== id))
  }

  // Start editing a plant
  const handleEditPlant = (plant) => {
    setEditingPlant(plant)
  }

  // Save updated plant info
  const handleUpdatePlant = (updatedPlant) => {
    setPlants(
      plants.map((p) =>
        p.id === updatedPlant.id ? updatedPlant : p
      )
    )
    setEditingPlant(null) // Close the edit form
  }

  // Cancel editing
  const handleCloseEdit = () => {
    setEditingPlant(null)
  }

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <h1 className="text-3xl font-bold text-center text-green-700 mb-8">
        🌿 Plant Care Scheduler
      </h1>
      <p className="mt-3 text-lg text-center text-green-600">
          Keep track of your plant's daily needs.
        </p>

      {/* Form to add new plant */}
      <PlantForm onAddPlant={handleAddPlant} />

      {/* List of plants */}
      <PlantList
        plants={plants}
        onDelete={handleDeletePlant}
        onEdit={handleEditPlant}
      />

      {/* Edit form modal */}
      {editingPlant && (
        <Edit
          plant={editingPlant}
          onClose={handleCloseEdit}
          onUpdate={handleUpdatePlant}
        />
      )}
    </div>
  )
}

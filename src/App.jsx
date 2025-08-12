import React, { useState } from 'react'
import PlantForm from './components/PlantForm'
import PlantList from './components/PlantList'
import Edit from './components/Edit'
import CalendarView from './components/CalendarView'
import CarePatternView from './components/CarePatternView'
import TasksBarChart from './components/TasksBarChart'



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

  const dummyTaskCounts = [
  { plantName: 'Fern', watering: 5, feeding: 2, sunlight: 3 },
  { plantName: 'Aloe Vera', watering: 3, feeding: 1, sunlight: 4 },
  { plantName: 'Cactus', watering: 1, feeding: 0, sunlight: 6 },
]




  return (
    <div className="min-h-screen bg-green-50 p-6 ">
      <h1 className="text-3xl font-bold text-center text-green-700 mb-8">
        🌿 Plant Care Scheduler
      </h1>
      <p className="mt-3 text-lg text-center text-green-600">
          Keep track of your plant's daily needs.
        </p>

      
      <div className="flex flex-col md:flex-row max-w-4xl mx-auto gap-6">
        {/* Form to add new plant */}
        <PlantForm onAddPlant={handleAddPlant} />

        {/* List of plants */}
        <PlantList
          plants={plants}
          onDelete={handleDeletePlant}
          onEdit={handleEditPlant}
        />
      </div>
      <div className="flex flex-col md:flex-row max-w-4xl mx-auto gap-6">
        {/* Calendar View  */}
        <CalendarView plants={plants} />

        {/* Care Pattern View Modal */}
        <CarePatternView plants={plants} />

      </div>
        {/* Bar Chart forvTasks */}
        <TasksBarChart taskCounts={dummyTaskCounts} />


      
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

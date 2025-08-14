import React, { createContext, useState, useContext } from 'react';
import { v4 as uuidv4 } from 'uuid';

// 1. Create the Context
const PlantContext = createContext();

// 2. Create a Provider component to wrap your app
export const PlantProvider = ({ children }) => {
  const [plants, setPlants] = useState([
    // You can start with some dummy data for testing
    {
      id: uuidv4(),
      name: 'Monstera Deliciosa',
      wateringSchedule: 'weekly',
      sunlightRequirement: 'partial-sun',
      feedingSchedule: 'monthly',
      createdAt: new Date(),
    },
    {
      id: uuidv4(),
      name: 'Snake Plant',
      wateringSchedule: 'bi-weekly',
      sunlightRequirement: 'shade',
      feedingSchedule: 'quarterly',
      createdAt: new Date(),
    },
  ]);

  const addPlant = (newPlant) => {
    setPlants((prevPlants) => [...prevPlants, { ...newPlant, id: uuidv4(), createdAt: new Date() }]);
  };

  const updatePlant = (updatedPlant) => {
    setPlants((prevPlants) =>
      prevPlants.map((plant) => (plant.id === updatedPlant.id ? updatedPlant : plant))
    );
  };

  const deletePlant = (plantId) => {
    setPlants((prevPlants) => prevPlants.filter((plant) => plant.id !== plantId));
  };

  return (
    <PlantContext.Provider value={{ plants, addPlant, updatePlant, deletePlant }}>
      {children}
    </PlantContext.Provider>
  );
};

// 3. Export a custom hook to use the context
export const usePlants = () => {
  return useContext(PlantContext);
};
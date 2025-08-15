import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePlants } from './PlantContext';
import { Leaf, Plus, Edit, Trash, Droplets, Sun, Check, X } from 'lucide-react';

const PlantList = () => {
  const { plants, updatePlant, deletePlant } = usePlants();
  const [editingPlantId, setEditingPlantId] = useState(null);
  const [editedPlantData, setEditedPlantData] = useState({});

  const handleEditClick = (plant) => {
    setEditingPlantId(plant.id);
    setEditedPlantData(plant);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditedPlantData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSaveClick = () => {
    updatePlant(editedPlantData);
    setEditingPlantId(null);
  };

  const handleCancelClick = () => {
    setEditingPlantId(null);
    setEditedPlantData({});
  };

  return (
    <div className="space-y-6 bg-green-200 rounded-lg p-2 shadow-2xl">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Leaf className="h-8 w-8 text-plant-green" />
          My Plants
        </h1>
        <Link to="/plant-form">
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 px-4 py-2 bg-green-300 hover:bg-green-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Plant
          </button>
        </Link>
      </div>
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
        <div className="flex flex-col space-y-1.5 p-6">
          <h3 className="text-2xl font-semibold leading-none tracking-tight">Your Garden</h3>
          <p className="text-sm text-muted-foreground">
            A list of all the plants you are currently tracking.
          </p>
        </div>
        <div className="p-6">
          {plants.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              You haven't added any plants yet.
            </p>
          ) : (
            <div className="space-y-4">
              {plants.map((plant) => (
                <div key={plant.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  {editingPlantId === plant.id ? (
                    <div className="flex items-center justify-between w-full gap-4 ">
                      <input
                        type="text"
                        name="name"
                        value={editedPlantData.name}
                        onChange={handleEditChange}
                        className="flex-grow flex h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                      />
                      <div className="flex gap-2">
                        <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 w-9 p-0 bg-transparent text-foreground hover:bg-accent" onClick={handleSaveClick}>
                          <Check className="h-4 w-4 text-green-500" />
                        </button>
                        <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 w-9 p-0 bg-transparent text-foreground hover:bg-accent" onClick={handleCancelClick}>
                          <X className="h-4 w-4 text-red-500" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-3">
                        <div className="bg-plant-green/10 p-2 rounded-full">
                          <Leaf className="h-5 w-5 text-plant-green" />
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground">{plant.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            Added {new Date(plant.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2 items-center">
                        <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-secondary text-secondary-foreground hover:bg-secondary/80">
                          <Droplets className="h-3 w-3 mr-1" />
                          {plant.wateringSchedule}
                        </span>
                        <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-secondary text-secondary-foreground hover:bg-secondary/80">
                          <Sun className="h-3 w-3 mr-1" />
                          {plant.sunlightRequirement}
                        </span>
                        <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 w-9 p-0 bg-transparent text-foreground hover:bg-accent " onClick={() => handleEditClick(plant)}>
                          <Edit className="h-4 w-4  hover:shadow-2xl hover:w-6 hover:h-6" />
                        </button>
                        <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 w-9 p-0 bg-transparent text-foreground hover:bg-accent" onClick={() => deletePlant(plant.id)}>
                          <Trash className="h-4 w-4 text-red-500 hover:shadow-2xl hover:w-6 hover:h-6" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlantList;
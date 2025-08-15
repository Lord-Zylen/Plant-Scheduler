import React from 'react';
import { Link } from 'react-router-dom';
import { usePlants } from './PlantContext';
import { Leaf, Plus, Calendar, BarChart3, Droplets, Sun } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const Dashboard = () => {
  const { plants } = usePlants();

  const totalPlants = plants.length;
  const todaysTasks = 0;
  const completedTasks = 0;
  const recentPlants = plants.slice(-3).reverse();

  return (
    <div className="space-y-6 bg-green-200 rounded-lg p-2 shadow-2xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Leaf className="h-8 w-8 text-plant-green" />
            Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's a quick overview of your garden.
          </p>
        </div>
        <Link to="/plant-form">
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 px-4 py-2 shadow-2xl bg-green-300 hover:bg-green-700">
            <Plus className="h-4 w-4 mr-2" />
            Add New Plant
          </button>
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
        <div className="rounded-lg border bg-card text-card-foreground  hover:shadow-2xl transition-shadow shadow-2xl">
          <div className="flex flex-row items-center justify-between p-6 pb-2">
            <h3 className="whitespace-nowrap tracking-tight text-sm font-medium">Total Plants</h3>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="p-6 pt-0">
            <div className="text-2xl font-bold">{totalPlants}</div>
            <p className="text-xs text-muted-foreground">Your growing collection</p>
          </div>
        </div>
        <div className="rounded-lg border bg-card text-card-foreground shadow-2xl hover:shadow-2xl transition-shadow">
          <div className="flex flex-row items-center justify-between p-6 pb-2">
            <h3 className="whitespace-nowrap tracking-tight text-sm font-medium">Today's Tasks</h3>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="p-6 pt-0">
            <div className="text-2xl font-bold">{todaysTasks}</div>
            <p className="text-xs text-muted-foreground">Water, feed, and check on your plants</p>
          </div>
        </div>
        <div className="rounded-lg border bg-card text-card-foreground shadow-2xl hover:shadow-2xl transition-shadow">
          <div className="flex flex-row items-center justify-between p-6 pb-2">
            <h3 className="whitespace-nowrap tracking-tight text-sm font-medium">Completed Tasks</h3>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="p-6 pt-0">
            <div className="text-2xl font-bold">{completedTasks}</div>
            <p className="text-xs text-muted-foreground">Feeling accomplished!</p>
          </div>
        </div>
      </div>
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
        <div className="flex flex-col space-y-1.5 p-6">
          <h3 className="text-2xl font-semibold leading-none tracking-tight">Recently Added Plants</h3>
          <p className="text-sm text-muted-foreground">
            The last 3 plants you've added to your garden.
          </p>
        </div>
        <div className="p-6">
          {recentPlants.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              No plants added yet. Add your first plant!
            </p>
          ) : (
            <div className="space-y-4">
              {recentPlants.map((plant) => (
                <div key={uuidv4()} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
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
                  <div className="flex gap-2">
                    <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-secondary text-secondary-foreground hover:bg-secondary/80">
                      <Droplets className="h-3 w-3 mr-1" />
                      {plant.wateringSchedule}
                    </span>
                    <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-secondary text-secondary-foreground hover:bg-secondary/80">
                      <Sun className="h-3 w-3 mr-1" />
                      {plant.sunlightRequirement}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
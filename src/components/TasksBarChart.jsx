import React from 'react';
import { usePlants } from './PlantContext';
import {
  BarChart3,
  Droplets,
  Utensils,
  Sun,
  Leaf
} from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const TasksBarChart = () => {
  const { plants } = usePlants();
  const taskData = plants.map((plant) => ({
    plantName: plant.name,
    watering:
      plant.wateringSchedule === 'daily'
        ? 7
        : plant.wateringSchedule === 'weekly'
        ? 1
        : 0,
    feeding: plant.feedingSchedule === 'monthly' ? 1 : 0,
    sunlight: 7,
    total:
      7 +
      (plant.feedingSchedule === 'monthly' ? 1 : 0) +
      (plant.wateringSchedule === 'daily'
        ? 7
        : plant.wateringSchedule === 'weekly'
        ? 1
        : 0),
  }));

  return (
    <div className="space-y-6 bg-green-200 rounded-lg p-2 shadow-2xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <BarChart3 className="h-8 w-8 text-plant-success" />
            Task Statistics
          </h1>
          <p className="text-muted-foreground mt-1">
            A weekly overview of your plant care tasks.
          </p>
        </div>
      </div>
      {plants.length === 0 ? (
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
          <div className="p-6 pt-0 text-center py-8">
            <p className="text-muted-foreground">
              Add some plants to see your task statistics here.
            </p>
          </div>
        </div>
      ) : (
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
          <div className="flex flex-col space-y-1.5 p-6">
            <h3 className="text-2xl font-semibold leading-none tracking-tight">Weekly Task Breakdown</h3>
            <p className="text-sm text-muted-foreground">
              A table showing the number of tasks per plant per week.
            </p>
          </div>
          <div className="p-6 pt-0">
            <div className="w-full overflow-auto">
              <table className="w-full caption-bottom text-sm">
                <thead className="[&_tr]:border-b">
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-medium text-foreground">
                      Plant Name
                    </th>
                    <th className="text-center py-3 px-4 font-medium text-foreground">
                      <Droplets className="h-4 w-4 inline-block mr-1" />
                      Watering
                    </th>
                    <th className="text-center py-3 px-4 font-medium text-foreground">
                      <Utensils className="h-4 w-4 inline-block mr-1" />
                      Feeding
                    </th>
                    <th className="text-center py-3 px-4 font-medium text-foreground">
                      <Sun className="h-4 w-4 inline-block mr-1" />
                      Sunlight
                    </th>
                    <th className="text-center py-3 px-4 font-medium text-foreground">
                      Total Tasks
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {taskData.map((plant) => (
                    <tr
                      key={uuidv4()}
                      className="border-b border-border hover:bg-muted/30"
                    >
                      <td className="py-3 px-4 font-medium text-foreground">
                        <div className="flex items-center gap-2">
                          <Leaf className="h-4 w-4 text-plant-green" />
                          {plant.plantName}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center text-muted-foreground">
                        {plant.watering}
                      </td>
                      <td className="py-3 px-4 text-center text-muted-foreground">
                        {plant.feeding}
                      </td>
                      <td className="py-3 px-4 text-center text-muted-foreground">
                        {plant.sunlight}
                      </td>
                      <td className="py-3 px-4 text-center font-semibold text-foreground">
                        {plant.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksBarChart;
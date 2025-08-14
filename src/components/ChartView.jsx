import React from 'react';
import TasksBarChart from './TasksBarChart';
import { usePlants } from './PlantContext';

const ChartView = () => {
  const { plants } = usePlants();
  return (
    <div>
      <TasksBarChart plants={plants} />
    </div>
  );
};

export default ChartView;
import React from 'react'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

// Register chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

/**
 * TasksBarChart component
 * Props:
 * - taskCounts: array of objects like
 *   { plantName: string, watering: number, feeding: number, sunlight: number }
 */
export default function TasksBarChart({ taskCounts }) {
  // Labels for the chart (plant names)
  const labels = taskCounts.map(item => item.plantName)

  // Data sets for each task type
  const data = {
    labels,
    datasets: [
      {
        label: 'Watering',
        data: taskCounts.map(item => item.watering),
        backgroundColor: 'rgba(34,197,94,0.7)', // green
      },
      {
        label: 'Feeding',
        data: taskCounts.map(item => item.feeding),
        backgroundColor: 'rgba(132,204,22,0.7)', // lime green
      },
      {
        label: 'Sunlight',
        data: taskCounts.map(item => item.sunlight),
        backgroundColor: 'rgba(132,204,22,0.4)', // lighter lime green
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Care Tasks Done Per Plant' },
    },
    scales: {
      y: {
        beginAtZero: true,
        stepSize: 1,
      },
    },
  }

  return (
    <div className="max-w-4xl mx-auto mt-8 bg-white p-6 rounded shadow">
      <Bar options={options} data={data} />
    </div>
  )
}

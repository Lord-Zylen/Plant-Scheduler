import React, { useState } from 'react';
import { usePlants } from './PlantContext';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Utensils,
  Sun,
  Leaf,
} from 'lucide-react';

const CalendarView = () => {
  const { plants } = usePlants();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
  const firstDayWeekday = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  const getTasksForDate = (date) => {
    const day = date.getDate();
    const tasks = [];
    plants.forEach((plant) => {
      // Logic for watering schedule
      if (
        plant.wateringSchedule === 'daily' ||
        (plant.wateringSchedule === 'weekly' && date.getDay() === 1)
      ) {
        tasks.push({
          task: 'Watering',
          icon: Droplets,
          color: 'text-blue-500',
          plant,
        });
      }
      // Logic for feeding schedule
      if (plant.feedingSchedule === 'monthly' && day === 1) {
        tasks.push({
          task: 'Feeding',
          icon: Utensils,
          color: 'text-yellow-500',
          plant,
        });
      }
      // Logic for sunlight
      tasks.push({
        task: 'Sunlight check',
        icon: Sun,
        color: 'text-orange-500',
        plant,
      });
    });
    return tasks;
  };

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
    setSelectedDate(null);
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
    setSelectedDate(null);
  };

  const renderDays = () => {
    const days = [];
    for (let i = 0; i < firstDayWeekday; i++) {
      days.push(<div key={`empty-${i}`} className="h-12 w-full"></div>);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(currentYear, currentMonth, i);
      const isSelected = selectedDate && date.getDate() === selectedDate.getDate() && date.getMonth() === selectedDate.getMonth();
      const hasTasks = getTasksForDate(date).length > 0;
      days.push(
        <div
          key={i}
          onClick={() => setSelectedDate(date)}
          className={`relative h-12 w-full flex items-center justify-center p-2 text-center text-sm font-medium rounded-md cursor-pointer transition-colors hover:bg-green-300 ${isSelected ? 'bg-green-700 text-white' : 'hover:bg-muted'}`}
        >
          {i}
          {hasTasks && !isSelected && <span className="absolute bottom-1 right-1 h-2 w-2 rounded-full bg-plant-success" />}
        </div>
      );
    }
    return days;
  };

  return (
    <div className="space-y-6 bg-green-200 rounded-lg p-2 shadow-2xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Calendar className="h-8 w-8 text-plant-green" />
            Calendar View
          </h1>
          <p className="text-muted-foreground mt-1">
            See all your plant care tasks at a glance.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm h-fit">
          <div className="flex-row flex items-center justify-between p-6">
            <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 w-9 p-0 bg-transparent text-foreground hover:bg-accent" onClick={goToPreviousMonth}>
              <ChevronLeft className="h-4 w-4" />
            </button>
            <h2 className="text-xl font-bold">
              {monthNames[currentMonth]} {currentYear}
            </h2>
            <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 w-9 p-0 bg-transparent text-foreground hover:bg-accent" onClick={goToNextMonth}>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="p-6 pt-0">
            <div className="grid grid-cols-7 text-center text-sm font-bold text-muted-foreground mb-2">
              <div>Sun</div>
              <div>Mon</div>
              <div>Tue</div>
              <div>Wed</div>
              <div>Thu</div>
              <div>Fri</div>
              <div>Sat</div>
            </div>
            <div className="grid grid-cols-7 gap-1">{renderDays()}</div>
          </div>
        </div>
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
          <div className="flex flex-col space-y-1.5 p-6">
            <h3 className="text-2xl font-semibold leading-none tracking-tight">Tasks</h3>
            <p className="text-sm text-muted-foreground">
              {selectedDate ? `Tasks for ${selectedDate.toLocaleDateString()}` : "Select a day to see tasks"}
            </p>
          </div>
          <div className="p-6 pt-0">
            {selectedDate && getTasksForDate(selectedDate).length > 0 ? (
              <div className="space-y-4">
                {getTasksForDate(selectedDate).map((task, index) => {
                  const Icon = task.icon;
                  return (
                    <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                      <Icon className={`h-6 w-6 ${task.color}`} />
                      <div>
                        <h4 className="font-medium text-foreground capitalize">
                          {task.task}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          for {task.plant.name}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <Leaf className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No tasks on this day!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarView;
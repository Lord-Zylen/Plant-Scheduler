import React, { useState } from 'react'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'

// CalendarView component to display a calendar with selected date highlight
export default function CalendarView({ plants }) {
  // State to keep track of which date is selected
  const [selectedDate, setSelectedDate] = useState(new Date())

  // highlight date on the calendar
  const tileClassName = ({ date, view }) => {
    if (view === 'month') {
      // Highlight today
      if (date.toDateString() === new Date().toDateString()) {
        return 'bg-green-200 rounded'
      }
    }
    return null
  }

  return (
    <div className="max-w-md mx-auto mt-8 bg-white p-6 rounded-xl shadow-2xl">
      <h2 className="text-xl font-bold text-green-700 mb-4">Plant Care Calendar</h2>
      
      {/* Calendar component */}
      <Calendar
        onChange={setSelectedDate} // Update selected date on click
        value={selectedDate}       // Current selected date
        tileClassName={tileClassName} // Highlight specific dates
      />

      {/* Display the selected date below */}
      <p className="mt-4 text-green-600 text-center">
        Selected Date: {selectedDate.toDateString()}
      </p>
    </div>
  )
}

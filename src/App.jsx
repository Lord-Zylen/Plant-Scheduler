import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { PlantProvider } from './components/PlantContext'; // Import the new provider

// Import pages/components
import LandingPage from "./components/LandingPage";
import Dashboard from "./components/Dashboard";
import Layout from "./components/Layout";
import CalendarView from "./components/CalendarView";
import PlantList from "./components/PlantList";
import ChartView from "./components/ChartView"; // This is where TasksBarChart will be
import PlantForm from "./components/PlantForm";

export default function App() {
  return (
    <Router>
      <PlantProvider> {/* Wrap your entire application with the provider */}
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/plant-list" element={<PlantList />} />
            <Route path="/calendar" element={<CalendarView />} />
            <Route path="/chart" element={<ChartView />} />
            <Route path="/plant-form" element={<PlantForm />} />
          </Route>
        </Routes>
      </PlantProvider>
    </Router>
  );
}
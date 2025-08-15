import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CustomSelect from './CustomSelect';
import { usePlants } from './PlantContext';
import { Leaf, Plus } from 'lucide-react';

const PlantForm = () => {
  const navigate = useNavigate();
  const { addPlant } = usePlants();
  const [formData, setFormData] = useState({
    name: '',
    wateringSchedule: '',
    sunlightRequirement: '',
    feedingSchedule: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSelectChange = (name, value) => {
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addPlant(formData);
    navigate('/plant-list');
  };

  return (
    <div className="max-w-xl mx-auto border bg-green-200 text-foreground rounded-lg shadow-2xl">
      <div className="flex flex-col space-y-1.5 p-6 border-b">
        <h3 className="text-2xl font-semibold leading-none tracking-tight">Add a New Plant</h3>
        <p className="text-sm text-muted-foreground">
          Fill out the details to start tracking your plant's care.
        </p>
      </div>
      <div className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium leading-none">Plant Name</label>
            <input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="flex h-9 w-full rounded-md border border-input px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 bg-green-100"
              required
            />
          </div>
          <CustomSelect
            label="Watering Schedule"
            value={formData.wateringSchedule}
            onValueChange={(value) => handleSelectChange('wateringSchedule', value)}
            options={[
              { value: 'daily', label: 'Daily' },
              { value: 'bi-weekly', label: 'Bi-weekly' },
              { value: 'weekly', label: 'Weekly' },
            ]}
            placeholder="Select a watering schedule"
          />
          <CustomSelect
            label="Sunlight Requirement"
            value={formData.sunlightRequirement}
            onValueChange={(value) => handleSelectChange('sunlightRequirement', value)}
            options={[
              { value: 'full-sun', label: 'Full Sun' },
              { value: 'partial-sun', label: 'Partial Sun' },
              { value: 'shade', label: 'Shade' },
            ]}
            placeholder="Select a sunlight requirement"
          />
          <CustomSelect
            label="Feeding Schedule"
            value={formData.feedingSchedule}
            onValueChange={(value) => handleSelectChange('feedingSchedule', value)}
            options={[
              { value: 'bi-weekly', label: 'Bi-weekly' },
              { value: 'monthly', label: 'Monthly' },
              { value: 'quarterly', label: 'Quarterly' },
            ]}
            placeholder="Select a feeding schedule"
          />
          <div className="flex gap-4">
            <button type="submit" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 px-4 py-2 bg-plant-green text-primary-foreground hover:bg-green-700 bg-green-300">Add Plant</button>
            <Link to="/plant-list">
              <button type="button" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 px-4 py-2 border border-input bg-transparent  hover:bg-accent hover:text-accent-foreground hover:shadow-2xl hover:h-10 hover:w-20">Cancel</button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PlantForm;
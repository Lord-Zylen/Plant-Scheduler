import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Calendar, BarChart3, Heart } from 'lucide-react';
import heroImage from "../assets/hero-plants.jpg"

const LandingPage = () => {
  // Use a placeholder image since local file paths cannot be accessed
  

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-300 to-green-400 text-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-3 mb-6">
            <Leaf className="h-12 w-12 text-green-600" />
            <h1 className="text-4xl md:text-6xl font-bold text-foreground">
              Plant Care Scheduler
            </h1>
          </div>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Never forget to care for your plants again! Track watering schedules,
            sunlight needs, and feeding times all in one beautiful, easy-to-use app.
          </p>
          <div className="relative mb-12">
            <img
              src={heroImage}
              alt="Beautiful plants in modern pots"
              className="w-400 h-200 rounded-xl shadow-lg border-2 border-green-200"
            />
            <div className="absolute inset-0 bg-black/20 rounded-xl" />
            <Link to="/dashboard">
              <button className="absolute bottom-6 left-1/2 -translate-x-1/2 text-lg px-8 py-6 rounded-full font-bold bg-green-600 hover:bg-green-700 transition-colors text-white">
                Get Started
              </button>
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="rounded-lg border bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="p-6 text-center bg-green-200 rounded-lg shadow-2xl">
              <div className="bg-green-600/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                Smart Scheduling
              </h3>
              <p className="text-muted-foreground">
                Create custom watering and feeding schedules for each of your plants.
              </p>
            </div>
          </div>
          <div className="rounded-lg border bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="p-6 text-center bg-green-200 rounded-lg shadow-2xl">
              <div className="bg-green-600/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                Track Progress
              </h3>
              <p className="text-muted-foreground">
                Visualize your plant care routine with beautiful charts and statistics.
              </p>
            </div>
          </div>
          <div className="rounded-lg border bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="p-6 text-center bg-green-200 rounded-lg shadow-2xl">
              <div className="bg-green-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-green-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                Happy Plants
              </h3>
              <p className="text-muted-foreground">
                Keep your green friends healthy and thriving with personalized care
                reminders and tips.
              </p>
            </div>
          </div>
        </div>
      </div>
      <footer className="bg-card/50 backdrop-blur-sm border-t border-border py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            Made with <Heart className="inline h-4 w-4 text-green-500" /> for plant lovers everywhere
          </p>
        </div>
      </footer>
    </div>
  );
};



export default LandingPage;

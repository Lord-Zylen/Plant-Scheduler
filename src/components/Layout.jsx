import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Leaf } from 'lucide-react';

const Layout = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans bg-green-100">
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 flex h-16 items-center justify-between py-4">
          <Link to="/dashboard" className="flex items-center gap-2">
            <Leaf className="h-6 w-6 text-plant-green bg-green-300 rounded-lg shadow-2xl" />
            <span className="font-bold text-xl bg-green-300 p-2 rounded-lg shadow-2xl">Plant Care</span>
          </Link>
          <nav className="flex items-center gap-4">
            <Link
              to="/dashboard"
              className="text-muted-foreground hover:text-foreground transition-colors hover:shadow-2xl hover:bg-green-300 hover:p-2 hover:rounded-lg"
            >
              Dashboard
            </Link>
            <Link
              to="/plant-list"
              className="text-muted-foreground hover:text-foreground transition-colors hover:shadow-2xl hover:bg-green-300 hover:p-2 hover:rounded-lg"
            >
              My Plants
            </Link>
            <Link
              to="/calendar"
              className="text-muted-foreground hover:text-foreground transition-colors hover:shadow-2xl hover:bg-green-300 hover:p-2 hover:rounded-lg"
            >
              Calendar
            </Link>
            <Link
              to="/chart"
              className="text-muted-foreground hover:text-foreground transition-colors hover:shadow-2xl hover:bg-green-300 hover:p-2 hover:rounded-lg"
            >
              Statistics
            </Link>
          </nav>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;

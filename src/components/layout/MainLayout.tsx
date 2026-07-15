import React from 'react';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      {/* Navbar on top */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer on bottom */}
      <Footer />
    </div>
  );
};

export default MainLayout;

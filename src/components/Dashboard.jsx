import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Dashboard = () => {
  return (
    <>
      <Navbar />
      <Outlet /> {/* Renders Home/About/Contact */}
    </>
  );
};

export default Dashboard;
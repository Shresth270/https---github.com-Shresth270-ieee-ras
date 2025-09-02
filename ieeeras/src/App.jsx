// src/App.jsx

import React from 'react';
// Import Routes, Route, and Link here
import { Routes, Route, Link } from 'react-router-dom';
import Timeline from './Timeline.jsx';


function App() {
  return (
    <Routes>
      {/* Route for the home page */}
      {/* Route for your timeline */}
      <Route path="/timeline" element={<Timeline />} />
    </Routes>
  );
}

export default App;
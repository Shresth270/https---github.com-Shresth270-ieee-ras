

import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Timeline from './Timeline.jsx';


function App() {
  return (
    <Routes>
      <Route path="/timeline" element={<Timeline />} />
    </Routes>
  );
}

export default App;
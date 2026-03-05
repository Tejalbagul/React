import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Login';
import NextPage from './NextPage';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login/>} />
        <Route path="/next" element={<NextPage />} />
      </Routes>
    </Router>
  );
}
export default App;
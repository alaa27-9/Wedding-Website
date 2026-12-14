import { useState } from 'react'
import { useEffect } from 'react';
import PlanningTools from './continers/planningTools';
import Dashboard from './continers/Dashbord';
function App() {
  return (
    <div className="App">
      <PlanningTools />
      <Dashboard />
    </div>
  );
}

export default App;
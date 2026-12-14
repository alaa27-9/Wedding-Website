import PlanningTools from './continers/planningTools';
import Dashboard from './continers/Dashbord';
import AppHeader from './components/AppHeader';
import AppFooter from './components/AppFooter';
function App() {
  return (
    <div className="App min-h-screen bg-[#fff9fb] text-ink">
      <AppHeader />
      <PlanningTools />
      <Dashboard />
      <AppFooter />
    </div>
  );
}

export default App;

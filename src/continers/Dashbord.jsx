import { useEffect, useState } from 'react';

import WelcomeSection from '../components/WelcomeSection';
import SummaryCards from '../components/SummaryCards';
import PriorityTasks from '../components/PriorityTasks';
import GuestSeating from '../components/GuestSeating';
import BudgetPortfolio from '../components/BudgetPortfolio';
import VendorContacts from '../components/VendorContacts';
import MilestoneHorizon from '../components/MilestoneHorizon';
import ConciergeWisdom from '../components/ConciergeWisdom';

import { getData, updateTask, addTask } from '../api';

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [summary, setSummary] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [seating, setSeating] = useState(null);
  const [budgetItems, setBudgetItems] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [milestones, setMilestones] = useState([]);
  const [concierge, setConcierge] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load all dashboard information when the page first opens
  useEffect(() => {
    async function loadDashboard() {
      try {
        const dashboardData = await getData('dashboard');
        const summaryData = await getData('summary');
        const taskData = await getData('tasks');
        const seatingData = await getData('seating');
        const budgetData = await getData('budgetItems');
        const vendorData = await getData('vendors');
        const milestoneData = await getData('milestones');
        const conciergeData = await getData('concierge');

        setDashboard(dashboardData);
        setSummary(summaryData);
        setTasks(taskData);
        setSeating(seatingData);
        setBudgetItems(budgetData);
        setVendors(vendorData);
        setMilestones(milestoneData);
        setConcierge(conciergeData);
      } catch {
        setError('Could not load the dashboard. Make sure the JSON Server is running.');
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  useEffect(() => {
    if (!loading && !error && window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }
  }, [loading, error]);

  // Change a task's completed status
  async function handleToggleTask(task) {
    try {
      const savedTask = await updateTask(task.id, { done: !task.done });
      setTasks((currentTasks) =>
        currentTasks.map((item) => item.id === savedTask.id ? savedTask : item),
      );
    } catch {
      setError('Could not update this dashboard task. Please try again.');
    }
  }

  // Add a new task
  async function handleAddTask(title) {
    const newTask = {
      title: title,
      description: 'New planning task',
      due: 'Date to be decided',
      assigned: 'Clara',
      done: false,
    };
    try {
      const savedTask = await addTask(newTask);
      setTasks((currentTasks) => [...currentTasks, savedTask]);
    } catch {
      setError('Could not add this dashboard task. Please try again.');
    }
  }

  if (loading) {
    return <div className="p-10 text-center text-[#895b6d]">Loading your wedding dashboard...</div>;
  }

  if (error) {
    return <div className="p-10 text-center text-red-700">{error}</div>;
  }

  return (
<<<<<<< HEAD
    <div className="planning-page">
=======
    <section id="dashboard" className="min-h-screen border-t border-rose-100 bg-[#fff9fb]">
>>>>>>> 1212a6e5f6cb5af8971dfc60e8ed623db021db42
      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 md:px-8 md:py-8">
        <WelcomeSection dashboard={dashboard} />
        <SummaryCards summary={summary} />

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
          <div className="xl:col-span-3"><PriorityTasks tasks={tasks} onToggleTask={handleToggleTask} onAddTask={handleAddTask} /></div>
          <div id="guest-list" className="scroll-mt-24 xl:col-span-2"><GuestSeating seating={seating} /></div>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
          <div id="budget-tracker" className="scroll-mt-24 xl:col-span-3"><BudgetPortfolio items={budgetItems} /></div>
          <div className="xl:col-span-2"><VendorContacts vendors={vendors} /></div>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3"><MilestoneHorizon milestones={milestones} /></div>
          <div className="lg:col-span-2"><ConciergeWisdom concierge={concierge} /></div>
        </div>
      </main>
    </section>
  );
}

export default Dashboard;

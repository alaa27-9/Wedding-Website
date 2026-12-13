import  AddNewTask from './AddNewTask';

function PlanningTitle({ onAddClick }) {
  return (
    <div className="flex flex-row justify-between gap-5 items-end">
    <div >
       <p className="mb-2 text-xs uppercase tracking-widest text-wine">◉ Atelier Orchestration Suite · Clara & Julian Wedding</p>
      <h1 className="planning-title">Wedding CheckList & Preparation</h1>
      <p className="planning-description">Stay organized across every phase of your journey from engagement to reception</p>
      </div>
        <div className="flex">
            <button className="rounded-full border border-rose-200 bg-white px-4 py-2 text-sm text-wine">Export TaskList</button>
            <button onClick={onAddClick} className="rounded-full border border-rose-200 bg-white px-4 py-2 text-sm text-wine" >
               + Add New Task
            </button>
       
    </div>
</div>
  );
}
export default PlanningTitle;
// don't forget to install tailwind  && make a style of all elements here .







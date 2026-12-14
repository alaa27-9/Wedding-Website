function AppHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-rose-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
        <a href="#planning" className="font-serif text-xl text-wine md:text-2xl">
          Perfect
          <span className="ml-2 block font-sans text-[9px] tracking-[0.28em] text-gray-500">
            WEDDING PLANNER
          </span>
        </a>
        <nav className="flex flex-wrap justify-end gap-4 text-sm text-gray-700">
          <a href="#planning" className="hover:text-wine">Planning Tools</a>
          <a href="#dashboard" className="hover:text-wine">Dashboard</a>
        </nav>
      </div>
    </header>
  );
}

export default AppHeader;

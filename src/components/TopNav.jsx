// src/components/TopNav.jsx
import { Sun, Moon } from "lucide-react";

const TopNav = ({ isDark, toggleTheme }) => {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-[#0D1B2A] border-b border-[#415A77]">
      <h1 className="text-xl font-semibold text-[#BABF8F]">5G Monetization Platform</h1>
      <div className="flex items-center gap-4">
        <button onClick={toggleTheme}>
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <div className="text-sm text-white">Welcome, Admin</div>
      </div>
    </header>
  );
};

export default TopNav;


import { FC, useEffect, useRef, useState } from "react";

interface NavItem {
  label: string;
  command: string;
}

const navItems: NavItem[] = [
  { label: "PERSONNEL FILE", command: "personnel" },
  { label: "PROJECT ARCHIVES", command: "projects" },
  { label: "WORK HISTORY", command: "records" },
  { label: "AWARDS", command: "awards" },
  { label: "COLLEGE", command: "college" },
  { label: "STARTUPS", command: "startups" },
  { label: "SKILLS", command: "skills" },
];

// Extra entries shown only in the mobile menu
const mobileExtras: NavItem[] = [
  { label: "RESUME (PDF)", command: "resume" },
  { label: "LINKS", command: "comms" },
  { label: "THEME", command: "theme" },
  { label: "HELP", command: "help" },
];

const ctaCommand = "email";

interface TerminalHeaderProps {
  onCommand: (cmd: string) => void;
}

const TerminalHeader: FC<TerminalHeaderProps> = ({ onCommand }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close the mobile menu on outside tap or Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const choose = (cmd: string) => {
    setMenuOpen(false);
    onCommand(cmd);
  };

  return (
    <header className="relative flex items-center justify-between px-2 sm:px-4 py-2 border-b border-terminal-green/40 font-mono text-terminal-green text-xs sm:text-sm shrink-0 select-none">
      {/* Logo */}
      <div className="flex items-center gap-1 sm:gap-2 min-w-0">
        <span className="text-[10px] sm:text-sm font-bold tracking-wide truncate" style={{ textShadow: "0 0 8px var(--terminal-glow)" }}>
          System.root
        </span>
      </div>

      {/* Brand */}
      <div
        className="hidden sm:block font-bold tracking-[0.25em] text-center whitespace-nowrap"
        style={{ textShadow: "0 0 10px var(--terminal-glow)" }}
      >
        TERRY ENTERPRISE ↈ
      </div>

      {/* Nav */}
      <nav className="hidden md:flex items-center gap-1 flex-wrap justify-end">
        {navItems.map((item) => (
          <button
            key={item.command}
            onClick={() => onCommand(item.command)}
            className="hover:bg-terminal-green/20 px-1.5 py-0.5 transition-colors rounded-sm whitespace-nowrap cursor-pointer"
          >
            [{item.label}]
          </button>
        ))}
        <button
          onClick={() => onCommand(ctaCommand)}
          className="ml-1 px-2 py-0.5 rounded-sm border border-terminal-green bg-terminal-green/10 hover:bg-terminal-green/30 transition-colors whitespace-nowrap cursor-pointer"
          style={{ textShadow: "0 0 12px var(--terminal-glow)" }}
        >
          [SEND TRANSMISSION]
        </button>
      </nav>

      {/* Mobile: contact button + full section menu */}
      <div ref={menuRef} className="md:hidden flex items-center gap-1">
        <button
          className="hover:bg-terminal-green/20 px-2 py-1 rounded-sm cursor-pointer touch-manipulation text-[10px] sm:text-xs font-bold"
          onClick={() => choose(ctaCommand)}
        >
          [SEND TRANSMISSION]
        </button>
        <button
          className={`px-2 py-1 rounded-sm cursor-pointer touch-manipulation text-[10px] sm:text-xs font-bold ${
            menuOpen ? "bg-terminal-green/25" : "hover:bg-terminal-green/20"
          }`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label="Open sections menu"
        >
          [{menuOpen ? "CLOSE" : "MENU"}]
        </button>

        {menuOpen && (
          <nav
            id="mobile-nav"
            className="absolute right-0 top-full w-full sm:w-72 sm:right-2 border border-terminal-green/60 bg-[#111511] shadow-[0_0_16px_rgb(var(--terminal-glow)/0.25)] p-1 animate-in fade-in slide-in-from-top-1 duration-150"
          >
            {[...navItems, ...mobileExtras].map((item) => (
              <button
                key={item.command}
                onClick={() => choose(item.command)}
                className="flex w-full justify-start text-left px-3 py-2 text-xs sm:text-sm hover:bg-terminal-green/20 active:bg-terminal-green/30 cursor-pointer touch-manipulation"
              >
                {">"} {item.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};

export default TerminalHeader;

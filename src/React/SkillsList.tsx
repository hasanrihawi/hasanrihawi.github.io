import { useState, type JSX } from "react";

const CategoryIcons: Record<string, JSX.Element> = {
  architecture: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--sec)] shrink-0"><rect x="9" y="3" width="6" height="6" rx="1"/><rect x="2" y="15" width="6" height="6" rx="1"/><rect x="16" y="15" width="6" height="6" rx="1"/><path d="M12 9v3M5 15v-3h14v3"/></svg>
  ),
  development: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--sec)] shrink-0"><path d="m8 7-5 5 5 5M16 7l5 5-5 5"/></svg>
  ),
  ai: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--sec)] shrink-0"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 17v4M17 19h4"/></svg>
  ),
  leadership: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--sec)] shrink-0"><circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M21 20a6 6 0 0 0-4-5.6"/></svg>
  ),
};

interface Service {
  id: string;
  title: string;
  items: string[];
}

const SkillsList = ({ services }: { services: Service[] }) => {
  const [openItem, setOpenItem] = useState<string | null>("architecture");

  const toggleItem = (item: string) => {
    setOpenItem(openItem === item ? null : item);
  };

  return (
    <div className="text-left pt-3 md:pt-9 w-full lg:w-auto">
      <h2 className="text-[var(--white)] text-3xl md:text-4xl font-semibold md:mb-6">
        What I do
      </h2>
      <ul className="space-y-4 mt-4 text-lg">
        {services.map(({ id, title, items }) => (
          <li key={id} className="w-full">
            <div className="lg:w-[440px] w-full bg-[#1414149c] rounded-2xl text-left border border-[var(--white-icon-tr)] overflow-hidden">
              <button
                type="button"
                onClick={() => toggleItem(id)}
                aria-expanded={openItem === id}
                className="flex w-full items-center gap-3 p-4 cursor-pointer text-left"
              >
                {CategoryIcons[id]}
                <span className="flex-grow text-[var(--white)] text-base md:text-lg">{title}</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className={`w-6 h-6 text-[var(--white)] transition-transform shrink-0 ${openItem === id ? "rotate-180" : ""}`}
                >
                  <path d="M12 13.17l4.95-4.95 1.41 1.42L12 16 5.64 9.64l1.41-1.42z" />
                </svg>
              </button>
              <div
                className={`transition-all duration-300 px-4 ${
                  openItem === id ? "max-h-[500px] pb-4 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <ul className="space-y-2 text-[var(--white-icon)] text-sm list-disc pl-5">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SkillsList;

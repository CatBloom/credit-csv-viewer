type ThemeToggleProps = {
  theme: "light" | "dark";
  onToggle: () => void;
};

export const ThemeToggle = ({ theme, onToggle }: ThemeToggleProps) => (
  <button className="theme-toggle" type="button" onClick={onToggle}>
    {theme === "light" ? "Dark" : "Light"}
  </button>
);

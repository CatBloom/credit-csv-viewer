import { Link, NavLink } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";

type AppShellProps = {
  children: React.ReactNode;
  theme: "light" | "dark";
  onThemeToggle: () => void;
};

export const AppShell = ({
  children,
  theme,
  onThemeToggle
}: AppShellProps) => (
  <div className="shell">
    <header className="hero">
      <div>
        <Link className="brand" to="/">
          Credit CSV Viewer
        </Link>
        <p className="hero-copy">月次CSVを年・月・店名で横断できる家計ビューア</p>
      </div>
      <ThemeToggle theme={theme} onToggle={onThemeToggle} />
    </header>

    <nav className="nav-tabs">
      <NavLink to="/" end>
        明細
      </NavLink>
      <NavLink to="/yearly">年間合計</NavLink>
    </nav>

    <main>{children}</main>
  </div>
);

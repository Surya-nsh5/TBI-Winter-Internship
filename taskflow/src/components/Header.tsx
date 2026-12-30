interface HeaderProps {
  openCount: number;
}

export function Header({ openCount }: HeaderProps) {
  return (
    <header className="header">
      <div>
        <h1 className="header-title">TaskFlow</h1>
        <p className="header-subtitle">Stay on top of your daily tasks</p>
      </div>
      <span className="open-count">
        {openCount} {openCount === 1 ? "open task" : "open tasks"}
      </span>
    </header>
  );
}

export function Header({ currentUser, onLogout }) {
  let userArea;
  if (currentUser) {
    userArea = (
      <nav>
        <span>{currentUser.name}</span>
        <button className="secondary" onClick={onLogout}>Log out</button>
      </nav>
    );
  }

  return (
    <header>
      <a href="#" className="brand">Tide Planner (demo)</a>
      {userArea}
    </header>
  );
}

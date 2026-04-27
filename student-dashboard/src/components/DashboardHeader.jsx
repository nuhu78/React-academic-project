function DashboardHeader({ favoriteCount }) {
  return (
    <header className="dashboard-header">
      <h1>Student Dashboard</h1>
      <p>Manage student data efficiently</p>

      <nav>
        <a href="#">Home</a>
        <a href="#">Students</a>
        <a href="#">Settings</a>
      </nav>

      <h3>Total Favorites: {favoriteCount}</h3>
    </header>
  );
}

export default DashboardHeader;
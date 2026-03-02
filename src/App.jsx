import Stopwatch from "./components/Stopwatch";
import UsersTable from "./components/UsersTable";
import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Centered Hero Section */}
      <section className="hero">
        <Stopwatch />
      </section>

      {/* Users Table Section */}
      <section className="users-section">
        <div className="container">
          <UsersTable />
        </div>
      </section>
    </div>
  );
}

export default App;

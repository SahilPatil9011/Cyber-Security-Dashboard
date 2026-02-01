import { useEffect, useState } from "react";

function Dashboard() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  // 🔹 Dynamic severity logic
  const getSeverity = (id) => {
    if (id % 3 === 0) return "High";
    if (id % 2 === 0) return "Medium";
    return "Low";
  };

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch alerts");
        }
        return res.json();
      })
      .then((data) => {
        setAlerts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // 🔹 Search filter
  const filteredAlerts = alerts.filter((alert) =>
    alert.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      <h2>Active Security Alerts</h2>

      <input
        type="text"
        className="search"
        placeholder="Search alerts by name..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Loading security alerts...</p>}
      {error && <p className="error">{error}</p>}

      <div className="cards">
        {!loading &&
          !error &&
          filteredAlerts.map((alert) => (
            <div className="card" key={alert.id}>
              <span className={`badge ${getSeverity(alert.id).toLowerCase()}`}>
                {getSeverity(alert.id)}
              </span>

              <h3>{alert.name}</h3>
              <p><strong>Email:</strong> {alert.email}</p>
              <p><strong>Company:</strong> {alert.company.name}</p>
              <p><strong>City:</strong> {alert.address.city}</p>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Dashboard;

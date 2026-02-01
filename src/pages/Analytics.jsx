import { useEffect, useMemo, useState } from "react";

function Analytics() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  // Group users by city
  const cityStats = useMemo(() => {
    const stats = {};
    users.forEach(user => {
      const city = user.address.city;
      stats[city] = (stats[city] || 0) + 1;
    });
    return stats;
  }, [users]);

  const totalUsers = users.length;
  const totalCities = Object.keys(cityStats).length;

  return (
    <div className="analytics-page">
      
      {/* Header */}
      <div className="analytics-header">
        <h2>Analytics Overview</h2>
        <p>User distribution insights based on location</p>
      </div>

      {/* Summary Cards */}
      <div className="analytics-summary">
        <div className="summary-card">
          <h3>{totalUsers}</h3>
          <p>Total Users</p>
        </div>

        <div className="summary-card">
          <h3>{totalCities}</h3>
          <p>Cities Covered</p>
        </div>

        <div className="summary-card">
          <h3>100%</h3>
          <p>API Driven</p>
        </div>
      </div>

      {/* City Analytics */}
      <div className="city-analytics">
        {Object.entries(cityStats).map(([city, count]) => (
          <div className="city-card" key={city}>
            <h4>{city}</h4>
            <p>{count} Users</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Analytics;

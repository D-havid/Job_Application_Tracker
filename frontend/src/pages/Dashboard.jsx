
import { useEffect, useState } from 'react';

function Dashboard() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/applications')
      .then(response => response.json())
      .then(data => setApplications(data))
      .catch(error => console.error('Error fetching applications:', error));
  }, []);

  const total = applications.length;

  const applied = applications.filter(
    app => app.status === 'Applied'
  ).length;

  const interviews = applications.filter(
    app => app.status === 'Interview'
  ).length;

  const selected = applications.filter(
    app => app.status === 'Selected'
  ).length;

  const rejected = applications.filter(
    app => app.status === 'Rejected'
  ).length;

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      <div>
        <h3>Total Applications: {total}</h3>
        <h3>Applied: {applied}</h3>
        <h3>Interviews: {interviews}</h3>
        <h3>Selected: {selected}</h3>
        <h3>Rejected: {rejected}</h3>
      </div>
    </div>
  );
}

export default Dashboard;


import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function ApplicationsList() {
  const [applications, setApplications] = useState([]);

  const fetchApplications = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/applications');
      const data = await response.json();
      setApplications(data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this application?'
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/applications/${id}`,
        { method: 'DELETE' }
      );

      if (!response.ok) {
        throw new Error('Failed to delete application');
      }

      fetchApplications();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>
      <h2>All Applications</h2>

      {applications.length === 0 ? (
        <p>No applications found.</p>
      ) : (
        applications.map((app) => (
          <div key={app._id}>
            <h3>{app.company}</h3>
            <p>Position: {app.position}</p>
            <p>Status: {app.status}</p>
            <p>Notes: {app.notes}</p>

            <Link to={`/applications/edit/${app._id}`}>
              <button>Edit</button>
            </Link>

            <button onClick={() => handleDelete(app._id)}>
              Delete
            </button>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default ApplicationsList;

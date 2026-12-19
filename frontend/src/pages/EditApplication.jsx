
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function EditApplication() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    company: '',
    position: '',
    status: 'Applied',
    notes: ''
  });

  useEffect(() => {
    fetch(`http://localhost:5000/api/applications`)
      .then(response => response.json())
      .then(data => {
        const application = data.find(item => item._id === id);

        if (application) {
          setFormData({
            company: application.company,
            position: application.position,
            status: application.status,
            notes: application.notes || ''
          });
        }
      })
      .catch(error => console.error('Error:', error));
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:5000/api/applications/${id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        }
      );

      if (!response.ok) {
        throw new Error('Failed to update application');
      }

      alert('Application updated successfully!');
      navigate('/applications');
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>
      <h2>Edit Job Application</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="company"
          placeholder="Company Name"
          value={formData.company}
          onChange={handleChange}
          required
        />

        <input
          name="position"
          placeholder="Job Position"
          value={formData.position}
          onChange={handleChange}
          required
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>

        <textarea
          name="notes"
          placeholder="Notes"
          value={formData.notes}
          onChange={handleChange}
        />

        <button type="submit">Update Application</button>
      </form>
    </div>
  );
}

export default EditApplication;

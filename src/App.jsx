import { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    // Simulating API call using setTimeout
    setTimeout(() => {
      try {
        const indianStudents = [
          { id: 1, name: "Ramu Kumar", email: "ramu@gmail.com", phone: "9876543210", city: "Hyderabad" },
          { id: 2, name: "Ravi Sharma", email: "ravi@gmail.com", phone: "9123456789", city: "Delhi" },
          { id: 3, name: "Sita Devi", email: "sita@gmail.com", phone: "9000012345", city: "Chennai" },
          { id: 4, name: "Lakshmi Patel", email: "lakshmi@gmail.com", phone: "9856231470", city: "Mumbai" },
          { id: 5, name: "Arjun Singh", email: "arjun@gmail.com", phone: "9988776655", city: "Bangalore" },
        ];

        setStudents(indianStudents);
        setLoading(false);
      } catch (err) {
        setError("Failed to load student data");
        setLoading(false);
      }
    }, 1000); // 1 second delay like real API
  }, []);

  if (loading) return <h2 className="loading">Loading Student Data...</h2>;
  if (error) return <h2 className="error">{error}</h2>;

  return (
    <div className="container">
      <h1>Student Records</h1>
      <div className="card-container">
        {students.map((student) => (
          <div key={student.id} className="card">
            <h3>{student.name}</h3>
            <p><strong>Email:</strong> {student.email}</p>
            <p><strong>Phone:</strong> {student.phone}</p>
            <p><strong>City:</strong> {student.city}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

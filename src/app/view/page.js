'use client';
import React, { useEffect, useState } from 'react';

function ViewPatients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPatients = async () => {
    try {
      const res = await fetch('http://127.0.0.1:8000/view', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const data = await res.json();
      setPatients(data);
    } catch (error) {
      console.error('Error fetching patients:', error);
      alert('Error fetching patients');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  if (loading) {
    return <div className="text-center text-xl mt-20">Loading patients...</div>;
  }

  return (
    <div className="min-h-screen bg-purple-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-purple-700">
        🧾 All Patients
      </h1>

      {patients.length === 0 ? (
        <p className="text-center text-gray-600">No patient data found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-xl shadow-lg overflow-hidden">
            <thead className="bg-yellow-400 text-gray-900">
              <tr>
                <th className="py-3 px-4 text-left">ID</th>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">City</th>
                <th className="py-3 px-4 text-left">Age</th>
                <th className="py-3 px-4 text-left">Gender</th>
                <th className="py-3 px-4 text-left">Height</th>
                <th className="py-3 px-4 text-left">Weight</th>
                <th className="py-3 px-4 text-left">Verdict</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(patients).map(([id, p]) => (
                <tr
                  key={id}
                  className="border-b hover:bg-purple-50 transition"
                >
                  <td className="py-2 px-4">{id}</td>
                  <td className="py-2 px-4">{p.name}</td>
                  <td className="py-2 px-4">{p.city}</td>
                  <td className="py-2 px-4">{p.age}</td>
                  <td className="py-2 px-4">{p.gender}</td>
                  <td className="py-2 px-4">{p.height}</td>
                  <td className="py-2 px-4">{p.weight}</td>
                  <td className="py-2 px-4 font-semibold text-purple-700">{p.verdict}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ViewPatients;

'use client';
import React, { useState } from 'react';

function RetrievePatient() {
  const [id, setId] = useState('');
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchPatient = async () => {
    if (!id) {
      alert('Please enter a patient ID!');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`http://127.0.0.1:8000/patient/${id}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!res.ok) {
        throw new Error('Patient not found');
      }

      const data = await res.json();
      setPatient(data);
    } catch (error) {
      console.error('Error fetching patient:', error);
      alert('Patient not found or server error');
      setPatient(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-purple-100 p-8 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-purple-700 mb-6">
        🔍 Retrieve Patient Details
      </h1>

      {/* Input Field */}
      <div className="flex space-x-3 mb-6">
        <input
          type="text"
          placeholder="Enter Patient ID (e.g. P001)"
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="border border-gray-300 p-2 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button
          onClick={fetchPatient}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition"
        >
          Retrieve
        </button>
      </div>

      {loading && <p className="text-gray-600 text-lg">Loading...</p>}

      {/* Display Data */}
      {patient && (
        <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-2xl">
          <h2 className="text-2xl font-bold text-purple-700 mb-4">
            Patient ID: {id}
          </h2>
          <table className="w-full border-collapse">
            <tbody>
              {Object.entries(patient).map(([key, value]) => (
                <tr key={key} className="border-b">
                  <td className="font-semibold capitalize py-2 px-4 w-1/3">
                    {key}
                  </td>
                  <td className="py-2 px-4">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default RetrievePatient;

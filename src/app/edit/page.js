'use client';
import React, { useState } from 'react';

function EditPatient() {
  const [id, setId] = useState('');
  const [form, setForm] = useState({});
  const [original, setOriginal] = useState({});
  const [loading, setLoading] = useState(false);

  // 🔹 Step 1: Fetch existing patient
  const fetchPatient = async () => {
    if (!id) {
      alert('Please enter Patient ID!');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`http://127.0.0.1:8000/patient/${id}`);
      if (!res.ok) throw new Error('Patient not found');
      const data = await res.json();
      setForm(data);
      setOriginal(data);
    } catch (error) {
      alert('Error fetching patient');
      console.error(error);
      setForm({});
      setOriginal({});
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Step 2: Track edits
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 Step 3: Submit updates
  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!id) {
      alert('Please enter a Patient ID first!');
      return;
    }

    // compare original and form → send only changed fields
    const updatedFields = Object.keys(form).reduce((acc, key) => {
      if (form[key] !== original[key]) acc[key] = form[key];
      return acc;
    }, {});

    if (Object.keys(updatedFields).length === 0) {
      alert('No changes to update.');
      return;
    }

    try {
      const res = await fetch(`http://127.0.0.1:8000/edit/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFields),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.detail || 'Update failed');
      alert('✅ Patient info updated successfully!');
    } catch (error) {
      alert('❌ Failed to update patient info.');
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-purple-100 p-8 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-purple-700 mb-6">
        ✏️ Edit Patient
      </h1>

      {/* 🔸 Retrieve patient */}
      <div className="flex space-x-3 mb-6">
        <input
          type="text"
          placeholder="Enter Patient ID (e.g. P001)"
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="border border-gray-300 p-2 rounded-lg w-64 focus:ring-2 focus:ring-purple-500"
        />
        <button
          onClick={fetchPatient}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition"
        >
          Retrieve
        </button>
      </div>

      {loading && <p className="text-gray-600">Loading...</p>}

      {/* 🔸 Edit form */}
      {form && form.name && (
        <form
          onSubmit={handleUpdate}
          className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-lg space-y-4"
        >
          {[
            'name',
            'city',
            'age',
            'gender',
            'height',
            'weight',
            'verdict',
          ].map((field) => (
            <div key={field}>
              <label className="block text-sm font-semibold text-gray-700 mb-1 capitalize">
                {field}
              </label>
              <input
                type={field === 'age' || field === 'height' || field === 'weight' ? 'number' : 'text'}
                name={field}
                value={form[field] || ''}
                onChange={handleChange}
                className="border border-gray-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-purple-500"
              />
            </div>
          ))}

          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition w-full"
          >
            Update Patient
          </button>
        </form>
      )}
    </div>
  );
}

export default EditPatient;

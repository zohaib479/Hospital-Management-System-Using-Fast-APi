'use client';

import React, { useState } from 'react'
import Navbar from '@/components/Navbar'

export default function Page() {
  const [form, setForm] = useState({
    id: '',
    name: '',
    city: '',
    age: '',
    gender: 'male',
    height: '',
    weight: '',
    verdict: 'Obese'
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit =async (e) => {
    e.preventDefault()
    // replace with your API call or routing logic
    console.log('Form submitted:', form)
    try{
      const res=await fetch('http://127.0.0.1:8000/create',{
        method:'POST',
        headers:{
          'Content-Type':'application/json'
        },
        body:JSON.stringify(form)
      })
      const data=await res.json()
        alert(data.message || 'Patient Created Successfully');
    } catch (error) {
      console.error('Error:', error);
      alert('Error creating patient');
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50">
      <Navbar />

      <main className="max-w-4xl mx-auto p-8">
        <section className="bg-white/90 backdrop-blur-md rounded-2xl shadow-md p-8">
          <h1 className="text-3xl font-extrabold text-purple-700 mb-4">Patient Registration</h1>
          <p className="text-gray-600 mb-6">Fill the form below to add or update a patient record.</p>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* ID */}
            <label className="flex flex-col">
              <span className="font-medium text-gray-700">ID (e.g. P001)</span>
              <input
                name="id"
                value={form.id}
                onChange={handleChange}
                type="text"
                required
                className="mt-2 p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-300"
                placeholder="P001"
              />
            </label>

            {/* Name */}
            <label className="flex flex-col">
              <span className="font-medium text-gray-700">Name</span>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                type="text"
                required
                className="mt-2 p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-300"
                placeholder="Zohaib"
              />
            </label>

            {/* City */}
            <label className="flex flex-col">
              <span className="font-medium text-gray-700">City</span>
              <input
                name="city"
                value={form.city}
                onChange={handleChange}
                type="text"
                className="mt-2 p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-300"
                placeholder="Lahore"
              />
            </label>

            {/* Age */}
            <label className="flex flex-col">
              <span className="font-medium text-gray-700">Age</span>
              <input
                name="age"
                value={form.age}
                onChange={handleChange}
                type="number"
                min="1"
                max="120"
                required
                className="mt-2 p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-300"
                placeholder="30"
              />
            </label>

            {/* Gender */}
            <label className="flex flex-col">
              <span className="font-medium text-gray-700">Gender</span>
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                className="mt-2 p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-300"
              >
                <option value="male">male</option>
                <option value="female">female</option>
                <option value="saad">saad</option>
              </select>
            </label>

            {/* Height */}
            <label className="flex flex-col">
              <span className="font-medium text-gray-700">Height (meters)</span>
              <input
                name="height"
                value={form.height}
                onChange={handleChange}
                type="number"
                step="0.01"
                min="0"
                className="mt-2 p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-300"
                placeholder="1.75"
              />
            </label>

            {/* Weight */}
            <label className="flex flex-col">
              <span className="font-medium text-gray-700">Weight (kg)</span>
              <input
                name="weight"
                value={form.weight}
                onChange={handleChange}
                type="number"
                step="0.1"
                min="0"
                className="mt-2 p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-300"
                placeholder="70.5"
              />
            </label>

            {/* Verdict */}
            <label className="flex flex-col md:col-span-2">
              <span className="font-medium text-gray-700">Verdict</span>
              <select
                name="verdict"
                value={form.verdict}
                onChange={handleChange}
                className="mt-2 p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-300"
              >
                <option>Obese</option>
                <option>Normal</option>
                <option>Overweight</option>
                <option>Underweight</option>
              </select>
            </label>

            {/* Submit */}
            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="px-6 py-3 bg-purple-600 text-white rounded-lg font-bold hover:bg-purple-700 transition"
              >
                Save Patient
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  )
}

import React from 'react'

function Navbar() {
  return (
    <>
      <div className="flex justify-between items-center px-10 bg-yellow-400 text-gray-900 h-20 shadow-md">
        <div className="font-extrabold text-3xl tracking-wide">
          Patient Management System
        </div>
        <div className="flex space-x-6 text-lg font-medium">
          <button className="hover:text-white hover:bg-yellow-500 px-3 py-1 rounded-md transition">View</button>
          <button className="hover:text-white hover:bg-yellow-500 px-3 py-1 rounded-md transition">Edit</button>
          <button className="hover:text-white hover:bg-yellow-500 px-3 py-1 rounded-md transition">Retrieve</button>
          <button className="hover:text-white hover:bg-yellow-500 px-3 py-1 rounded-md transition">Delete</button>
          <button className="hover:text-white hover:bg-yellow-500 px-3 py-1 rounded-md transition">Create</button>
        </div>
      </div>
    </>
  )
}

export default Navbar
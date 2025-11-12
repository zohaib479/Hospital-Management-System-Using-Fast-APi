'use client';
import Navbar from '@/components/Navbar'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'
import { UserPlus, Users, Edit, Trash2, Search } from 'lucide-react'

function Page() {
  const router = useRouter()
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-indigo-50 to-blue-100 flex flex-col items-center justify-center p-10">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-purple-700 drop-shadow-sm">
            Welcome to the Patient Management Portal
          </h1>
          <p className="text-gray-600 mt-3 text-lg">
            Manage patient records, update details, and ensure smooth healthcare management.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-5xl">
          <div
            onClick={() => router.push('/create')}
            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition cursor-pointer"
          >
            <UserPlus className="text-purple-600 w-10 h-10 mb-4" />
            <h2 className="text-xl font-bold mb-2 text-gray-800">Add New Patient</h2>
            <p className="text-gray-600">Register a new patient in the system with essential details.</p>
          </div>
        

          {/* Card 2 */}
          <div onClick={() => router.push('/view')} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition">
            <Users className="text-blue-600 w-10 h-10 mb-4" />
            <h2 className="text-xl font-bold mb-2 text-gray-800">View All Patients</h2>
            <p className="text-gray-600">Browse and search patient records easily.</p>
          </div>

          {/* Card 3 */}
          <div onClick={() => router.push('/edit')} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition">
            <Edit className="text-green-600 w-10 h-10 mb-4" />
            <h2 className="text-xl font-bold mb-2 text-gray-800">Edit Information</h2>
            <p className="text-gray-600">Update patient data and medical information.</p>
          </div>

          {/* Card 4 */}
          <div onClick={() => router.push('/delete')} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition">
            <Trash2 className="text-red-600 w-10 h-10 mb-4" />
            <h2 className="text-xl font-bold mb-2 text-gray-800">Delete Record</h2>
            <p className="text-gray-600">Remove outdated or duplicate patient records safely.</p>
          </div>

          {/* Card 5 */}
          <div onClick={() => router.push('/retrieve')} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition">
            <Search className="text-yellow-500 w-10 h-10 mb-4" />
            <h2 className="text-xl font-bold mb-2 text-gray-800">Retrieve Data</h2>
            <p className="text-gray-600">Quickly retrieve patient information using ID or name.</p>
          </div>
        </div>

        <div className="mt-10">
          <Image
            src="/hospital_illustration.png"
            alt="Hospital Illustration"
            width={600}
            height={400}
            className="rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </>
  )
}

export default Page

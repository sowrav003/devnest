import React from 'react'

export const page = async ({ params }) => {
    const { id } = await params;
    console.log("Category ID:", id); 
  return (
    <div className="min-h-screen bg-white py-20">
      <h1 className="text-3xl font-bold text-gray-800">Category Page</h1>
      <p className="mt-4 text-gray-600">This is the category page for ID: {id}</p>
    </div>
  )
}

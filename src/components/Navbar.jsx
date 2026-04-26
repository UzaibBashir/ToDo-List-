import React from 'react'

const Navbar = () => {
  return (
    <div className="rounded-t-md bg-green-950/80 p-3 sm:p-4">
        <span className="text-4xl font-semibold text-yellow-300 text-shadow-2xs text-shadow-white sm:text-6xl md:text-7xl">ToDo List</span>
        <br />
        <span className="mt-1 inline-block text-sm text-yellow-200 text-shadow-xs text-shadow-black sm:text-base md:text-xl">developed by: Uzaib</span>
    </div>
  )
}

export default Navbar

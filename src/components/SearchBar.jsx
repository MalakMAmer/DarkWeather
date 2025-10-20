import React from 'react'

function SearchBar({ value, onChange }) {
  return (
    <div>
      <input type="text"
      value={value}
      onChange={onChange} 
      placeholder='Search for your City..' className='bg-gradient-to-r from-[var(--cyan-bg)] to-[var(--gray-cyan)]/30 px-5 py-4 rounded-lg text-white placeholder-blue-50/70 focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)] border-2 border-[var(--accent-cyan)] lg:border-0'/>
    </div>
  )
}

export default SearchBar
import React from 'react'

function Filter({ filters, setFilters }) {
  return (
    <div className='bg-gradient-to-r from-[var(--cyan-bg)] via-[var(--gray-cyan)]/30 to-[var(--cyan-bg)]/50 px-8 py-4 lg:py-2 rounded-lg flex flex-col lg:flex-row justify-start items-start lg:justify-center lg:items-center gap-2 lg:gap-0 z-20 border-2 border-[var(--accent-cyan)] lg:border-0'>
      <h3 className='text-lg pr-5 text-blue-50'>Filters:</h3>

      {/* Category Filter */}
      <select
        value={filters.category}
        onChange={(e) => setFilters({ ...filters, category: e.target.value })}
        className='bg-[var(--gray-cyan-darkest)] py-3 px-2 rounded-md border border-[var(--gray-100)]/40 text-[var(--gray-100)]/95 mx-3 focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)]'
      >
        <option value="">Sort by</option>
        <option value="coldest">Coldest</option>
        <option value="hottest">Hottest</option>
        <option value="driest">Driest</option>
        <option value="moderate">Moderate</option>
      </select>

      {/* Temperature Range Filter */}
      <select
        value={filters.tempRange}
        onChange={(e) => setFilters({ ...filters, tempRange: e.target.value })}
        className='bg-[var(--gray-cyan-darkest)] py-3 px-2 rounded-md border border-[var(--gray-100)]/40 text-[var(--gray-100)]/95 mx-3 focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)]'
      >
        <option value="">All Temperatures</option>
        <option value="10-20">10°C - 20°C</option>
        <option value="-10-20">-10°C - -20°C</option>
        <option value=">20">Higher than 20°C</option>
        <option value="<-20">Lower than -20°C</option>
      </select>

      {/* Condition Filter */}
      <select
        value={filters.condition}
        onChange={(e) => setFilters({ ...filters, condition: e.target.value })}
        className='bg-[var(--gray-cyan-darkest)] py-3 px-2 rounded-md border border-[var(--gray-100)]/40 text-[var(--gray-100)]/95 mx-3 focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)]'
      >
        <option value="">All Conditions</option>
        <option value="rainy">Rainy</option>
        <option value="windy">Windy</option>
        <option value="sunny">Sunny</option>
        <option value="cloudy">Cloudy</option>
      </select>
    </div>
  )
}

export default Filter
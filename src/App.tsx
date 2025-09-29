import React, { useState } from 'react'
import { motion } from 'framer-motion'

type Result = { child: string; info: string }

export default function App() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Result[]>([])

  const handleSubmit = () => {
    // MOCK: replace with fetch to backend later
    setResults([
      { child: 'Rahul Kumar', info: 'Due for DTP Vaccine, allergic to peanuts' },
      { child: 'Aditi Singh', info: 'Asthmatic, requires flu shot update' }
    ])
  }

  return (
    <div className="page-root">
      <motion.h1
        className="page-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Orphanage Health Dashboard
      </motion.h1>

      <div className="search-row">
        <input
          type="text"
          placeholder="Ask about vaccines, allergies, or reports..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="text-input"
        />
        <button onClick={handleSubmit} className="primary-btn">
          Search
        </button>
      </div>

      <div className="results">
        {results.length === 0 ? (
          <p className="no-results">No results yet. Type a query above and click Search.</p>
        ) : (
          results.map((res, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="card"
            >
              <p className="card-title">{res.child}</p>
              <p className="card-sub">{res.info}</p>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}


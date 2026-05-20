// import { useState } from 'react'
import React from 'react';
import JobList from './components/JobList';
// import './App.css'

const App: React.FC = () => {
 

  return (
  <div style={{ fontFamily: 'system-ui', backgroundColor: '#f0f0f0', minHeight: '100vh', padding: '20px' }}>

<JobList />
  </div>
  )
}

export default App

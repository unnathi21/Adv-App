import React, { useState } from 'react'
import './Home.css'
import Header from '../../components/Header/Header'
import ExploreAdvices from '../../components/ExploreAdvices/ExploreAdvices'
import AdviceDisplay from '../../components/AdviceDisplay/AdviceDisplay'
import AppDownload from '../../components/AppDownload/AppDownload'

// ✅ Import Chatbot
import Chatbot from '../../components/Chatbot/Chatbot'

const Home = () => {
  const [category, setCategory] = useState("All");
  return (
    <div>
      <Header />
      <ExploreAdvices category={category} setCategory={setCategory} />
      <AdviceDisplay category={category} />
      <AppDownload />

      {/* ✅ Add chatbot here */}
      <Chatbot />
    </div>
  )
}

export default Home

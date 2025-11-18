import Card from "./Components/Card"
import SearchBar from "./Components/SearchBar"
import CarDetail from "./Components/CarDetail"
import "./App.css"
import { useState } from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

function AppContent() {
  const [searchTerm, setSearchTerm] = useState('')

  const allCards = [
    {
      title: "BMW",
      description: "BMW cars are described as luxury vehicles known for their sporty handling, powerful engines, and advanced technology",
      image: "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg"
    },
    {
      title: "AUDI",
      description: "Audi offers a wide range of cars, including sedans like the A4, A6, and A8 L, and SUVs like the Q3, Q5, Q7, and Q8",
      image: "https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg"
    },
    {
      title: "MERCEDES-BENZ",
      description: "Mercedes-Benz is known for its luxury vehicles that combine performance, comfort, and advanced technology",
      image: "https://images.pexels.com/photos/12266531/pexels-photo-12266531.jpeg"
    },
    {
      title: "LEXUS",
      description: "Lexus vehicles are known for their reliability, luxurious interiors, and smooth rides",
      image: "https://images.pexels.com/photos/12295344/pexels-photo-12295344.jpeg"
    },
    {
      title: "JAGUAR",
      description: "Jaguar is renowned for its stylish design, powerful performance, and luxurious features",
      image: "https://images.pexels.com/photos/192501/pexels-photo-192501.jpeg"
    },
    {
      title: "CADILLAC",
      description: "Cadillac is known for its bold design, advanced technology, and powerful performance",
      image: "https://images.pexels.com/photos/163553/auto-cadillac-oldtimer-classic-163553.jpeg"
    }
  ]

  const filteredCards = allCards.filter(card =>
    card.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    card.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <Routes>
      <Route path="/" element={
        <div className="app-container">
          <div className="luxury-header">
            <h1 className="luxury-title">LUXURY COLLECTION</h1>
            <p className="luxury-subtitle">Discover Excellence in Automotive Innovation</p>
            <SearchBar onSearch={setSearchTerm} />
          </div>

          <div className="cards-container">
            {filteredCards.length > 0 ? (
              filteredCards.map((card) => (
                <Card
                  key={card.title}
                  title={card.title}
                  description={card.description}
                  image={card.image}
                />
              ))
            ) : (
              <div className="no-results">
                <p>No luxury cars found matching "{searchTerm}"</p>
              </div>
            )}
          </div>
        </div>
      } />
      <Route path="/car/:carTitle" element={<CarDetail cars={allCards} />} />
    </Routes>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App

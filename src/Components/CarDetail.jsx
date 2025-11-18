import { useParams, useNavigate } from 'react-router-dom';
import './CarDetail.css';

function CarDetail({ cars }) {
  const { carTitle } = useParams();
  const navigate = useNavigate();

  const car = cars.find(c => c.title.toLowerCase() === carTitle.toLowerCase());

  if (!car) {
    return (
      <div className="detail-container">
        <div className="error-page">
          <p>Car not found</p>
          <button className="back-btn" onClick={() => navigate('/')}>Back to Collection</button>
        </div>
      </div>
    );
  }

  const carSpecs = {
    'BMW': {
      engine: '3.0L Twin-Turbocharged I6',
      horsepower: '382 hp',
      topSpeed: '250 km/h',
      acceleration: '4.6s (0-100 km/h)',
      transmission: '8-Speed Automatic',
      fuelType: 'Petrol',
      seating: '5 passengers',
      features: ['Adaptive LED Headlights', 'Premium Sound System', 'Panoramic Sunroof', 'Sport Suspension', 'Advanced Safety Suite']
    },
    'AUDI': {
      engine: '3.0L TFSI V6',
      horsepower: '354 hp',
      topSpeed: '240 km/h',
      acceleration: '5.1s (0-100 km/h)',
      transmission: '8-Speed Automatic',
      fuelType: 'Petrol',
      seating: '5 passengers',
      features: ['Matrix LED Headlights', 'Bang & Olufsen Sound System', 'Virtual Cockpit', 'Predictive Efficiency Assist', 'Top View Camera System']
    },
    'MERCEDES-BENZ': {
      engine: '3.0L Twin-Turbocharged I6',
      horsepower: '370 hp',
      topSpeed: '250 km/h',
      acceleration: '5.0s (0-100 km/h)',
      transmission: '9-Speed Automatic',
      fuelType: 'Petrol',
      seating: '5 passengers',
      features: ['MULTIBEAM LED Headlights', 'Burmester Premium Sound', 'Panoramic Roof', 'Air Body Control Suspension', 'Attention Assist']
    },
    'LEXUS': {
      engine: '3.5L V6',
      horsepower: '280 hp',
      topSpeed: '220 km/h',
      acceleration: '8.0s (0-100 km/h)',
      transmission: '8-Speed Automatic',
      fuelType: 'Hybrid',
      seating: '5 passengers',
      features: ['LED Headlights', 'Mark Levinson Premium Surround Sound', 'Power Panoramic Moon Roof', 'Adaptive Variable Suspension', 'Pre-Collision System']
    },
    'JAGUAR': {
      engine: '3.0L Supercharged V6',
      horsepower: '395 hp',
      topSpeed: '250 km/h',
      acceleration: '5.3s (0-100 km/h)',
      transmission: '8-Speed Automatic',
      fuelType: 'Petrol',
      seating: '5 passengers',
      features: ['LED Dynamic Headlights', 'Meridian Surround Sound', 'Panoramic Glass Roof', 'Adaptive Dynamics', 'Surround Camera System']
    },
    'CADILLAC': {
      engine: '3.6L V6',
      horsepower: '310 hp',
      topSpeed: '230 km/h',
      acceleration: '7.5s (0-100 km/h)',
      transmission: '8-Speed Automatic',
      fuelType: 'Petrol',
      seating: '5 passengers',
      features: ['LED Headlights', 'Bose Premium Sound System', 'Panoramic Sunroof', 'Magnetic Ride Control', 'Ultrasonic Rear Parking Assist']
    }
  };

  const specs = carSpecs[car.title] || {};

  return (
    <div className="detail-container">
      <div className="detail-header">
        <button className="back-btn" onClick={() => navigate('/')}>← Back</button>
      </div>

      <div className="detail-content">
        <div className="detail-image-section">
          <div className="detail-image-wrapper">
            <img src={car.image} alt={car.title} className="detail-image" />
            <div className="image-overlay"></div>
          </div>
        </div>

        <div className="detail-info-section">
          <h1 className="detail-title">{car.title}</h1>
          <div className="detail-underline"></div>
          
          <p className="detail-description">{car.description}</p>

          <div className="specs-section">
            <h2 className="specs-title">Performance Specifications</h2>
            <div className="specs-grid">
              <div className="spec-item">
                <div className="spec-label">Engine</div>
                <div className="spec-value">{specs.engine}</div>
              </div>
              <div className="spec-item">
                <div className="spec-label">Horsepower</div>
                <div className="spec-value">{specs.horsepower}</div>
              </div>
              <div className="spec-item">
                <div className="spec-label">Top Speed</div>
                <div className="spec-value">{specs.topSpeed}</div>
              </div>
              <div className="spec-item">
                <div className="spec-label">0-100 km/h</div>
                <div className="spec-value">{specs.acceleration}</div>
              </div>
              <div className="spec-item">
                <div className="spec-label">Transmission</div>
                <div className="spec-value">{specs.transmission}</div>
              </div>
              <div className="spec-item">
                <div className="spec-label">Fuel Type</div>
                <div className="spec-value">{specs.fuelType}</div>
              </div>
              <div className="spec-item">
                <div className="spec-label">Seating</div>
                <div className="spec-value">{specs.seating}</div>
              </div>
              <div className="spec-item">
                <div className="spec-label">Weight</div>
                <div className="spec-value">1,600 - 1,800 kg</div>
              </div>
            </div>
          </div>

          <div className="features-section">
            <h2 className="features-title">Premium Features</h2>
            <div className="features-list">
              {specs.features && specs.features.map((feature, index) => (
                <div key={index} className="feature-item">
                  <span className="feature-icon">✓</span>
                  <span className="feature-text">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="detail-actions">
            <button className="cta-button">Request Test Drive</button>
            <button className="cta-button-secondary">Learn More</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CarDetail;
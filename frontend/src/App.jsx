import { BrowserRouter as Router, Routes, Route } from 'react-router';
import NewTrip from './pages/NewTrip';
import TripDetails from './pages/TripDetails';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <Routes>
          {/* Default Route Form Page */}
          <Route path="/" element={<NewTrip />} />
          {/* Dynamic ID Route Page */}
          <Route path="/trip/:id" element={<TripDetails />} />
        </Routes>
      </div>
    </Router>
  );
}
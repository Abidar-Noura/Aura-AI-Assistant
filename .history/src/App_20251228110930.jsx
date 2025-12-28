import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Voice from './pages/Voice';
import Tasks from './pages/Tasks';
import Settings from './pages/Settings';
import './App.css';
import Navigation from './components/Navigation';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Voice />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
        
        {/* هنا غنزيدو Navigation من بعد */}
      </div>
    </Router>
  );
}

export default App;
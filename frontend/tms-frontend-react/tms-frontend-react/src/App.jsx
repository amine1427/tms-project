import { Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import Home from './pages/Home';
import Missions from './pages/Missions';
import Drivers from './pages/Drivers';
import Vehicles from './pages/Vehicles';

export default function App() {
    return (
        <div className="container">
            <Nav />
            <div style={{height: 16}} />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/missions" element={<Missions />} />
                <Route path="/drivers" element={<Drivers />} />
                <Route path="/vehicles" element={<Vehicles />} />
            </Routes>
        </div>
    );
}

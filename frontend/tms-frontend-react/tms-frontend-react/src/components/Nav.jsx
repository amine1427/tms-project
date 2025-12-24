import { NavLink } from 'react-router-dom';

export default function Nav() {
    const linkStyle = ({ isActive }) => ({
        padding: '8px 10px',
        borderRadius: 10,
        border: '1px solid rgba(255,255,255,0.14)',
        background: isActive ? 'rgba(99,102,241,0.35)' : 'rgba(255,255,255,0.06)',
    });

    return (
        <div className="nav">
            <div>
                <div style={{fontWeight: 700}}>TMS Dashboard</div>
                <div className="small" style={{opacity: 0.7}}>Gestion Transport • Fleet • Missions</div>
            </div>
            <div className="navlinks">
                <NavLink to="/" style={linkStyle} end>Accueil</NavLink>
                <NavLink to="/missions" style={linkStyle}>Missions</NavLink>
                <NavLink to="/drivers" style={linkStyle}>Drivers</NavLink>
                <NavLink to="/vehicles" style={linkStyle}>Vehicles</NavLink>
            </div>
        </div>
    );
}

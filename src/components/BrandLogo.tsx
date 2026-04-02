import { Link } from 'react-router-dom';
import roompiLogo from '../assets/roompi-logo-app.png';
import { routes } from '../lib/routes';

export function BrandLogo() {
  return (
    <Link to={routes.home} className="logo">
      <img
        src={roompiLogo}
        alt="Roompi logo"
        style={{ width: '34px', height: '34px', objectFit: 'contain', flexShrink: 0, display: 'block' }}
      />
      <span>Roompi-Hub</span>
    </Link>
  );
}

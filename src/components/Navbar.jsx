import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <div className="navbar">
      <h2>DEV@Deakin</h2>
      <div>
        <NavLink to="/">Find Question</NavLink> 
        <NavLink to="/new">New Post</NavLink>
      </div>
    </div>
  );
}

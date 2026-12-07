
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        Note<span>X</span>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#notes">My Notes</a>
      </div>

      <div className="user-profile">
        <div className="avatar">R</div>
        <span>Student</span>
      </div>
    </nav>
  );
}

export default Navbar;

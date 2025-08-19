export default function Navbar() {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderRadius: '40px',
    //   background: 'rgba(0, 0, 0, 0.3)',
      margin: '40px auto',
      padding: '16px 48px', 
      width: '100%',
      maxWidth: '1200px',
      position: 'relative',
      zIndex: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',   // semi-transparent light
      backdropFilter: 'blur(10px)',                   // blur behind navbar
      WebkitBackdropFilter: 'blur(10px)',             // for Safari support
      border: '1px solid rgba(255, 255, 255, 0.3)',  // subtle border to enhance effect
      boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
    }}>
      <div style={{display:'flex', alignItems: 'center'}}>
        {/* Logo as text for now. Replace with SVG if needed */}
        <span style={{fontSize: '2.5rem', fontWeight:600, marginRight: '12px'}} role="img" aria-label="logo"></span>
        <span style={{fontWeight:'bold', fontSize:'1.6rem', color:'white'}}>D-Identity Voter Verification</span>
      </div>
      <div>
        <a href="#" style={{
          textDecoration: 'none',
          color: 'white',
          fontWeight: 'bold',
          marginRight: '32px',
          fontSize:'1.05rem'
        }}>Home</a>
        <a href="#" style={{
          textDecoration: 'none',
          color: 'white',
          fontWeight:'bold',
          fontSize:'1.05rem'
        }}>Docs</a>
      </div>
    </nav>
  );
}

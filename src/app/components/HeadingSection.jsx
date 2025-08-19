export default function HeadingSection() {
  return (
    <div style={{textAlign:'center', margin:'48px 0 32px 0', zIndex:2, position: 'relative'}}>
      <h1 style={{
        fontSize: '2.5rem',
        fontWeight:'bold',
        color:'white',
        margin: '8% 0 20px 0',
        lineHeight: 1.1
      }}>Silk touch is a good enhancement, Steve!</h1>
      <div>
        <button style={{
             background: 'rgba(255, 255, 255, 0.3)',  // translucent white
              border: '1px solid rgba(255, 255, 255, 0.5)',
              backdropFilter: 'blur(8px)',              // blur behind button
              WebkitBackdropFilter: 'blur(8px)',  
          padding: '16px 38px',
          borderRadius: '40px',
          fontSize: '1.2rem',
          fontWeight: 'bold',
          color: '#222',
          background: '#fff',
         
          marginRight: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.10)',
          cursor: 'pointer'
        }}>Get Started</button>
        <button style={{
         padding: '16px 38px',
  borderRadius: '40px',
  fontSize: '1.2rem',
  fontWeight: 'bold',
  color: '#fff',
  background: 'rgba(245, 245, 246, 0.4)',     // translucent bluish
  border: '1px solid rgba(255, 255, 255, 0.4)',
  backdropFilter: 'blur(8px)',
  WebkitBackdropFilter: 'blur(8px)',
  cursor: 'pointer',
        }}>Learn More</button>
      </div>
    </div>
  );
}

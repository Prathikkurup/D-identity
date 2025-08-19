"use client"

import Beams from './components/Beams.jsx';
import Navbar from './components/Navbar.jsx';
import { useState } from 'react'; 
import HeadingSection from './components/HeadingSection.jsx';

export default function Home() {
  const [aadhaar, setAadhaar] = useState('');
  const [voterID, setVoterID] = useState('');
  const [address, setAddress] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);

  const handleVerify = () => {
    setVerificationResult({
      confidenceScore: 92,
      status: 'Verification Successful - No duplicates found',
    });
  };

  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <div style={{ 
        position: 'absolute', 
        top: 0, left: 0, right: 0, bottom: 0, 
        zIndex: 0, 
        pointerEvents: 'none' 
      }}>
        <Beams
          beamWidth={0.5}
          beamHeight={30}
          beamNumber={20}
          lightColor="#2cb593ff"
          speed={8}
          noiseIntensity={1.75}
          scale={0.26}
          rotation={30}
        />
      </div>
      <Navbar />

      <HeadingSection />
      <div style={{ position: 'relative', zIndex: 1, padding: '20px',maxWidth: '800px', margin: 'auto'}}>
       
           
        
        <label>Aadhaar Number:</label>
        <input 
          type="text"
          value={aadhaar}
          onChange={(e) => setAadhaar(e.target.value)}
          placeholder="Enter Aadhaar Number"
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
        />

        <label>Voter ID:</label>
        <input 
          type="text"
          value={voterID}
          onChange={(e) => setVoterID(e.target.value)}
          placeholder="Enter Voter ID"
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
        />

        <label>Address:</label>
        <input 
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter Address"
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
        />

        <button 
        
          onClick={handleVerify}
          style={{ padding: '16px 38px',
  borderRadius: '40px',
  fontSize: '1.2rem',
  fontWeight: 'bold',
  color: '#f7f4f4ff',
  background: 'rgba(8, 8, 9, 0.4)',     // translucent bluish
  border: '1px solid rgba(2, 246, 27, 0.4)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
  cursor: 'pointer', }}
        >
          Verify
        </button>

        {verificationResult && (
          <div style={{ marginTop: '20px', padding: '15px', border: '1px solid green', borderRadius: '5px' }}>
            <h3>Verification Result:</h3>
            <p>Status: {verificationResult.status}</p>
            <p>Confidence Score: {verificationResult.confidenceScore}%</p>
          </div>
        )}
      </div>
    </div>
  );
}

import React from 'react';
import { GoogleLogin } from '@react-oauth/google';
import {jwtDecode} from 'jwt-decode';
import { useAuth } from '../AuthContext';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Fingerprint } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSuccess = (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential);
    login({
      name: decoded.name,
      email: decoded.email,
      picture: decoded.picture
    });
    navigate('/');
  };

  const handleError = () => {
    console.error('Login Failed');
  };

  return (
    <div style={{
      width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column',
      justifyContent: 'center', alignItems: 'center', position: 'relative', overflow: 'hidden'
    }}>
      {/* Background elements */}
      <div className="boot-grid" style={{ animationDuration: '40s' }}></div>
      <div className="boot-scanline"></div>

      <div className="glass glass-3d" style={{
        padding: '50px 40px', width: '420px', display: 'flex', flexDirection: 'column',
        alignItems: 'center', zIndex: 10, textAlign: 'center'
      }}>
        <div style={{
          width: '64px', height: '64px', borderRadius: '50%',
          background: 'var(--electric-dim)', border: '1px solid var(--electric-border)',
          display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '24px',
          boxShadow: 'var(--shadow-electric)'
        }}>
          <Fingerprint size={32} style={{ color: 'var(--electric-bright)' }} />
        </div>
        
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', color: 'var(--text-heading)', marginBottom: '8px', letterSpacing: '1px' }}>
          STADIUM FLOW
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '32px', letterSpacing: '0.5px' }}>
          AUTHENTICATION REQUIRED // ORBITAL SECURE
        </p>

        <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          <GoogleLogin
            onSuccess={handleSuccess}
            onError={handleError}
            theme="filled_black"
            shape="rectangular"
            size="large"
            width="320px"
          />
        </div>

        <div style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          fontSize: '10px', color: 'var(--sunset)', textTransform: 'uppercase', letterSpacing: '1px'
        }}>
          <ShieldAlert size={12} />
          <span>Restricted Node Access</span>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: '24px', fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '0.8px', textAlign: 'center' }}>
        &copy; {new Date().getFullYear()} Stadium Flow. All rights reserved.
      </div>
    </div>
  );
}

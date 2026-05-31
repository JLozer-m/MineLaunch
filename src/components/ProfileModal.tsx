import React, { useState } from 'react';
import { Camera, Mail, Phone, User, Shield, Save, X, Unlink } from 'lucide-react';

interface ProfileModalProps {
  onClose: () => void;
  userProfile: { pseudo: string; avatar: string };
  onUpdateProfile: (profile: { pseudo: string; avatar: string }) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ onClose, userProfile, onUpdateProfile }) => {
  const [pseudo, setPseudo] = useState(userProfile.pseudo);
  const [avatar, setAvatar] = useState(userProfile.avatar);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('dwayne.tatum@example.com');
  const [microsoftLinked, setMicrosoftLinked] = useState(true);
  const [googleLinked, setGoogleLinked] = useState(true);

  const handleSave = () => {
    onUpdateProfile({ pseudo, avatar });
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0,0,0,0.4)',
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
      zIndex: 2000,
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      paddingTop: '60px',
      animation: 'fade-in 0.2s ease-out'
    }}>
      <div style={{
        backgroundColor: 'var(--bg-dashboard)',
        borderRadius: '24px',
        width: '90%',
        maxWidth: '850px',
        maxHeight: '90vh',
        overflowY: 'auto',
        position: 'relative',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
        border: '1px solid rgba(255,255,255,0.1)',
        padding: '40px',
        display: 'flex',
        flexDirection: 'column',
        gap: '30px'
      }}>
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '35px',
            right: '35px',
            width: '40px',
            height: '40px',
            borderRadius: '20px',
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(0,0,0,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s',
            boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
            color: 'var(--text-secondary)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#FFF0EE';
            e.currentTarget.style.color = 'var(--color-coral)';
            e.currentTarget.style.borderColor = 'rgba(224, 83, 60, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#FFFFFF';
            e.currentTarget.style.color = 'var(--text-secondary)';
            e.currentTarget.style.borderColor = 'rgba(0,0,0,0.1)';
          }}
        >
          <X size={20} />
        </button>

        {/* Title Row */}
        <div style={{ marginTop: '-5px' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '4px', display: 'flex', alignItems: 'center', height: '40px' }}>
            Profile Settings
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Manage your personal information and linked accounts.
          </p>
        </div>

        {/* Main Content Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '30px' }}>
          
          {/* Left Column: Personal Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            
            {/* Avatar Section */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', backgroundColor: '#FFFFFF', padding: '24px', borderRadius: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.04)' }}>
              <div style={{ position: 'relative', width: '100px', height: '100px' }}>
                <img 
                  src={avatar} 
                  alt="Profile" 
                  style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', border: '3px solid #FFFFFF', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}
                />
                <button 
                  onClick={() => {
                    const newUrl = prompt('Enter new image URL:');
                    if (newUrl) setAvatar(newUrl);
                  }}
                  style={{ position: 'absolute', bottom: '0', right: '0', width: '32px', height: '32px', borderRadius: '16px', backgroundColor: 'var(--color-coral)', border: '2px solid #FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', cursor: 'pointer', transition: 'transform 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  title="Change Avatar"
                >
                  <Camera size={16} />
                </button>
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '4px' }}>Profile Picture</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>JPG, GIF or PNG. Max size of 5MB.</p>
              </div>
            </div>

            {/* Form Section */}
            <div style={{ backgroundColor: '#FFFFFF', padding: '30px', borderRadius: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '5px' }}>Personal Details</h3>
              
              {/* Input Group: Pseudo */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px' }}>Pseudo</label>
                <div style={{ position: 'relative' }}>
                  <User size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input 
                    type="text" 
                    value={pseudo}
                    onChange={(e) => setPseudo(e.target.value)}
                    style={{ width: '100%', height: '48px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)', padding: '0 16px 0 45px', fontSize: '0.95rem', fontFamily: 'var(--font-primary)', outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box' }}
                    onFocus={(e) => e.currentTarget.style.borderColor = 'var(--color-coral)'}
                    onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(0,0,0,0.1)'}
                  />
                </div>
              </div>

              {/* Input Group: Email */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px' }}>Email Address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ width: '100%', height: '48px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)', padding: '0 16px 0 45px', fontSize: '0.95rem', fontFamily: 'var(--font-primary)', outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box' }}
                    onFocus={(e) => e.currentTarget.style.borderColor = 'var(--color-coral)'}
                    onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(0,0,0,0.1)'}
                  />
                </div>
              </div>

              {/* Input Group: Phone */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px' }}>Phone Number</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input 
                    type="tel" 
                    placeholder="+1 (555) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={{ width: '100%', height: '48px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)', padding: '0 16px 0 45px', fontSize: '0.95rem', fontFamily: 'var(--font-primary)', outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box' }}
                    onFocus={(e) => e.currentTarget.style.borderColor = 'var(--color-coral)'}
                    onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(0,0,0,0.1)'}
                  />
                </div>
              </div>

              <button 
                onClick={handleSave}
                style={{ marginTop: '10px', height: '48px', backgroundColor: 'var(--color-coral)', color: '#FFFFFF', border: 'none', borderRadius: '12px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', transition: 'background-color 0.2s' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E0533C'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--color-coral)'}
              >
                <Save size={18} />
                Save Changes
              </button>

            </div>
          </div>

          {/* Right Column: Linked Accounts & Security */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            
            <div style={{ backgroundColor: '#FFFFFF', padding: '30px', borderRadius: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '5px' }}>Linked Accounts</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '-15px' }}>These accounts are successfully connected.</p>

              {/* Microsoft / Mojang Status */}
              {microsoftLinked && (
                <div style={{ width: '100%', backgroundColor: '#F8F9FA', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {/* Simple Windows/Microsoft Logo SVG */}
                    <svg width="20" height="20" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 0H0V10H10V0Z" fill="#F25022"/>
                      <path d="M21 0H11V10H21V0Z" fill="#7FBA00"/>
                      <path d="M10 11H0V21H10V11Z" fill="#00A4EF"/>
                      <path d="M21 11H11V21H21V11Z" fill="#FFB900"/>
                    </svg>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)' }}>Microsoft</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Connected</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setMicrosoftLinked(false)}
                    style={{ width: '32px', height: '32px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', cursor: 'pointer', transition: 'all 0.2s', color: 'var(--text-secondary)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#FFF0EE'; e.currentTarget.style.color = 'var(--color-coral)'; e.currentTarget.style.borderColor = 'rgba(224, 83, 60, 0.3)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#FFFFFF'; e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)'; }}
                    title="Unlink Microsoft Account"
                  >
                    <Unlink size={16} />
                  </button>
                </div>
              )}

              {/* Google Status */}
              {googleLinked && (
                <div style={{ width: '100%', backgroundColor: '#F8F9FA', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {/* Google G Logo SVG */}
                    <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)' }}>Google</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Connected</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setGoogleLinked(false)}
                    style={{ width: '32px', height: '32px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', cursor: 'pointer', transition: 'all 0.2s', color: 'var(--text-secondary)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#FFF0EE'; e.currentTarget.style.color = 'var(--color-coral)'; e.currentTarget.style.borderColor = 'rgba(224, 83, 60, 0.3)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#FFFFFF'; e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)'; }}
                    title="Unlink Google Account"
                  >
                    <Unlink size={16} />
                  </button>
                </div>
              )}
            </div>

            <div style={{ backgroundColor: '#FFF5F3', padding: '24px', borderRadius: '24px', border: '1px solid rgba(255, 99, 71, 0.2)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-coral)' }}>
                <Shield size={20} />
                <h4 style={{ fontWeight: 'bold', fontSize: '1rem', margin: 0 }}>Security</h4>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.4', margin: 0 }}>
                Your account is protected by 2FA. To change your password, please contact support.
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

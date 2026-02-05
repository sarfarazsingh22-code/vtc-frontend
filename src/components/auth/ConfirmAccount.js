import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { userAPI } from '../../services/api';
import './AuthForm.css';

const ConfirmAccount = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const token = searchParams.get('token');

  const handleConfirm = async () => {
    if (!confirmed) {
      setError('Please check the confirmation box');
      return;
    }

    if (!token) {
      setError('Invalid confirmation token');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await userAPI.confirm(token);
      setSuccess(true);
      setTimeout(() => navigate('/'), 2000);
    } catch (err) {
      setError(err.message || 'Confirmation failed');
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="auth-form-container">
        <div className="auth-form">
          <h2>Account Confirmation</h2>
          <div className="error-message">
            Invalid confirmation link
            <button onClick={() => navigate('/')} className="btn btn-primary" style={{ marginTop: '16px' }}>
              Go to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-form-container">
      <div className="auth-form">
        <h2>Confirm Your Email</h2>
        
        {success ? (
          <div className="success-message">
            Account confirmed successfully!
            <p style={{ marginTop: '8px' }}>Redirecting to login...</p>
          </div>
        ) : (
          <>
            {error && <div className="error-message">{error}</div>}
            
            <p style={{ marginBottom: '24px', color: '#666', lineHeight: '1.6' }}>
              Please confirm that you own this email address and want to activate your account.
            </p>

            <div className="checkbox-group" style={{ marginBottom: '24px' }}>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={confirmed}
                  onChange={(e) => setConfirmed(e.target.checked)}
                  style={{ marginRight: '10px', width: '18px', height: '18px', cursor: 'pointer' }}
                />
                <span style={{ fontSize: '14px', color: '#333' }}>
                  I confirm that this is my email address
                </span>
              </label>
            </div>

            <button
              onClick={handleConfirm}
              className="btn btn-primary"
              disabled={loading}
              style={{ width: '100%', marginBottom: '12px' }}
            >
              {loading ? 'Confirming...' : 'Confirm Email'}
            </button>

            <button
              onClick={() => navigate('/')}
              className="btn btn-secondary"
              style={{ width: '100%', background: '#f5f5f5', color: '#666' }}
            >
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ConfirmAccount;

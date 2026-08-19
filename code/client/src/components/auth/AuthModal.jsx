import React, { useState } from 'react';
import { Modal, Form, Button as BsButton } from 'react-bootstrap';
import { Button } from '../ui/Button';
import './AuthModal.css';

export const AuthModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Signing in with email: ${email}`);
    onClose();
  };

  return (
    <Modal show={isOpen} onHide={onClose} centered className="rounded-4">
      <Modal.Header closeButton className="border-0 pb-0">
        <Modal.Title className="w-100 text-center fw-bold fs-4 text-dark mt-2">
          Welcome to Zillow
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="px-4 pb-4">
        <p className="text-center text-muted small mb-4">
          Sign in or register to save your favorite homes.
        </p>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="authEmail">
            <Form.Label className="fw-semibold small text-dark">Email address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="py-2"
              required
            />
          </Form.Group>

          <Button type="submit" variant="primary" size="lg" className="w-100 mt-2">
            Continue
          </Button>
        </Form>

        <div className="d-flex align-items-center my-3">
          <hr className="flex-grow-1" />
          <span className="px-3 text-muted small">OR</span>
          <hr className="flex-grow-1" />
        </div>

        <BsButton 
          variant="outline-secondary" 
          className="w-100 py-2 d-flex align-items-center justify-content-center gap-2 fw-semibold text-dark"
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
          </svg>
          Continue with Google
        </BsButton>
      </Modal.Body>
    </Modal>
  );
};

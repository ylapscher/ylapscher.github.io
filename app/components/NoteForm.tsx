'use client';

import { useState, FormEvent } from 'react';
import { FORMSPREE_ENDPOINT } from '../lib/site';

type FormData = {
  name: string;
  email: string;
  message: string;
};

const FORM_ENDPOINT = FORMSPREE_ENDPOINT;

/** Short contact form inside the question panel. /contact has the no-JS one. */
export default function NoteForm({ onSent }: { onSent: () => void }) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [emailError, setEmailError] = useState<string>('');

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setEmailError('Email is required');
      return false;
    }
    if (!regex.test(email)) {
      setEmailError('Please enter a valid email address');
      return false;
    }
    setEmailError('');
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateEmail(formData.email)) {
      return;
    }

    // Check if all required fields are filled
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus('error');
      return;
    }

    setFormStatus('submitting');

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
      });
  
      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
    
        setTimeout(() => {
          setFormStatus('idle');
          onSent();
        }, 2000);
      } else {
        setFormStatus('error');
      }
    } catch (err) {
      setFormStatus('error');
    }
  };

  return (
    <form
      action={FORM_ENDPOINT}
      method="POST"
      onSubmit={handleSubmit}
      className="space-y-3"
    >
      <div>
        <label htmlFor="note-name" className="block text-sm font-medium mb-1">
          Name
        </label>
        <input
          type="text"
          id="note-name"
          name="name"
          required
          className="w-full px-3 py-2 border border-rule-hi bg-paper focus:ring-2 focus:ring-signal outline-none transition-shadow"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>

      <div>
        <label htmlFor="note-email" className="block text-sm font-medium mb-1">
          Email
        </label>
        <input
          type="email"
          id="note-email"
          name="_replyto"
          required
          className={`w-full px-3 py-2 rounded border ${
            emailError ? 'border-red-500' : 'border-rule-hi'
          } bg-paper focus:ring-2 focus:ring-signal outline-none transition-shadow`}
          value={formData.email}
          onChange={(e) => {
            setFormData({ ...formData, email: e.target.value });
            validateEmail(e.target.value);
          }}
          onBlur={(e) => validateEmail(e.target.value)}
        />
        {emailError && (
          <p className="mt-1 text-sm text-red-500">{emailError}</p>
        )}
      </div>

      <div>
        <label htmlFor="note-message" className="block text-sm font-medium mb-1">
          Message
        </label>
        <textarea
          id="note-message"
          name="message"
          required
          rows={3}
          className="w-full px-3 py-2 border border-rule-hi bg-paper focus:ring-2 focus:ring-signal outline-none transition-shadow resize-none"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        />
      </div>

      <button
        type="submit"
        disabled={formStatus === 'submitting'}
        className="w-full bg-signal text-white font-semibold py-2 px-4 rounded hover:brightness-110 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {formStatus === 'submitting' ? 'Sending...' : 'Send Message'}
      </button>

      {formStatus === 'success' && (
        <p className="text-green-600 dark:text-green-400 text-sm text-center">
          Thanks for reaching out!
        </p>
      )}

      {formStatus === 'error' && (
        <p className="text-red-600 dark:text-red-400 text-sm text-center">
          Failed to send message. Please try again.
        </p>
      )}
    </form>
  );
}

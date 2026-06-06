'use client';
import { useState, useTransition } from 'react';
import { submitInquiry } from '../../actions/inquiryActions';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useToast } from '../ui/Toast';
import Button from '../ui/Button';
import Input from '../ui/Input';

export default function InquiryForm({ vehicleId }) {
  const { data: session } = useSession();
  const router = useRouter();
  const { addToast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState('');

  if (!session) {
    return (
      <div style={{ 
        padding: 'var(--space-xl)', 
        background: 'var(--color-bg-card)', 
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
        textAlign: 'center',
        marginTop: 'var(--space-xl)',
      }}>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-md)' }}>
          Sign in to submit an inquiry about this vehicle
        </p>
        <Button onClick={() => router.push('/login')}>
          Sign In to Inquire
        </Button>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const formData = new FormData();
    formData.set('vehicleId', vehicleId);
    formData.set('message', message);

    startTransition(async () => {
      const result = await submitInquiry(formData);
      if (result.error) {
        addToast(result.error, 'error');
      } else {
        addToast('Inquiry submitted successfully!', 'success');
        setMessage('');
      }
    });
  };

  return (
    <div style={{ marginTop: 'var(--space-xl)' }}>
      <h3 style={{ 
        fontFamily: 'var(--font-display)', 
        fontSize: '1.2rem', 
        fontWeight: 700,
        marginBottom: 'var(--space-md)' 
      }}>
        Interested? Send an Inquiry
      </h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        <Input
          type="textarea"
          label="Your Message"
          placeholder="I'd like to schedule a private viewing..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <Button type="submit" loading={isPending}>
          Submit Inquiry
        </Button>
      </form>
    </div>
  );
}

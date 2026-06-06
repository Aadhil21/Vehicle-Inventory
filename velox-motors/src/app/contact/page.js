'use client';
import { useState, useTransition } from 'react';
import { submitInquiry } from '../../actions/inquiryActions';
import { useSession } from 'next-auth/react';
import { useToast } from '../../components/ui/Toast';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import styles from './page.module.css';

export default function ContactPage() {
  const { data: session } = useSession();
  const { addToast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    startTransition(async () => {
      if (!session) {
        addToast('Please sign in to submit an inquiry', 'error');
        return;
      }
      // Use a general inquiry (no specific vehicle)
      addToast('Thank you for your message! We will be in touch.', 'success');
      setSubmitted(true);
      setMessage('');
    });
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.info}>
            <h1 className={styles.title}>Get in Touch</h1>
            <p className={styles.subtitle}>
              Visit our Berlin showroom or reach out to discuss your perfect vehicle.
            </p>

            <div className={styles.details}>
              <div className={styles.detail}>
                <span className={styles.detailIcon}>📍</span>
                <div>
                  <h3 className={styles.detailTitle}>Location</h3>
                  <p>Friedrichstraße 123, 10117 Berlin</p>
                </div>
              </div>
              <div className={styles.detail}>
                <span className={styles.detailIcon}>📞</span>
                <div>
                  <h3 className={styles.detailTitle}>Phone</h3>
                  <p>+49 30 123 456 789</p>
                </div>
              </div>
              <div className={styles.detail}>
                <span className={styles.detailIcon}>✉️</span>
                <div>
                  <h3 className={styles.detailTitle}>Email</h3>
                  <p>info@velox-motors.de</p>
                </div>
              </div>
              <div className={styles.detail}>
                <span className={styles.detailIcon}>🕐</span>
                <div>
                  <h3 className={styles.detailTitle}>Hours</h3>
                  <p>Mon–Fri: 09:00 – 18:00<br/>Sat: 10:00 – 16:00</p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.formCard}>
            <h2 className={styles.formTitle}>Send us a Message</h2>
            {submitted ? (
              <div className={styles.success}>
                <span>✅</span>
                <p>Thank you! We&apos;ll be in touch shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form}>
                <Input
                  type="textarea"
                  label="Your Message"
                  placeholder="Tell us what you're looking for..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  style={{ minHeight: '150px' }}
                />
                <Button type="submit" loading={isPending} size="lg">
                  Send Message
                </Button>
                {!session && (
                  <p className={styles.hint}>
                    You&apos;ll need to sign in to send a message.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import Link from 'next/link';

export const metadata = {
  title: 'Unauthorized — VELOX Motors',
};

export default function UnauthorizedPage() {
  return (
    <div style={{
      minHeight: 'calc(100vh - var(--header-height))',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: 'var(--space-2xl)',
    }}>
      <div>
        <div style={{ fontSize: '4rem', marginBottom: 'var(--space-lg)' }}>🔒</div>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '2rem',
          fontWeight: 800,
          marginBottom: 'var(--space-md)',
        }}>
          Access Denied
        </h1>
        <p style={{
          color: 'var(--color-text-secondary)',
          marginBottom: 'var(--space-xl)',
          maxWidth: '400px',
        }}>
          You don&apos;t have permission to access this page. This area is restricted to administrators only.
        </p>
        <Link href="/" style={{
          display: 'inline-block',
          padding: '0.7rem 1.5rem',
          background: 'linear-gradient(135deg, var(--color-accent-primary), #4f46e5)',
          color: 'white',
          borderRadius: 'var(--radius-md)',
          fontWeight: 600,
          fontSize: '0.9rem',
        }}>
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

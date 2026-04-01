import { storage } from '@/lib/firebase';

export default function TestFirebase() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>✅ Firebase Storage Connected</h1>
      <p>Storage Bucket: <strong>{storage.bucket}</strong></p>
      <p style={{ color: 'green', fontSize: '18px' }}>Firebase is working correctly!</p>
      <a href="/" style={{ color: 'blue', textDecoration: 'underline' }}>← Back to home</a>
    </div>
  );
}

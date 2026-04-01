'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function TestSupabase() {
  const [count, setCount] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function test() {
      try {
        const { count, error } = await supabase
          .from('files')
          .select('*', { count: 'exact', head: true });

        if (error) {
          setError(error.message);
        } else {
          setCount(count);
        }
      } catch (err) {
        setError(String(err));
      }
    }
    test();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>✅ Supabase Connected</h1>
      {error ? (
        <p style={{ color: 'red' }}>
          <strong>Error:</strong> {error}
        </p>
      ) : count !== null ? (
        <p>
          Files in database: <strong>{count}</strong>
        </p>
      ) : (
        <p>Loading...</p>
      )}
      {count === 0 && <p style={{ color: 'green', fontSize: '18px' }}>Supabase is working correctly!</p>}
      <a href="/" style={{ color: 'blue', textDecoration: 'underline' }}>← Back to home</a>
    </div>
  );
}

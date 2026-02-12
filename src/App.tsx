import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { Experience } from './components/Experience';
import { RomanticSecret } from './lib/types';

export function App() {
  const [secret, setSecret] = useState<RomanticSecret | null>(null);

  return (
    <>
      {secret ? (
        <Experience 
          secret={secret} 
          onBack={() => setSecret(null)} 
        />
      ) : (
        <LandingPage onSecretDecoded={setSecret} />
      )}
    </>
  );
}

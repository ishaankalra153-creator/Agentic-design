import { useState } from 'react';
import { OTPInput } from '../../../src';

export default function Example() {
  const [code, setCode] = useState('');
  const [state, setState] = useState<'idle' | 'checking' | 'wrong' | 'ok'>('idle');
  const verify = (value: string) => {
    setState('checking');
    setTimeout(() => setState(value === '123456' ? 'ok' : 'wrong'), 700);
  };
  return (
    <OTPInput
      label="Verification code"
      value={code}
      onValueChange={(next) => { setCode(next); setState('idle'); }}
      onComplete={verify}
      readOnly={state === 'checking'}
      error={state === 'wrong' ? 'That code did not match. Try 123456.' : undefined}
      description={state === 'ok' ? 'Verified.' : state === 'checking' ? 'Checking the code' : 'Enter the 6 digits we emailed you.'}
    />
  );
}

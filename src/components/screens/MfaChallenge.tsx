import React, { useState } from 'react';
import { DEMO_MFA_CODE } from '../../rbac';
import { Btn } from '../ui';

export const MfaChallenge: React.FC<{
  userName: string;
  onVerified: () => void;
  onCancel: () => void;
}> = ({ userName, onVerified, onCancel }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.replace(/\s/g, '') === DEMO_MFA_CODE) {
      onVerified();
      return;
    }
    setError(true);
  };

  return (
    <form onSubmit={submit} className="bg-cream border border-line rounded-lg p-5 space-y-4">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brass-dark">Authenticator</p>
        <h3 className="font-display text-lg font-semibold mt-1">Confirm it’s you</h3>
        <p className="text-sm text-muted mt-1">
          {userName} has MFA switched on. Enter the six-digit demonstration code.
        </p>
      </div>
      <p className="text-xs bg-paper border border-line rounded-md px-3 py-2">
        Demo code: <span className="font-mono font-semibold">{DEMO_MFA_CODE}</span>
      </p>
      <label className="block">
        <span className="text-xs font-semibold text-muted">Code</span>
        <input
          autoFocus
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          value={code}
          onChange={(e) => {
            setCode(e.target.value.replace(/\D/g, '').slice(0, 6));
            setError(false);
          }}
          className="mt-1 w-full bg-paper border border-line rounded-md px-3 py-2 font-mono tracking-[0.3em] text-center text-lg"
        />
      </label>
      {error && <p className="text-xs text-alert">That code doesn’t match. Use {DEMO_MFA_CODE}.</p>}
      <div className="flex gap-2">
        <Btn variant="primary" type="submit">
          Continue
        </Btn>
        <Btn type="button" onClick={onCancel}>
          Back
        </Btn>
      </div>
    </form>
  );
};

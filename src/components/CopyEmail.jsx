import { useState } from 'react';

export default function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.getSelection()?.selectAllChildren(document.getElementById('email-text'));
    }
  };
  return (
    <div className="email-row">
      <a id="email-text" href={`mailto:${email}`} className="email">{email}</a>
      <button type="button" className="btn btn-ghost btn-small" onClick={copy} aria-live="polite">
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}

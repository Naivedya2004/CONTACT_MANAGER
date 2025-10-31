import { useState } from 'react';

export default function ContactForm({ onSubmit, initial }) {
  const [first_name, setFirst] = useState(initial?.first_name || '');
  const [last_name, setLast] = useState(initial?.last_name || '');
  const [email, setEmail] = useState(initial?.email || '');

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({ first_name, last_name, email });
    setFirst(''); setLast(''); setEmail('');
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
      <input placeholder="First name" value={first_name} onChange={e=>setFirst(e.target.value)} />
      <input placeholder="Last name" value={last_name} onChange={e=>setLast(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <button type="submit">{initial ? 'Update' : 'Add'}</button>
    </form>
  );
}

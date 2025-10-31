import { useState } from 'react';

export default function PhoneForm({ contactId, onSubmit }) {
  const [label, setLabel] = useState('mobile');
  const [number, setNumber] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({ contact: contactId, label, number });
    setNumber('');
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, marginTop: 8 }}>
      <select value={label} onChange={e=>setLabel(e.target.value)}>
        <option value="mobile">mobile</option>
        <option value="work">work</option>
        <option value="home">home</option>
      </select>
      <input placeholder="Number" value={number} onChange={e=>setNumber(e.target.value)} />
      <button type="submit">Add Phone</button>
    </form>
  );
}

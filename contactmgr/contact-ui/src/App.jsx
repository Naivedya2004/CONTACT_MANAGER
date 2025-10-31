import { useEffect, useState } from 'react';
import { api } from './api';
import ContactForm from './ContactForm';
import PhoneForm from './PhoneForm';

export default function App() {
  const [contacts, setContacts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  async function load() {
    try {
      setError('');
      const data = await api.listContacts();
      setContacts(data);
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function addContact(values) {
    await api.createContact(values);
    await load();
  }

  async function updateContact(id, values) {
    await api.updateContact(id, values);
    setEditing(null);
    await load();
  }

  async function removeContact(id) {
    await api.deleteContact(id);
    await load();
  }

  async function addPhone(values) {
    await api.createPhone(values);
    await load();
  }

  async function removePhone(id) {
    await api.deletePhone(id);
    await load();
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Contact Manager</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!editing && <ContactForm onSubmit={addContact} />}
      {editing && (
        <ContactForm
          initial={editing}
          onSubmit={(values) => updateContact(editing.id, values)}
        />
      )}

      {contacts.map(c => (
        <div key={c.id} style={{ border: '1px solid #ddd', padding: 12, marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <strong>{c.first_name} {c.last_name}</strong>
            <span>{c.email}</span>
          </div>

          <ul style={{ marginTop: 8 }}>
            {c.phones.map(p => (
              <li key={p.id} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{p.label}: {p.number}</span>
                <button onClick={() => removePhone(p.id)}>Delete phone</button>
              </li>
            ))}
          </ul>

          <PhoneForm contactId={c.id} onSubmit={addPhone} />

          <div style={{ marginTop: 8 }}>
            <button onClick={() => setEditing(c)}>Edit contact</button>
            <button onClick={() => removeContact(c.id)} style={{ marginLeft: 8 }}>Delete contact</button>
          </div>
        </div>
      ))}
    </div>
  );
}

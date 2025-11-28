import { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function AddCustomer() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/customers', form);
      navigate('/customers');
    } catch (err) {
      console.error(err);
      alert('Add failed');
    }
  };

  return (
    <div className="form">
      <h2>Add Customer</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
        <textarea placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
        <button className="btn" type="submit">Add</button>
      </form>
    </div>
  );
}

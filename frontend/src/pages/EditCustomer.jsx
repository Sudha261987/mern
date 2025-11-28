import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

export default function EditCustomer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState({ name: '', email: '', phone: '', address: '' });

  useEffect(() => { loadCustomer(); }, []);

  const loadCustomer = async () => {
    try {
      const res = await api.get(`/customers/${id}`);
      setCustomer(res.data);
    } catch (err) {
      console.error(err);
      alert('Load failed');
      navigate('/customers');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/customers/${id}`, customer);
      navigate('/customers');
    } catch (err) {
      console.error(err);
      alert('Update failed');
    }
  };

  return (
    <div className="form">
      <h2>Edit Customer</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" value={customer.name} onChange={e => setCustomer({ ...customer, name: e.target.value })} placeholder="Name" />
        <input type="email" value={customer.email} onChange={e => setCustomer({ ...customer, email: e.target.value })} placeholder="Email" />
        <input type="text" value={customer.phone} onChange={e => setCustomer({ ...customer, phone: e.target.value })} placeholder="Phone" />
        <textarea value={customer.address} onChange={e => setCustomer({ ...customer, address: e.target.value })} placeholder="Address" />
        <button className="btn" type="submit">Update</button>
      </form>
    </div>
  );
}

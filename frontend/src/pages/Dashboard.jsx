import { useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const navigate = useNavigate();

  const load = async () => {
    try {
      const res = await api.get('/customers');
      setCustomers(res.data);
    } catch (err) {
      console.error(err);
      // if unauthorized, redirect to login
      if (err.response?.status === 401) {
        navigate('/');
      }
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <div>
      <div className="header-row">
        <h1>Dashboard</h1>
        <div>
          <button className="btn" onClick={() => navigate('/customers')}>Manage Customers</button>
        </div>
      </div>
      <div>
        <h3>Recent Customers</h3>
        {customers.length === 0 && <p>No customers yet.</p>}
        <div>
          {customers.slice(0, 6).map(c => (
            <div key={c._id} style={{ padding: 8, borderBottom: '1px solid #eee' }}>
              <strong>{c.name}</strong> — {c.email}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

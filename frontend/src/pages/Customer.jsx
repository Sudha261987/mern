import { useEffect, useState } from 'react';
import api from '../services/api';
import { Link, useNavigate } from 'react-router-dom';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const navigate = useNavigate();

  const loadCustomers = async () => {
    try {
      const res = await api.get('/customers');
      setCustomers(res.data);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) navigate('/');
    }
  };

  useEffect(() => { loadCustomers(); }, []);

  const deleteCustomer = async (id) => {
    if (!window.confirm('Delete this customer?')) return;
    try {
      await api.delete(`/customers/${id}`);
      loadCustomers();
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  };

  return (
    <div>
      <div className="header-row">
        <h2>Customer List</h2>
        <Link to="/customers/add"><button className="btn">Add New Customer</button></Link>
      </div>

      <table className="table">
        <thead>
          <tr><th>Name</th><th>Email</th><th>Phone</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {customers.map(c => (
            <tr key={c._id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>
                <Link to={`/customers/edit/${c._id}`}><button className="btn">Edit</button></Link>
                <button className="btn" style={{ marginLeft: 8 }} onClick={() => deleteCustomer(c._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

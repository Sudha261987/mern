import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', res.data.username);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Invalid username or password');
    }
  };

  return (
    <div className="form" >
      <h2>Login</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input value={form.username} placeholder="Username" onChange={e => setForm({ ...form, username: e.target.value })} />
        <input type="password" value={form.password} placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />
        <br />
        <button className="btn" type="submit">Login</button>
      </form>
    </div>
  );
}

import { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [form, setForm] = useState({ nid: '', name: '', age: '', address: '', profession: '', email: '', password: '', role: 'CITIZEN' });
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post('/citizens/register', { ...form, latitude: 0, longitude: 0 });
      alert('Registered Successfully!');
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen py-10 bg-gray-100">
      <form onSubmit={handleRegister} className="p-8 bg-white shadow-md rounded w-96">
        <h2 className="mb-6 text-2xl font-bold text-center">Register</h2>
        <input className="w-full p-2 mb-2 border rounded" type="text" placeholder="NID" onChange={e => setForm({...form, nid: e.target.value})} required />
        <input className="w-full p-2 mb-2 border rounded" type="text" placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} required />
        <input className="w-full p-2 mb-2 border rounded" type="number" placeholder="Age" onChange={e => setForm({...form, age: e.target.value})} required />
        <input className="w-full p-2 mb-2 border rounded" type="text" placeholder="Address" onChange={e => setForm({...form, address: e.target.value})} required />
        <input className="w-full p-2 mb-2 border rounded" type="text" placeholder="Profession" onChange={e => setForm({...form, profession: e.target.value})} required />
        <input className="w-full p-2 mb-2 border rounded" type="email" placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} required />
        <input className="w-full p-2 mb-2 border rounded" type="password" placeholder="Password" onChange={e => setForm({...form, password: e.target.value})} required />
        <select className="w-full p-2 mb-4 border rounded" onChange={e => setForm({...form, role: e.target.value})}>
          <option value="CITIZEN">Citizen</option>
          <option value="COMPANY">Company</option>
          <option value="OFFICER">Officer</option>
        </select>
        <button className="w-full p-2 text-white bg-green-600 rounded">Register</button>
      </form>
    </div>
  );
}

export default Register;
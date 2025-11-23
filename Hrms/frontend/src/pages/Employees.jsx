import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Employees(){
  const [employees,setEmployees]=useState([]);
  const [form,setForm]=useState({ first_name:'', last_name:'', email:'', phone:'' });

  const load = async () => {
    const res = await api.get('/employees');
    setEmployees(res.data);
  };

  useEffect(()=>{ load(); }, []);

  const create = async (e) => {
    e.preventDefault();
    await api.post('/employees', form);
    setForm({ first_name:'', last_name:'', email:'', phone:'' });
    load();
  };

  const remove = async (id) => {
    await api.delete(`/employees/${id}`);
    load();
  };

  return (
    <div style={{ padding:20 }}>
      <h2>Employees</h2>
      <form onSubmit={create}>
        <input placeholder="First" value={form.first_name} onChange={e=>setForm({...form, first_name:e.target.value})} />
        <input placeholder="Last" value={form.last_name} onChange={e=>setForm({...form, last_name:e.target.value})} />
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
        <input placeholder="Phone" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} />
        <button type="submit">Add</button>
      </form>

      <ul>
        {employees.map(emp => (
          <li key={emp.id}>
            {emp.first_name} {emp.last_name} ({emp.email}) 
            <button onClick={()=>remove(emp.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

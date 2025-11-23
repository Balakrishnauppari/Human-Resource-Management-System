import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Teams(){
  const [teams,setTeams]=useState([]);
  const [form,setForm]=useState({ name:'', description:'' });

  const load = async () => {
    const res = await api.get('/teams');
    setTeams(res.data);
  };

  useEffect(()=>{ load(); }, []);

  const create = async (e) => {
    e.preventDefault();
    await api.post('/teams', form);
    setForm({ name:'', description:'' });
    load();
  };

  const remove = async (id) => {
    await api.delete(`/teams/${id}`);
    load();
  };

  return (
    <div style={{ padding:20 }}>
      <h2>Teams</h2>
      <form onSubmit={create}>
        <input placeholder="Team name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <input placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
        <button type="submit">Add Team</button>
      </form>

      <ul>
        {teams.map(t => (
          <li key={t.id}>
            {t.name} - {t.description}
            <button onClick={()=>remove(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

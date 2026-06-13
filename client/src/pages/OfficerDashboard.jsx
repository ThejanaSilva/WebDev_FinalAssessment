import { useState, useEffect } from 'react';
import api from '../api';

function OfficerDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [replies, setReplies] = useState({});

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await api.get('/complaints');
      setComplaints(res.data);
    } catch (e) { console.error(e); }
  };

  const submitReply = async (id) => {
    try {
      await api.put(`/complaints/${id}/reply`, { reply: replies[id] });
      alert('Replied successfully');
      fetchComplaints();
    } catch (e) { console.error(e); }
  };

  return (
    <div className="p-8">
      <h1 className="mb-6 text-3xl font-bold">Officer Dashboard</h1>
      <div className="p-4 bg-white rounded shadow">
        <h2 className="mb-4 text-xl font-semibold">Complaints</h2>
        {complaints.map(c => (
          <div key={c.id} className="p-4 mb-4 border rounded">
            <p><strong>Citizen {c.citizen?.name}:</strong> {c.content}</p>
            {c.reply ? (
              <p className="mt-2 text-green-600"><strong>Replied:</strong> {c.reply}</p>
            ) : (
              <div className="mt-2 flex gap-2">
                <input className="flex-1 p-2 border" type="text" placeholder="Type reply" onChange={e => setReplies({...replies, [c.id]: e.target.value})} />
                <button className="px-4 py-2 text-white bg-blue-500 rounded" onClick={() => submitReply(c.id)}>Reply</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default OfficerDashboard;
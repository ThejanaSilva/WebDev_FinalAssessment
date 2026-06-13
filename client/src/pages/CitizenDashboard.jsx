import { useState, useEffect } from 'react';
import api from '../api';

function CitizenDashboard() {
  const [qualifications, setQualifications] = useState('');
  const [file, setFile] = useState(null);
  const [complaint, setComplaint] = useState('');
  const nid = localStorage.getItem('nid');

  const updateQualifications = async () => {
    try {
      await api.put(`/citizens/${nid}`, { qualifications });
      alert('Qualifications updated!');
    } catch (e) { console.error(e); }
  };

  const uploadFile = async () => {
    if (!file) return alert('Select file');
    const formData = new FormData();
    formData.append('document', file);
    formData.append('type', 'CV');
    try {
      await api.put(`/citizens/${nid}/documents`, formData);
      alert('Document uploaded!');
    } catch (e) { console.error(e); }
  };

  const submitComplaint = async () => {
    try {
      const uid = localStorage.getItem('userId') || 1; // Simplification
      await api.post('/complaints', { content: complaint, citizenId: uid });
      alert('Complaint submitted!');
      setComplaint('');
    } catch (e) { console.error(e); }
  };

  const updateLocation = async () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      await api.post(`/citizens/${nid}/location`, { latitude: pos.coords.latitude, longitude: pos.coords.longitude });
      alert('Location updated!');
    });
  };

  return (
    <div className="p-8">
      <h1 className="mb-6 text-3xl font-bold">Citizen Dashboard (NID: {nid})</h1>
      
      <div className="p-4 mb-4 bg-white rounded shadow">
        <h2 className="text-xl font-semibold">Update Qualifications</h2>
        <input className="w-full p-2 mt-2 border" type="text" value={qualifications} onChange={e=>setQualifications(e.target.value)} placeholder="E.g., B.Sc Computer Science" />
        <button className="px-4 py-2 mt-2 text-white bg-blue-500 rounded" onClick={updateQualifications}>Update</button>
      </div>

      <div className="p-4 mb-4 bg-white rounded shadow">
        <h2 className="text-xl font-semibold">Upload CV/Passport</h2>
        <input className="block mt-2" type="file" onChange={e=>setFile(e.target.files[0])} />
        <button className="px-4 py-2 mt-2 text-white bg-blue-500 rounded" onClick={uploadFile}>Upload</button>
      </div>

      <div className="p-4 mb-4 bg-white rounded shadow">
        <h2 className="text-xl font-semibold">Location</h2>
        <button className="px-4 py-2 mt-2 text-white bg-green-500 rounded" onClick={updateLocation}>Ping Current Location to SLBFE</button>
      </div>

      <div className="p-4 bg-white rounded shadow">
        <h2 className="text-xl font-semibold">Submit Complaint</h2>
        <textarea className="w-full p-2 mt-2 border" rows="3" value={complaint} onChange={e=>setComplaint(e.target.value)} placeholder="Describe your issue..." />
        <button className="px-4 py-2 mt-2 text-white bg-red-500 rounded" onClick={submitComplaint}>Submit</button>
      </div>
    </div>
  );
}

export default CitizenDashboard;
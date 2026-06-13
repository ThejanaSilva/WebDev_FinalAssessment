import { useState } from 'react';
import api from '../api';

function CompanyDashboard() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const searchCandidates = async () => {
    try {
      const res = await api.get(`/citizens/search/find?qs=${query}`);
      setResults(res.data);
    } catch (e) { console.error(e); }
  };

  return (
    <div className="p-8">
      <h1 className="mb-6 text-3xl font-bold">Company Candidate Search</h1>
      <div className="flex gap-2 mb-6">
        <input className="w-1/2 p-2 border rounded" type="text" placeholder="Search qualifications (e.g. Developer, Nurse)" value={query} onChange={e=>setQuery(e.target.value)} />
        <button className="px-4 py-2 text-white bg-blue-600 rounded" onClick={searchCandidates}>Search</button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {results.map(c => (
          <div key={c.nid} className="p-4 bg-white border rounded shadow">
            <h3 className="text-xl font-bold">{c.name} {c.isVerified && <span className="text-sm text-green-500">✓ Verified</span>}</h3>
            <p><strong>NID:</strong> {c.nid}</p>
            <p><strong>Profession:</strong> {c.profession}</p>
            <p><strong>Qualifications:</strong> {c.qualifications || 'N/A'}</p>
            <p><strong>Email:</strong> {c.email}</p>
            <button className="w-full px-4 py-2 mt-4 text-white bg-green-600 rounded">Contact / Schedule Interview</button>
          </div>
        ))}
      </div>
      {results.length === 0 && <p className="text-gray-500">No candidates found.</p>}
    </div>
  );
}

export default CompanyDashboard;
import React, { useEffect, useState } from 'react';
import Editor from './components/Editor';
import VersionList from './components/VersionList';
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';
export default function App() {
  const [versions, setVersions] = useState([]);
  const [loading, setLoading] = useState(true);
  async function fetchVersions() {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/versions`);
      const data = await res.json();
      setVersions(data);
    } catch (err) {
      console.error('Failed to fetch versions', err);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    fetchVersions();
  }, []);
  async function handleSave(content) {
    try {
      const res = await fetch(`${API_BASE}/save-version`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content })
      });
      if (!res.ok) throw new Error('Save failed');
      const newEntry = await res.json();
      setVersions(prev => [newEntry, ...prev]);
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  }
  return (
    <div className="container">
      <h1 className='main-heading'>Mini Audit Trail Generator</h1>
      <div className="layout">
        <div className="left">
          <Editor onSave={handleSave}></Editor>
        </div>
        <div className="right">
          <h2 className='main-heading'>Version History</h2>
          {loading ? <div>Loading...</div> : <VersionList versions={versions}/>}       
           </div>
      </div>
    </div>
  );
}

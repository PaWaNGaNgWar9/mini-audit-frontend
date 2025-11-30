import React from 'react';
export default function VersionList({ versions = [] }) {
  if (!versions.length) return <div>No versions yet</div>;
  return (
    <div className="version-list">
      {versions.map(v => (
        <div className="version-card" key={v.id}>
          <div className="meta">
            <strong>{v.timestamp}</strong>
            <span> (id: {v.id.slice(0,8)})</span>
          </div>
          <div className="preview">{v.contentPreview}</div>
          <div className="diff">
            <div><strong>Added:</strong> {v.addedWords.length ? v.addedWords.join(', ') : '—'}</div>
            <div><strong>Removed:</strong> {v.removedWords.length ? v.removedWords.join(', ') : '—'}</div>
            <div><strong>Old length:</strong> {v.oldLength} &nbsp; <strong>New length:</strong> {v.newLength}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

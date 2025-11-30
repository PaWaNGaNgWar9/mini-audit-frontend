import React, { useState } from 'react';
export default function Editor({ onSave }) {
  const [text, setText] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  async function handleSave() {
    setSaving(true);
    setMessage(null);
    const ok = await onSave(text);
    setSaving(false);
    if (ok) {
      setMessage({ type: 'success', text: 'Saved version' });
    } else {
      setMessage({ type: 'error', text: 'Save failed' });
    }
  }
  return (
    <div>
      <label className="label">Content Editor</label>
      <textarea
        className="editor"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type something here..."
      />
      <div style={{ marginTop: 8 }}>
        <button onClick={handleSave} disabled={saving} className="btn">
          {saving ? 'Saving...' : 'Save Version'}
        </button>
        {message && <span style={{ marginLeft: 12 }}>{message.text}</span>}
      </div>
    </div>
  );
}

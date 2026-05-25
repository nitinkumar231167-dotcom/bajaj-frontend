import React, { useState } from 'react';

function App() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState(null);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState([]);

  const handleSubmit = async () => {
    try {
      const parsed = JSON.parse(input);
      setError('');
      const res = await fetch('https://bajaj-backend-one-ebon.vercel.app/bfhl', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed)
      });
      const data = await res.json();
      setResponse(data);
      setSelected([]);
    } catch (e) {
      setError('Invalid JSON! Please check your input.');
      setResponse(null);
    }
  };

  const toggleSelect = (val) => {
    setSelected(prev =>
      prev.includes(val) ? prev.filter(x => x !== val) : [...prev, val]
    );
  };

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', fontFamily: 'Arial' }}>
      <h2>08271096</h2>
      <textarea
        rows={4}
        style={{ width: '100%', padding: 10, fontSize: 16 }}
        placeholder='Enter JSON e.g. {"data": ["A","1","b"]}'
        value={input}
        onChange={e => setInput(e.target.value)}
      />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button onClick={handleSubmit} style={{ width: '100%', padding: 10, background: '#1a73e8', color: 'white', fontSize: 16, border: 'none', cursor: 'pointer', marginTop: 8 }}>
        Submit
      </button>

      {response && (
        <div style={{ marginTop: 20 }}>
          <label>Multi Filter:</label>
          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            {['Alphabets', 'Numbers', 'Highest Lowercase Alphabet'].map(opt => (
              <button key={opt} onClick={() => toggleSelect(opt)}
                style={{ padding: '6px 12px', background: selected.includes(opt) ? '#1a73e8' : '#eee', color: selected.includes(opt) ? 'white' : 'black', border: 'none', borderRadius: 4, cursor: 'pointer' }}>
                {opt}
              </button>
            ))}
          </div>

          <div style={{ marginTop: 16 }}>
            {selected.includes('Alphabets') && <p><strong>Alphabets:</strong> {response.alphabets.join(', ')}</p>}
            {selected.includes('Numbers') && <p><strong>Numbers:</strong> {response.numbers.join(', ')}</p>}
            {selected.includes('Highest Lowercase Alphabet') && <p><strong>Highest Lowercase Alphabet:</strong> {response.highest_lowercase_alphabet.join(', ')}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
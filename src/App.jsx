import { useState } from 'react';

export default function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('csv', file);

    try {
      const res = await fetch(`http://10.10.15.140:6969/api/upload`, {
        method: 'POST',
        body: formData
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>CSV Cleaner</h2>
      <input
        type="file"
        accept=".csv"
        onChange={e => setFile(e.target.files[0])}
      />
      {file && <p>Selected file: {file.name}</p>}
      <button onClick={handleUpload} disabled={!file || loading}>
        {loading ? 'Processing...' : 'Upload & Clean'}
      </button>

      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {result && (
        <div>
          <h3>Summary</h3>
          <ul>
            <li>Total rows: {result.totalRows}</li>
            <li>Cleaned rows: {result.cleanedRows}</li>
            <li>Duplicates removed: {result.duplicatesRemoved}</li>
            <li>Missing rows removed: {result.missingRowsRemoved}</li>
          </ul>
          <a href={result.downloadUrl} download>
            Download Cleaned CSV
          </a>
        </div>
      )}
    </div>
  );
}

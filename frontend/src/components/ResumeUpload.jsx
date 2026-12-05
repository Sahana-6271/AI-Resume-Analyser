import { useState } from 'react';
import { Upload, FileText, X } from 'lucide-react';
import API_BASE_URL from '../services/api.js';

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    if (!selectedFile) return;

    if (selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setResult(null);
      setError('');
    } else {
      alert('Please upload a PDF file.');
      event.target.value = '';
    }
  };

  const removeFile = () => {
    setFile(null);
    setResult(null);
    setError('');
  };

  const analyzeResume = async () => {
    if (!file) return;

    setLoading(true);
    setError('');
    setResult(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/analyze-resume`,
        {
          method: 'POST',
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Resume analysis failed.');
      }

      setResult(data);

      localStorage.setItem('resumeSkills',JSON.stringify(data.skills));
      localStorage.setItem('resumeText',data.resume_text);
      localStorage.setItem('resumeScore', data.resume_score);

    } catch (err) {
      setError(err.message || 'Unable to connect to backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resume-upload">

      <h2>Upload Your Resume</h2>

      <p>
        Upload your resume in PDF format for AI-powered analysis.
      </p>

      {!file ? (

        <label className="upload-area">
          <Upload size={35} />
          <h3>Choose your resume</h3>
          <p>Click here to browse your files</p>
          <span>PDF files only (Maximum 5 MB)</span>

          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            hidden
          />
        </label>

      ) : (

        <div className="uploaded-file">
          <FileText size={30} />

          <div>
            <h4>{file.name}</h4>
            <p>{(file.size / 1024).toFixed(2)} KB</p>
          </div>

          <button onClick={removeFile} disabled={loading}>
            <X size={20} />
          </button>
        </div>

      )}

      {file && (
        <button
          className="upload-btn"
          onClick={analyzeResume}
          disabled={loading}
        >
          {loading ? 'Processing Resume...' : 'Analyse Resume'}
        </button>
      )}

      {error && (
        <p style={{ color: 'red', marginTop: '20px' }}>
          {error}
        </p>
      )}

      {result && (
        <div style={{ marginTop: '25px' }}>
          <h3 style={{ color: 'green' }}>
            Resume uploaded successfully!
          </h3>
          <div style={{
  marginTop: '20px',
  padding: '20px',
  background: '#f3efff',
  borderRadius: '12px'
}}>
  <h3>Resume Completeness Score</h3>

  <h1 style={{
    color: '#6541c1',
    fontSize: '36px'
  }}>
    {result.resume_score}/100
  </h1>

  <p>
    This score indicates how complete your resume is
    based on basic checks.
  </p>
</div>
          <div style={{ marginTop: '20px' }}>
  <h3>Technical Skills Identified</h3>

  <p>
    Total Skills: {result.total_skills}
  </p>

  <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    marginTop: '12px'
  }}>
    {result.skills.map((skill, index) => (
      <span
        key={index}
        style={{
          background: '#eee8ff',
          color: '#5435a5',
          padding: '8px 14px',
          borderRadius: '20px',
          fontSize: '13px'
        }}
      >
        {skill}
      </span>
    ))}
  </div>
</div>

<div style={{
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '20px',
  marginTop: '25px'
}}>

  {/* Strengths */}
  <div style={{
    background: '#eaf8ef',
    padding: '18px',
    borderRadius: '12px'
  }}>
    <h3 style={{ color: '#16803c' }}>Strengths</h3>

    {result.strengths.map((item, index) => (
      <p key={index}>✓ {item}</p>
    ))}
  </div>

  {/* Areas to Improve */}
  <div style={{
    background: '#fff1f0',
    padding: '18px',
    borderRadius: '12px'
  }}>
    <h3 style={{ color: '#c0392b' }}>Areas to Improve</h3>

    {result.weaknesses.map((item, index) => (
      <p key={index}>• {item}</p>
    ))}
  </div>

</div>

          <p>Extracted resume text:</p>

          <pre style={{
            whiteSpace: 'pre-wrap',
            background: '#f7f5ff',
            padding: '15px',
            borderRadius: '10px',
            marginTop: '10px',
            maxHeight: '400px',
            overflowY: 'auto'
          }}>
            {result.resume_text}
          </pre>
        </div>
      )}

    </div>
  );
}

export default ResumeUpload;
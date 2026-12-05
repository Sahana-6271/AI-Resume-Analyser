import { useState } from 'react';
import { analyzeJobMatch } from '../services/api.js';

function JobMatching() {
  const [jobDescription, setJobDescription] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const analyze = async () => {
    const savedSkills = localStorage.getItem('resumeSkills');

    if (!savedSkills) {
      setError('Please analyse your resume first.');
      return;
    }

    let resumeSkills;

    try {
      resumeSkills = JSON.parse(savedSkills);
    } catch {
      setError('Saved resume skills are invalid. Please upload your resume again.');
      return;
    }

    if (!Array.isArray(resumeSkills)) {
      setError('Invalid saved resume skills. Please upload your resume again.');
      return;
    }

    if (!jobDescription.trim()) {
      setError('Please paste a job description.');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const data = await analyzeJobMatch(
        resumeSkills,
        jobDescription
      );

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-heading">

      <h1>Job Description Matching</h1>

      <p>
        Compare your resume skills with the requirements
        of a specific job description.
      </p>

      <div style={{ marginTop: '25px' }}>

        <label>Paste Job Description</label>

        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the complete job description here..."
          rows="10"
          style={{
            display: 'block',
            width: '100%',
            maxWidth: '750px',
            padding: '15px',
            marginTop: '12px',
            borderRadius: '8px',
            border: '1px solid #ccc',
            fontSize: '15px',
            resize: 'vertical'
          }}
        />

        <button
          onClick={analyze}
          disabled={loading}
          className="upload-btn"
          style={{ marginTop: '20px' }}
        >
          {loading ? 'Analyzing...' : 'Match My Resume'}
        </button>

      </div>

      {error && (
        <p style={{ color: 'red', marginTop: '20px' }}>
          {error}
        </p>
      )}

      {result && (
        <div style={{ marginTop: '30px' }}>

          <div style={{
            background: '#f3efff',
            padding: '20px',
            borderRadius: '12px'
          }}>
            <h2>Job Match Percentage</h2>

            <h1 style={{
              color: '#6541c1',
              fontSize: '36px'
            }}>
              {result.match_percentage}%
            </h1>

            <p>
              {result.matched_skills.length} out of
              {' '}{result.total_required} recognised skills matched.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px',
            marginTop: '25px'
          }}>

            <div style={{
              background: '#eaf8ef',
              padding: '20px',
              borderRadius: '12px'
            }}>
              <h3>Matched Skills</h3>

              {result.matched_skills.length > 0
                ? result.matched_skills.map((skill, index) => (
                    <p key={index}>✓ {skill}</p>
                  ))
                : <p>No matching skills found.</p>
              }
            </div>

            <div style={{
              background: '#fff1f0',
              padding: '20px',
              borderRadius: '12px'
            }}>
              <h3>Missing Skills</h3>

              {result.missing_skills.length > 0
                ? result.missing_skills.map((skill, index) => (
                    <p key={index}>• {skill}</p>
                  ))
                : <p>No missing recognised skills.</p>
              }
            </div>

          </div>

          <p style={{ marginTop: '20px', color: '#666' }}>
            This percentage measures recognised technical skill
            coverage, not your probability of getting hired.
          </p>

        </div>
      )}

    </div>
  );
}

export default JobMatching;
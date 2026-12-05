import { useState } from 'react';
import { analyzeSkillGap } from '../services/api.js';

function SkillGap() {
  const [role, setRole] = useState('Java Developer');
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
      setError('Saved resume skills are invalid. Please upload again.');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const data = await analyzeSkillGap(resumeSkills, role);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-heading">

      <h1>Skill Gap Analysis</h1>

      <p>
        Compare your existing skills with the requirements
        of your selected career role.
      </p>

      <div style={{ marginTop: '25px' }}>

        <label>Select Target Job Role</label>

        <br />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{
            padding: '12px',
            width: '280px',
            marginTop: '10px',
            borderRadius: '8px'
          }}
        >
          <option value="Java Developer">Java Developer</option>
          <option value="Python Developer">Python Developer</option>
          <option value="Frontend Developer">Frontend Developer</option>
          <option value="Data Analyst">Data Analyst</option>
          <option value="Machine Learning Engineer">
            Machine Learning Engineer
          </option>
        </select>

        <br />

        <button
          onClick={analyze}
          disabled={loading}
          className="upload-btn"
          style={{ marginTop: '20px' }}
        >
          {loading ? 'Analyzing...' : 'Analyze Skill Gap'}
        </button>

      </div>

      {error && (
        <p style={{ color: 'red', marginTop: '20px' }}>
          {error}
        </p>
      )}

      {result && (
        <div style={{ marginTop: '30px' }}>

          <h2>{result.role}</h2>

          <div style={{
            background: '#f3efff',
            padding: '20px',
            borderRadius: '12px',
            marginTop: '15px'
          }}>
            <h3>Skill Match Percentage</h3>

            <h1 style={{
              color: '#6541c1',
              fontSize: '36px'
            }}>
              {result.match_percentage}%
            </h1>

            <p>
              {result.matched_skills.length} out of
              {' '}{result.total_required} required skills matched.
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

              {result.matched_skills.map((skill, index) => (
                <p key={index}>✓ {skill}</p>
              ))}
            </div>

            <div style={{
              background: '#fff1f0',
              padding: '20px',
              borderRadius: '12px'
            }}>
              <h3>Missing Skills</h3>

              {result.missing_skills.map((skill, index) => (
                <p key={index}>• {skill}</p>
              ))}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default SkillGap;
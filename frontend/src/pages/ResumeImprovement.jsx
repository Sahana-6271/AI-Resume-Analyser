import { useState } from 'react';
import { getResumeSuggestions } from '../services/api.js';

function ResumeImprovement() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const generateSuggestions = async () => {
    const savedSkills = localStorage.getItem('resumeSkills');
    const savedText = localStorage.getItem('resumeText');

    if (!savedSkills || !savedText) {
      setError('Please analyse your resume first.');
      return;
    }

    let skills;

    try {
      skills = JSON.parse(savedSkills);
    } catch {
      setError('Saved resume data is invalid. Please upload your resume again.');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const data = await getResumeSuggestions(savedText, skills);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="improvement-page">

      <div className="page-heading">
        <h1>Resume Improvement</h1>
        <p>Review your resume and discover ways to make it stronger.</p>

        <button
          onClick={generateSuggestions}
          disabled={loading}
          className="upload-btn"
          style={{ marginTop: '20px' }}
        >
          {loading ? 'Analysing Resume...' : 'Analyse & Improve Resume'}
        </button>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {result && (
        <>
          {/* Completeness Score */}
          <div className="improvement-card">
            <h2>Resume Completeness</h2>
            <div className="completeness-score">
              {result.completeness_score}%
            </div>
            <p>
              {result.completeness_score >= 80
                ? 'Your resume contains most of the expected sections.'
                : 'Some important resume sections may need attention.'}
            </p>
          </div>

          {/* Section Analysis */}
          <div className="improvement-card">
            <h2>Section-wise Analysis</h2>

            <div className="improvement-grid">
              {result.sections.map((section, index) => (
                <div className="section-item" key={index}>
                  <h3>{section.name}</h3>

                  <span className={
                    section.present ? 'status-present' : 'status-missing'
                  }>
                    {section.present ? 'Present' : 'Needs Attention'}
                  </span>

                  <p>{section.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ATS Checklist */}
          <div className="improvement-card">
            <h2>ATS Readiness Checklist</h2>

            {result.ats_checklist.map((item, index) => (
              <div className="checklist-item" key={index}>
                <span>{item.passed ? '✓' : '✗'}</span>
                <p>{item.item}</p>
                <strong>{item.passed ? 'Passed' : 'Review'}</strong>
              </div>
            ))}
          </div>

          {/* Suggestions */}
          <div className="improvement-card">
            <h2>Improvement Recommendations</h2>

            {result.suggestions.map((item, index) => (
              <div className="suggestion-item" key={index}>
                <h3>{item.category}</h3>
                <p>{item.suggestion}</p>

                <strong>
                  Priority: {item.priority}
                </strong>
              </div>
            ))}
          </div>
        </>
      )}

    </div>
  );
}

export default ResumeImprovement;
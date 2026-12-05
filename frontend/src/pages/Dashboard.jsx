import { useNavigate } from 'react-router-dom';
import {
  FileText,
  Target,
  Briefcase,
  Sparkles,
  ArrowRight,
  Award,
  Code,
  CheckCircle
} from 'lucide-react';

function Dashboard() {
  const navigate = useNavigate();

  const resumeScore = localStorage.getItem('resumeScore');
  const savedSkills = localStorage.getItem('resumeSkills');

  let skills = [];

  try {
    skills = savedSkills ? JSON.parse(savedSkills) : [];
  } catch {
    skills = [];
  }

  const hasResume = Boolean(savedSkills && resumeScore !== null);

  const features = [
    {
      title: 'Resume Analysis',
      description: 'Analyse your resume and identify your strengths.',
      icon: FileText,
      path: '/resume-analysis'
    },
    {
      title: 'Skill Gap Analysis',
      description: 'Discover skills you need for your target career.',
      icon: Target,
      path: '/skill-gap'
    },
    {
      title: 'Job Description Matching',
      description: 'Compare your resume with job requirements.',
      icon: Briefcase,
      path: '/job-matching'
    },
    {
      title: 'Resume Improvement',
      description: 'Get recommendations to improve your resume.',
      icon: Sparkles,
      path: '/resume-improvement'
    }
  ];

  return (
    <div className="dashboard-page">

      <div className="dashboard-welcome">
        <div>
          <h1>Welcome to CareerAI 👋</h1>
          <p>
            Your personal AI-powered assistant for resume analysis
            and career development.
          </p>
        </div>

        <button
          className="upload-btn"
          onClick={() => navigate('/resume-analysis')}
        >
          Upload Resume
          <ArrowRight size={18} />
        </button>
      </div>

      {/* Statistics */}
      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-icon">
            <FileText />
          </div>
          <h3>Resume Status</h3>
          <h2>{hasResume ? 'Uploaded' : 'Not Uploaded'}</h2>
          <p>{hasResume ? 'Resume analysed' : 'Upload to get started'}</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Award />
          </div>
          <h3>Resume Score</h3>
          <h2>{hasResume ? `${resumeScore}%` : '--'}</h2>
          <p>Rule-based score out of 100</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Code />
          </div>
          <h3>Skills Identified</h3>
          <h2>{skills.length}</h2>
          <p>Technical skills detected</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <CheckCircle />
          </div>
          <h3>Career Tools</h3>
          <h2>4</h2>
          <p>Available features</p>
        </div>

      </div>

      {/* Recent Resume Analysis */}
      <div className="dashboard-section">
        <h2>Resume Overview</h2>

        <div className="overview-card">
          {hasResume ? (
            <>
              <h3>Your resume has been analysed!</h3>
              <p>
                We identified {skills.length} technical skills
                in your uploaded resume.
              </p>

              <button
                className="text-btn"
                onClick={() => navigate('/resume-analysis')}
              >
                View Resume Analysis <ArrowRight size={16} />
              </button>
            </>
          ) : (
            <>
              <h3>Start your career journey</h3>
              <p>
                Upload your resume to discover your skills,
                analyse your profile and receive recommendations.
              </p>

              <button
                className="upload-btn"
                onClick={() => navigate('/resume-analysis')}
              >
                Upload Your Resume
              </button>
            </>
          )}
        </div>
      </div>

      {/* Career Tools */}
      <div className="dashboard-section">
        <h2>Explore Career Tools</h2>
        <p className="section-description">
          Choose a tool to improve your career readiness.
        </p>

        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                className="feature-card"
                key={index}
                onClick={() => navigate(feature.path)}
              >
                <div className="feature-icon">
                  <Icon size={24} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>

                <span>
                  Explore <ArrowRight size={16} />
                </span>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
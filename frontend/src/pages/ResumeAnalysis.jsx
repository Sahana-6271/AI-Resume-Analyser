import ResumeUpload from '../components/ResumeUpload.jsx';

function ResumeAnalysis() {
  return (
    <div className="resume-analysis-page">

      <div className="page-heading">
        <h1>Resume Analysis</h1>

        <p>
          Upload your resume and let AI analyse your skills,
          education and experience.
        </p>
      </div>

      <ResumeUpload />

    </div>
  );
}

export default ResumeAnalysis;
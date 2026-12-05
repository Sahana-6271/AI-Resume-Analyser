const API_BASE_URL = "http://localhost:5000";
// Check backend connection
export const checkBackend = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/health`);

    if (!response.ok) {
      throw new Error("Backend connection failed");
    }

    return await response.json();

  } catch (error) {
    console.error("Backend Error:", error);
    return null;
  }
};

// ================= AUTHENTICATION =================

// Register new user
export const registerUser = async (fullName, email, password) => {
  const response = await fetch(`${API_BASE_URL}/api/register`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      full_name: fullName,
      email: email,
      password: password
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Registration failed");
  }

  return data;
};

// Login user
export const loginUser = async (email, password) => {
  const response = await fetch(`${API_BASE_URL}/api/login`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email: email,
      password: password
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Login failed");
  }

  return data;
};

// Get currently logged-in user
export const getCurrentUser = async () => {
  const response = await fetch(`${API_BASE_URL}/api/me`, {
    method: "GET",
    credentials: "include"
  });

  if (response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Unable to check login status");
  }

  return await response.json();
};

// Logout user
export const logoutUser = async () => {
  const response = await fetch(`${API_BASE_URL}/api/logout`, {
    method: "POST",
    credentials: "include"
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Logout failed");
  }

  return data;
};

// ================= EXISTING FEATURES =================

// Skill Gap Analysis
export const analyzeSkillGap = async (skills, role) => {
  const response = await fetch(`${API_BASE_URL}/api/skill-gap`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      skills: skills,
      role: role
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Skill gap analysis failed");
  }

  return data;
};

// Job Description Matching
export const analyzeJobMatch = async (skills, jobDescription) => {
  const response = await fetch(`${API_BASE_URL}/api/job-match`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      skills: skills,
      job_description: jobDescription
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Job matching failed");
  }

  return data;
};

// Resume Improvement Suggestions
export const getResumeSuggestions = async (resumeText, skills) => {
  const response = await fetch(
    `${API_BASE_URL}/api/resume-improvement`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        resume_text: resumeText,
        skills: skills
      })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to generate suggestions");
  }

  return data;
};

export default API_BASE_URL;
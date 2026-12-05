import re


# Technical skills database
TECHNICAL_SKILLS = [
    "Python",
    "Java",
    "C",
    "C++",
    "JavaScript",
    "HTML",
    "CSS",
    "React",
    "Node.js",
    "SQL",
    "MySQL",
    "MongoDB",
    "Flask",
    "Django",
    "Spring Boot",
    "Machine Learning",
    "Deep Learning",
    "Data Structures",
    "Algorithms",
    "Git",
    "GitHub",
    "Docker",
    "AWS",
    "Operating Systems",
    "Computer Networks",
    "DBMS",
    "OOP",
    "Pandas",
    "NumPy"
]


def extract_skills(resume_text):

    found_skills = []

    text = resume_text.lower()

    for skill in TECHNICAL_SKILLS:

        pattern = r'(?<!\w)' + re.escape(skill.lower()) + r'(?!\w)'

        if re.search(pattern, text):
            found_skills.append(skill)

    return found_skills

def calculate_resume_score(resume_text, skills):

    score = 0
    text = resume_text.lower()

    # Technical skills - 30 points
    if len(skills) >= 8:
        score += 30
    elif len(skills) >= 5:
        score += 22
    elif len(skills) >= 3:
        score += 15
    elif len(skills) >= 1:
        score += 8

    # Education - 20 points
    if any(word in text for word in [
        "education", "bachelor", "degree", "university", "college"
    ]):
        score += 20

    # Projects - 20 points
    if "project" in text:
        score += 20

    # Experience - 15 points
    if any(word in text for word in [
        "experience", "internship", "work history"
    ]):
        score += 15

    # Contact information - 10 points
    if "@" in text and re.search(r'\b\d{10}\b', text):
        score += 10

    # Professional summary - 5 points
    if any(word in text for word in [
        "summary", "objective", "profile"
    ]):
        score += 5

    return score

def analyze_resume_strengths(resume_text, skills):
    text = resume_text.lower()

    strengths = []
    weaknesses = []

    # Check technical skills
    if len(skills) >= 5:
        strengths.append("Good range of technical skills.")
    else:
        weaknesses.append("Add more relevant technical skills.")

    # Check education
    if any(word in text for word in [
        "education", "degree", "university", "college"
    ]):
        strengths.append("Educational details are included.")
    else:
        weaknesses.append("Add your educational qualifications.")

    # Check projects
    if "project" in text:
        strengths.append("Project experience is mentioned.")
    else:
        weaknesses.append("Include academic or personal projects.")

    # Check experience
    if any(word in text for word in [
        "internship", "work experience", "professional experience"
    ]):
        strengths.append("Work experience or internship is mentioned.")
    else:
        weaknesses.append("Consider adding internship or practical experience.")

    # Check summary
    if any(word in text for word in [
        "summary", "objective", "profile"
    ]):
        strengths.append("Professional summary or objective is included.")
    else:
        weaknesses.append("Add a short professional summary.")

    return strengths, weaknesses

# Required skills for different job roles
JOB_ROLES = {
    "Java Developer": [
        "Java",
        "OOP",
        "Data Structures",
        "Algorithms",
        "SQL",
        "Spring Boot",
        "Git",
        "REST API"
    ],

    "Python Developer": [
        "Python",
        "OOP",
        "Data Structures",
        "SQL",
        "Flask",
        "Django",
        "Git",
        "REST API"
    ],

    "Frontend Developer": [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Git",
        "REST API"
    ],

    "Data Analyst": [
        "Python",
        "SQL",
        "Pandas",
        "NumPy",
        "Data Visualization",
        "Excel",
        "Statistics"
    ],

    "Machine Learning Engineer": [
        "Python",
        "Machine Learning",
        "Deep Learning",
        "NumPy",
        "Pandas",
        "TensorFlow",
        "SQL",
        "Statistics"
    ]
}


def analyze_skill_gap(resume_skills, selected_role):

    if selected_role not in JOB_ROLES:
        return None

    required_skills = JOB_ROLES[selected_role]

    resume_skill_set = {
        skill.lower() for skill in resume_skills
    }

    matched_skills = []
    missing_skills = []

    for skill in required_skills:
        if skill.lower() in resume_skill_set:
            matched_skills.append(skill)
        else:
            missing_skills.append(skill)

    total_required = len(required_skills)

    match_percentage = round(
        (len(matched_skills) / total_required) * 100,
        2
    )

    return {
        "role": selected_role,
        "required_skills": required_skills,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
        "match_percentage": match_percentage,
        "total_required": total_required
    }

# Job Description Matching

def analyze_job_description(resume_skills, job_description):

    # Extract required skills from job description
    required_skills = extract_skills(job_description)

    # Convert skills to lowercase for comparison
    resume_skill_set = {
        skill.lower() for skill in resume_skills
    }

    matched_skills = []
    missing_skills = []

    for skill in required_skills:

        if skill.lower() in resume_skill_set:
            matched_skills.append(skill)
        else:
            missing_skills.append(skill)

    total_required = len(required_skills)

    if total_required == 0:
        return {
            "error": "No recognised technical skills found in the job description."
        }

    match_percentage = round(
        (len(matched_skills) / total_required) * 100,
        2
    )

    return {
        "required_skills": required_skills,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
        "match_percentage": match_percentage,
        "total_required": total_required
    }

# Resume Improvement Suggestions

def generate_resume_suggestions(resume_text, skills):

    text = resume_text.lower()
    suggestions = []

    # 1. Professional Summary
    summary_keywords = ["summary", "objective", "profile"]

    if not any(word in text for word in summary_keywords):
        suggestions.append({
            "category": "Professional Summary",
            "suggestion": "Add a professional summary of 2-3 lines highlighting your education, technical skills and career objectives.",
            "priority": "High"
        })
    else:
        suggestions.append({
            "category": "Professional Summary",
            "suggestion": "Review your summary and make sure it highlights your strongest technical skills and career goals.",
            "priority": "Low"
        })

    # 2. Technical Skills
    if len(skills) < 5:
        suggestions.append({
            "category": "Technical Skills",
            "suggestion": "Include more relevant programming languages, frameworks, databases and development tools.",
            "priority": "High"
        })
    else:
        suggestions.append({
            "category": "Technical Skills",
            "suggestion": "Organise your technical skills into categories such as Programming Languages, Frameworks, Databases and Tools.",
            "priority": "Medium"
        })

    # 3. Projects
    if "project" not in text:
        suggestions.append({
            "category": "Projects",
            "suggestion": "Add at least two academic or personal projects with technologies used and your contributions.",
            "priority": "High"
        })
    else:
        suggestions.append({
            "category": "Projects",
            "suggestion": "Improve project descriptions by explaining the problem, technologies used, implementation and outcomes.",
            "priority": "Medium"
        })

    # 4. Education
    if not any(word in text for word in [
        "education", "degree", "university", "college"
    ]):
        suggestions.append({
            "category": "Education",
            "suggestion": "Include your degree, college name, graduation year and academic performance.",
            "priority": "High"
        })

    # 5. Experience
    if not any(word in text for word in [
        "internship", "work experience", "professional experience"
    ]):
        suggestions.append({
            "category": "Experience",
            "suggestion": "If you have no work experience, highlight academic projects, internships, workshops, hackathons or technical activities.",
            "priority": "Medium"
        })

    # 6. Contact Information
    if "@" not in text:
        suggestions.append({
            "category": "Contact Information",
            "suggestion": "Include a professional email address so recruiters can contact you.",
            "priority": "High"
        })

    # 7. ATS Formatting
    standard_headings = [
        "education", "skills", "projects", "experience"
    ]

    missing_headings = [
        heading for heading in standard_headings
        if heading not in text
    ]

    if missing_headings:
        suggestions.append({
            "category": "ATS Formatting",
            "suggestion": "Use standard resume headings. Missing sections: " +
                          ", ".join(missing_headings) + ".",
            "priority": "Medium"
        })
    else:
        suggestions.append({
            "category": "ATS Formatting",
            "suggestion": "Your resume contains common section headings. Ensure the layout is simple and consistent.",
            "priority": "Low"
        })

    return suggestions

def analyze_resume_sections(resume_text, skills):

    text = resume_text.lower()

    sections = [
        {
            "name": "Professional Summary",
            "present": any(word in text for word in [
                "summary", "objective", "profile"
            ]),
            "description": "A short introduction about your background and career goals."
        },
        {
            "name": "Technical Skills",
            "present": len(skills) > 0,
            "description": f"{len(skills)} technical skills identified in your resume."
        },
        {
            "name": "Education",
            "present": any(word in text for word in [
                "education", "degree", "college", "university"
            ]),
            "description": "Your academic qualifications and institution details."
        },
        {
            "name": "Projects",
            "present": "project" in text,
            "description": "Academic or personal projects demonstrating practical skills."
        },
        {
            "name": "Experience",
            "present": any(word in text for word in [
                "internship", "work experience", "professional experience"
            ]),
            "description": "Internships or professional experience."
        },
        {
            "name": "Contact Information",
            "present": "@" in text,
            "description": "Email address for recruiter communication."
        }
    ]

    present_count = sum(
        1 for section in sections if section["present"]
    )

    completeness = round(
        (present_count / len(sections)) * 100
    )

    ats_checklist = [
        {
            "item": "Professional email address",
            "passed": "@" in text
        },
        {
            "item": "Education section",
            "passed": sections[2]["present"]
        },
        {
            "item": "Technical skills section",
            "passed": sections[1]["present"]
        },
        {
            "item": "Projects section",
            "passed": sections[3]["present"]
        },
        {
            "item": "Experience section",
            "passed": sections[4]["present"]
        },
        {
            "item": "Professional summary",
            "passed": sections[0]["present"]
        }
    ]

    return {
        "completeness_score": completeness,
        "sections": sections,
        "ats_checklist": ats_checklist
    }
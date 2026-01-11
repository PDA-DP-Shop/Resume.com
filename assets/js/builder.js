// ========================================
// STATE MANAGEMENT
// ========================================
let resumeData = {
    personal: {},
    education: [],
    experience: [],
    skills: [],
    projects: []
};

let currentZoom = 1;
let saveTimeout;

// ========================================
// INITIALIZE
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    loadSavedData();
    attachEventListeners();
    updatePreview();
    initializeMobileTabs();
});

// ========================================
// LOAD SAVED DATA FROM LOCALSTORAGE
// ========================================
function loadSavedData() {
    const saved = localStorage.getItem('resumeData');
    if (saved) {
        try {
            resumeData = JSON.parse(saved);
            populateForm();
        } catch (e) {
            console.error('Error loading saved data:', e);
        }
    }
}

function populateForm() {
    // Personal Information
    if (resumeData.personal) {
        document.getElementById('fullName').value = resumeData.personal.fullName || '';
        document.getElementById('jobTitle').value = resumeData.personal.jobTitle || '';
        document.getElementById('email').value = resumeData.personal.email || '';
        document.getElementById('phone').value = resumeData.personal.phone || '';
        document.getElementById('location').value = resumeData.personal.location || '';
        document.getElementById('linkedin').value = resumeData.personal.linkedin || '';
        document.getElementById('summary').value = resumeData.personal.summary || '';
    }

    // Skills
    if (resumeData.skills && resumeData.skills.length > 0) {
        document.getElementById('skills').value = resumeData.skills.join(', ');
    }

    // Education
    if (resumeData.education && resumeData.education.length > 0) {
        const container = document.getElementById('educationContainer');
        container.innerHTML = '';
        resumeData.education.forEach(edu => {
            addEducationItem(edu);
        });
    }

    // Experience
    if (resumeData.experience && resumeData.experience.length > 0) {
        const container = document.getElementById('experienceContainer');
        container.innerHTML = '';
        resumeData.experience.forEach(exp => {
            addExperienceItem(exp);
        });
    }

    // Projects
    if (resumeData.projects && resumeData.projects.length > 0) {
        const container = document.getElementById('projectsContainer');
        container.innerHTML = '';
        resumeData.projects.forEach(proj => {
            addProjectItem(proj);
        });
    }
}

// ========================================
// AUTO-SAVE FUNCTIONALITY
// ========================================
function autoSave() {
    const indicator = document.getElementById('autoSaveIndicator');
    indicator.classList.add('saving');
    indicator.querySelector('.save-text').textContent = 'Saving...';

    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
        collectFormData();
        localStorage.setItem('resumeData', JSON.stringify(resumeData));

        indicator.classList.remove('saving');
        indicator.querySelector('.save-text').textContent = 'Auto-saved';

        setTimeout(() => {
            indicator.querySelector('.save-text').textContent = 'Auto-saved';
        }, 2000);
    }, 1000);
}

// ========================================
// COLLECT FORM DATA
// ========================================
function collectFormData() {
    // Personal Information
    resumeData.personal = {
        fullName: document.getElementById('fullName')?.value || '',
        jobTitle: document.getElementById('jobTitle')?.value || '',
        email: document.getElementById('email')?.value || '',
        phone: document.getElementById('phone')?.value || '',
        location: document.getElementById('location')?.value || '',
        linkedin: document.getElementById('linkedin')?.value || '',
        summary: document.getElementById('summary')?.value || ''
    };

    // Skills
    const skillsElement = document.getElementById('skills');
    const skillsText = skillsElement ? skillsElement.value : '';
    resumeData.skills = skillsText ? skillsText.split(',').map(s => s.trim()).filter(s => s) : [];

    // Education
    resumeData.education = [];
    document.querySelectorAll('.education-item').forEach(item => {
        const degreeEl = item.querySelector('.edu-degree');
        const fieldEl = item.querySelector('.edu-field');
        const schoolEl = item.querySelector('.edu-school');
        const yearEl = item.querySelector('.edu-year');

        const edu = {
            degree: degreeEl ? degreeEl.value : '',
            field: fieldEl ? fieldEl.value : '',
            school: schoolEl ? schoolEl.value : '',
            year: yearEl ? yearEl.value : ''
        };
        if (edu.degree || edu.field || edu.school) {
            resumeData.education.push(edu);
        }
    });

    // Experience
    resumeData.experience = [];
    document.querySelectorAll('.experience-item').forEach(item => {
        const titleEl = item.querySelector('.exp-title');
        const companyEl = item.querySelector('.exp-company');
        const durationEl = item.querySelector('.exp-duration');
        const descEl = item.querySelector('.exp-description');

        const exp = {
            title: titleEl ? titleEl.value : '',
            company: companyEl ? companyEl.value : '',
            duration: durationEl ? durationEl.value : '',
            description: descEl ? descEl.value : ''
        };
        if (exp.title || exp.company) {
            resumeData.experience.push(exp);
        }
    });

    // Projects
    resumeData.projects = [];
    document.querySelectorAll('.project-item').forEach(item => {
        const nameEl = item.querySelector('.proj-name');
        const techEl = item.querySelector('.proj-tech');
        const descEl = item.querySelector('.proj-description');

        const proj = {
            name: nameEl ? nameEl.value : '',
            tech: techEl ? techEl.value : '',
            description: descEl ? descEl.value : ''
        };
        if (proj.name) {
            resumeData.projects.push(proj);
        }
    });
}

// ========================================
// UPDATE PREVIEW
// ========================================
function updatePreview() {
    collectFormData();

    // Personal Information
    document.getElementById('preview-name').textContent = resumeData.personal.fullName || 'Your Name';
    document.getElementById('preview-job-title').textContent = resumeData.personal.jobTitle || 'Job Title';
    document.getElementById('preview-email').textContent = resumeData.personal.email || 'email@example.com';
    document.getElementById('preview-phone').textContent = resumeData.personal.phone || '';
    document.getElementById('preview-location').textContent = resumeData.personal.location || '';
    document.getElementById('preview-linkedin').textContent = resumeData.personal.linkedin || '';
    document.getElementById('preview-summary').textContent = resumeData.personal.summary || 'Your professional summary will appear here...';

    // Show/hide summary section
    const summarySection = document.getElementById('preview-summary-section');
    summarySection.style.display = resumeData.personal.summary ? 'block' : 'none';

    // Education
    const educationContainer = document.getElementById('preview-education');
    educationContainer.innerHTML = '';
    resumeData.education.forEach(edu => {
        const eduDiv = document.createElement('div');
        eduDiv.className = 'education-item';
        eduDiv.innerHTML = `
            <div class="education-header">
                <div class="education-degree">${edu.degree || ''}</div>
                <div class="education-year">${edu.year || ''}</div>
            </div>
            ${edu.field ? `<div class="education-field">${edu.field}</div>` : ''}
            ${edu.school ? `<div class="education-school">${edu.school}</div>` : ''}
        `;
        educationContainer.appendChild(eduDiv);
    });
    document.getElementById('preview-education-section').style.display =
        resumeData.education.length > 0 ? 'block' : 'none';

    // Experience
    const experienceContainer = document.getElementById('preview-experience');
    experienceContainer.innerHTML = '';
    resumeData.experience.forEach(exp => {
        const expDiv = document.createElement('div');
        expDiv.className = 'experience-item';
        expDiv.innerHTML = `
            <div class="experience-header">
                <div class="experience-title">${exp.title || ''}</div>
                <div class="experience-duration">${exp.duration || ''}</div>
            </div>
            ${exp.company ? `<div class="experience-company">${exp.company}</div>` : ''}
            ${exp.description ? `<div class="experience-description">${exp.description}</div>` : ''}
        `;
        experienceContainer.appendChild(expDiv);
    });
    document.getElementById('preview-experience-section').style.display =
        resumeData.experience.length > 0 ? 'block' : 'none';

    // Skills
    const skillsContainer = document.getElementById('preview-skills');
    skillsContainer.innerHTML = '';
    resumeData.skills.forEach(skill => {
        const skillTag = document.createElement('span');
        skillTag.className = 'skill-tag';
        skillTag.textContent = skill;
        skillsContainer.appendChild(skillTag);
    });
    document.getElementById('preview-skills-section').style.display =
        resumeData.skills.length > 0 ? 'block' : 'none';

    // Projects
    const projectsContainer = document.getElementById('preview-projects');
    projectsContainer.innerHTML = '';
    resumeData.projects.forEach(proj => {
        const projDiv = document.createElement('div');
        projDiv.className = 'project-item';
        projDiv.innerHTML = `
            <div class="project-header">
                <div class="project-name">${proj.name || ''}</div>
                <div class="project-tech">${proj.tech || ''}</div>
            </div>
            ${proj.description ? `<div class="project-description">${proj.description}</div>` : ''}
        `;
        projectsContainer.appendChild(projDiv);
    });
    document.getElementById('preview-projects-section').style.display =
        resumeData.projects.length > 0 ? 'block' : 'none';
}

// ========================================
// ATTACH EVENT LISTENERS
// ========================================
function attachEventListeners() {
    // All form inputs
    const formInputs = document.querySelectorAll('input, textarea, select');
    formInputs.forEach(input => {
        input.addEventListener('input', () => {
            updatePreview();
            // Auto-save removed - only real-time preview
        });
    });

    // Add buttons
    document.getElementById('addEducation').addEventListener('click', () => addEducationItem());
    document.getElementById('addExperience').addEventListener('click', () => addExperienceItem());
    document.getElementById('addProject').addEventListener('click', () => addProjectItem());

    // Template selector
    document.getElementById('templateSelector').addEventListener('change', switchTemplate);

    // Download button
    document.getElementById('downloadBtn').addEventListener('click', downloadPDF);

    // Zoom controls
    document.getElementById('zoomIn').addEventListener('click', () => adjustZoom(0.1));
    document.getElementById('zoomOut').addEventListener('click', () => adjustZoom(-0.1));
}

// ========================================
// ADD DYNAMIC ITEMS
// ========================================
function addEducationItem(data = {}) {
    const container = document.getElementById('educationContainer');
    const item = document.createElement('div');
    item.className = 'dynamic-item education-item';
    item.innerHTML = `
        <div class="form-grid">
            <div class="form-group">
                <label>Degree</label>
                <input type="text" class="edu-degree" placeholder="Bachelor of Science" value="${data.degree || ''}">
            </div>
            <div class="form-group">
                <label>Field of Study</label>
                <input type="text" class="edu-field" placeholder="Computer Science" value="${data.field || ''}">
            </div>
            <div class="form-group">
                <label>Institution</label>
                <input type="text" class="edu-school" placeholder="University Name" value="${data.school || ''}">
            </div>
            <div class="form-group">
                <label>Year</label>
                <input type="text" class="edu-year" placeholder="2020 - 2024" value="${data.year || ''}">
            </div>
        </div>
        <button class="btn-remove" onclick="removeItem(this)">Remove</button>
    `;
    container.appendChild(item);
    attachInputListeners(item);
}

function addExperienceItem(data = {}) {
    const container = document.getElementById('experienceContainer');
    const item = document.createElement('div');
    item.className = 'dynamic-item experience-item';
    item.innerHTML = `
        <div class="form-grid">
            <div class="form-group">
                <label>Job Title</label>
                <input type="text" class="exp-title" placeholder="Software Developer" value="${data.title || ''}">
            </div>
            <div class="form-group">
                <label>Company</label>
                <input type="text" class="exp-company" placeholder="Company Name" value="${data.company || ''}">
            </div>
            <div class="form-group">
                <label>Duration</label>
                <input type="text" class="exp-duration" placeholder="Jan 2023 - Present" value="${data.duration || ''}">
            </div>
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea class="exp-description" rows="3" placeholder="• Developed web applications&#10;• Collaborated with team members&#10;• Improved system performance">${data.description || ''}</textarea>
        </div>
        <button class="btn-remove" onclick="removeItem(this)">Remove</button>
    `;
    container.appendChild(item);
    attachInputListeners(item);
}

function addProjectItem(data = {}) {
    const container = document.getElementById('projectsContainer');
    const item = document.createElement('div');
    item.className = 'dynamic-item project-item';
    item.innerHTML = `
        <div class="form-grid">
            <div class="form-group">
                <label>Project Name</label>
                <input type="text" class="proj-name" placeholder="E-commerce Website" value="${data.name || ''}">
            </div>
            <div class="form-group">
                <label>Technologies</label>
                <input type="text" class="proj-tech" placeholder="React, Node.js, MongoDB" value="${data.tech || ''}">
            </div>
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea class="proj-description" rows="2" placeholder="Brief description of the project and your role">${data.description || ''}</textarea>
        </div>
        <button class="btn-remove" onclick="removeItem(this)">Remove</button>
    `;
    container.appendChild(item);
    attachInputListeners(item);
}

function attachInputListeners(item) {
    const inputs = item.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            updatePreview();
            // Auto-save removed - only real-time preview
        });
    });
}

// ========================================
// REMOVE DYNAMIC ITEM
// ========================================
function removeItem(button) {
    const item = button.closest('.dynamic-item');
    item.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => {
        item.remove();
        updatePreview();
        // Auto-save removed - only real-time preview
    }, 300);
}

// ========================================
// TEMPLATE SWITCHING
// ========================================
function switchTemplate(e) {
    const template = e.target.value;
    const resumePreview = document.getElementById('resumePreview');

    // Remove all template classes
    resumePreview.classList.remove('template1', 'template2', 'template3');

    // Add selected template class
    resumePreview.classList.add(template);

    // For template2, restructure the DOM
    if (template === 'template2') {
        restructureForTemplate2();
    } else {
        restructureForTemplate1();
    }

    updatePreview();
}

function restructureForTemplate2() {
    const resumePreview = document.getElementById('resumePreview');
    const currentHTML = resumePreview.innerHTML;

    resumePreview.innerHTML = `
        <div class="resume-sidebar">
            <div class="resume-header">
                <h1 class="resume-name" id="preview-name">Your Name</h1>
                <div class="resume-title" id="preview-job-title">Job Title</div>
                <div class="resume-contact">
                    <span id="preview-email">email@example.com</span>
                    <span id="preview-phone">+1 234 567 8900</span>
                    <span id="preview-location">Location</span>
                    <span id="preview-linkedin">LinkedIn</span>
                </div>
            </div>
            <div class="resume-section" id="preview-skills-section">
                <h2 class="resume-section-title">Skills</h2>
                <div class="resume-skills" id="preview-skills"></div>
            </div>
        </div>
        <div class="resume-main">
            <div class="resume-section" id="preview-summary-section">
                <h2 class="resume-section-title">Summary</h2>
                <p class="resume-summary" id="preview-summary">Your professional summary will appear here...</p>
            </div>
            <div class="resume-section" id="preview-education-section">
                <h2 class="resume-section-title">Education</h2>
                <div id="preview-education"></div>
            </div>
            <div class="resume-section" id="preview-experience-section">
                <h2 class="resume-section-title">Experience</h2>
                <div id="preview-experience"></div>
            </div>
            <div class="resume-section" id="preview-projects-section">
                <h2 class="resume-section-title">Projects</h2>
                <div id="preview-projects"></div>
            </div>
        </div>
    `;
}

function restructureForTemplate1() {
    const resumePreview = document.getElementById('resumePreview');

    resumePreview.innerHTML = `
        <div class="resume-header">
            <h1 class="resume-name" id="preview-name">Your Name</h1>
            <div class="resume-title" id="preview-job-title">Job Title</div>
            <div class="resume-contact">
                <span id="preview-email">email@example.com</span>
                <span id="preview-phone" class="contact-divider">+1 234 567 8900</span>
                <span id="preview-location" class="contact-divider">Location</span>
                <span id="preview-linkedin" class="contact-divider">LinkedIn</span>
            </div>
        </div>
        <div class="resume-section" id="preview-summary-section">
            <h2 class="resume-section-title">Professional Summary</h2>
            <p class="resume-summary" id="preview-summary">Your professional summary will appear here...</p>
        </div>
        <div class="resume-section" id="preview-education-section">
            <h2 class="resume-section-title">Education</h2>
            <div id="preview-education"></div>
        </div>
        <div class="resume-section" id="preview-experience-section">
            <h2 class="resume-section-title">Work Experience</h2>
            <div id="preview-experience"></div>
        </div>
        <div class="resume-section" id="preview-skills-section">
            <h2 class="resume-section-title">Skills</h2>
            <div class="resume-skills" id="preview-skills"></div>
        </div>
        <div class="resume-section" id="preview-projects-section">
            <h2 class="resume-section-title">Projects</h2>
            <div id="preview-projects"></div>
        </div>
    `;
}

// ========================================
// ZOOM CONTROLS
// ========================================
function adjustZoom(delta) {
    currentZoom = Math.max(0.5, Math.min(1.5, currentZoom + delta));
    const wrapper = document.getElementById('previewWrapper');
    wrapper.style.transform = `scale(${currentZoom})`;
    document.getElementById('zoomLevel').textContent = `${Math.round(currentZoom * 100)}%`;
}

// ========================================
// MOBILE & DESKTOP TABS
// ========================================
function initializeMobileTabs() {
    // Select all tab buttons (both mobile and desktop)
    const tabBtns = document.querySelectorAll('.tab-btn, .tab-btn-desktop');
    const editorPanel = document.getElementById('editorPanel');
    const previewPanel = document.getElementById('previewPanel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;

            // Update active tab for all buttons with same data-tab
            tabBtns.forEach(b => {
                if (b.dataset.tab === tab) {
                    b.classList.add('active');
                } else {
                    b.classList.remove('active');
                }
            });

            // Show/hide panels
            if (tab === 'editor') {
                editorPanel.classList.remove('hidden');
                previewPanel.classList.remove('active');
            } else {
                editorPanel.classList.add('hidden');
                previewPanel.classList.add('active');
            }
        });
    });
}

// ========================================
// PDF DOWNLOAD
// ========================================
function downloadPDF() {
    const button = document.getElementById('downloadBtn');
    const originalText = button.innerHTML;
    button.innerHTML = '<span>⏳</span> Generating...';
    button.disabled = true;

    const element = document.getElementById('resumePreview');

    const opt = {
        margin: 5,
        filename: `${resumeData.personal.fullName || 'Resume'}_Resume.pdf`,
        image: {
            type: 'jpeg',
            quality: 0.98
        },
        html2canvas: {
            scale: 2,
            useCORS: true,
            letterRendering: true,
            logging: false,
            scrollY: 0,
            scrollX: 0
        },
        jsPDF: {
            unit: 'mm',
            format: 'a4',
            orientation: 'portrait'
        }
    };

    html2pdf().set(opt).from(element).save().then(() => {
        button.innerHTML = originalText;
        button.disabled = false;
        showNotification('✅ Resume downloaded successfully!');
    }).catch(err => {
        console.error('PDF generation error:', err);
        button.innerHTML = originalText;
        button.disabled = false;
        showNotification('❌ Error generating PDF. Please try again.');
    });
}

// ========================================
// NOTIFICATION
// ========================================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #7C3AED 0%, #EC4899 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        font-weight: 600;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-10px);
        }
    }
`;
document.head.appendChild(style);

// 1. STATIC DATA CATALOGS
const COURSES = [
    {
        id: 'c1',
        title: 'Social Media & Digital Sales Engine',
        category: 'Digital Marketing',
        duration: '4 Weeks • Beginner',
        description: 'Learn how to turn Instagram, TikTok, and WhatsApp Business into consistent customer acquisition channels on a $0 ad budget.',
        lessons: [
            'Defining Your Ideal Customer Persona',
            'Creating High-Converting Short-Form Video',
            'WhatsApp Business Catalogs & Sales Funnels',
            'Tracking ROI & Customer Retention'
        ]
    },
    {
        id: 'c2',
        title: 'Startup Bookkeeping & Unit Economics',
        category: 'Financial Literacy',
        duration: '3 Weeks • Essential',
        description: 'Separate personal and business cash, price your products for healthy profit margins, and prepare investor-ready cashflow sheets.',
        lessons: [
            'Pricing Formulas: Cost-Plus vs. Value Pricing',
            'Managing Daily Cashflow & Expense Ledgers',
            'Understanding Break-Even & Profit Margins',
            'Preparing Financial Statements for Micro-Grants'
        ]
    },
    {
        id: 'c3',
        title: 'No-Code MVP & Web Launchpad',
        category: 'Tech & Coding',
        duration: '5 Weeks • Hands-On',
        description: 'Build and launch a working web application, booking portal, or e-commerce store in days without writing complex backend code.',
        lessons: [
            'Wireframing User Flows & Prototyping',
            'Building Responsive Landing Pages',
            'Setting Up Online Payments & Forms',
            'Launching & Gathering First 50 User Reviews'
        ]
    },
    {
        id: 'c4',
        title: 'Climate-Smart Urban Agribusiness',
        category: 'Agribusiness',
        duration: '4 Weeks • Practical',
        description: 'Turn small plots or vertical spaces into high-yield hydroponic, mushroom, or poultry micro-enterprises with steady local buyers.',
        lessons: [
            'Selecting High-Margin, Fast-Cycle Crops',
            'Low-Cost Drip Irrigation & Soil Health',
            'B2B Supply Contracts with Hotels & Grocers',
            'Reducing Post-Harvest Waste & Packaging'
        ]
    },
    {
        id: 'c5',
        title: 'Global Freelancing & Remote Service Studio',
        category: 'Freelancing',
        duration: '3 Weeks • Career',
        description: 'Package your design, writing, virtual assistance, or coding skills to win international clients and scale into a youth agency.',
        lessons: [
            'Crafting a High-Trust Portfolio with Sample Work',
            'Winning Proposals on Upwork & LinkedIn',
            'Client Communication & Scope Management',
            'Transitioning from Solo Freelancer to Agency'
        ]
    },
    {
        id: 'c6',
        title: 'Pitching & Grant Writing Mastery',
        category: 'Financial Literacy',
        duration: '2 Weeks • Bootcamp',
        description: 'Craft compelling 3-minute pitch decks and grant applications that stand out to youth innovation funds and angel investors.',
        lessons: [
            'Structuring the Problem-Solution Hook',
            'Demonstrating Market Traction Early',
            'Answering Tough Judge & Investor Questions',
            'Crafting a Clear Use-of-Funds Budget'
        ]
    }
];

const GRANTS = [
    {
        id: 'g1',
        title: 'Youth Green Innovation Seed Grant',
        amount: '$2,500 Equity-Free',
        deadline: 'Rolling Monthly Review',
        eligibility: 'Ages 18–29 • Sustainability, AgriTech, or Clean Energy ventures.'
    },
    {
        id: 'g2',
        title: 'First-Founder Digital Micro-Grant',
        amount: '$1,000 Starter Grant',
        deadline: 'Closes 30th of Month',
        eligibility: 'Ages 16–26 • Tech, e-commerce, or creative service startups.'
    },
    {
        id: 'g3',
        title: 'Community Trade & Vocational Loan',
        amount: '$3,500 @ 0% Interest',
        deadline: 'Quarterly Cohort',
        eligibility: 'Ages 18–30 • Registered youth-led SMEs with 3+ months traction.'
    }
];

const MENTORS = [
    {
        id: 'm1',
        name: 'Grace Okafor',
        initials: 'GO',
        role: 'Founder @ PaySwift Africa',
        specialty: 'Startup Strategy',
        bio: 'Scaled a fintech startup from a university dorm to 80,000 users. Helps youth refine MVPs and go-to-market strategy.'
    },
    {
        id: 'm2',
        name: 'Marcus Vance',
        initials: 'MV',
        role: 'Youth Fund Investment Lead',
        specialty: 'Finance & Grants',
        bio: 'Reviewed over 1,200 youth grant applications. Specializes in unit economics, budgeting, and grant readiness.'
    },
    {
        id: 'm3',
        name: 'Priya Nair',
        initials: 'PN',
        role: 'Senior Product Engineer',
        specialty: 'Tech & Product',
        bio: 'Passionate about helping young builders ship fast web/mobile prototypes and validate tech ideas leanly.'
    },
    {
        id: 'm4',
        name: 'Lucas Fernandez',
        initials: 'LF',
        role: 'Growth & Brand Director',
        specialty: 'Marketing & Sales',
        bio: 'Helped 40+ youth-owned consumer brands master organic storytelling, B2B sales, and community building.'
    },
    {
        id: 'm5',
        name: 'Zainab Al-Mansoor',
        initials: 'ZA',
        role: 'Agri-Supply Chain Advisor',
        specialty: 'Startup Strategy',
        bio: 'Connects young agripreneurs with retail distribution channels, cold-chain partners, and cooperative funding.'
    },
    {
        id: 'm6',
        name: 'Daniel Boateng',
        initials: 'DB',
        role: 'CPA & Small Business Coach',
        specialty: 'Finance & Grants',
        bio: 'Teaches young founders stress-free tax compliance, bookkeeping systems, and sustainable pricing.'
    }
];

// 2. APPLICATION STATE (PERSISTED IN LOCALSTORAGE)
const STORAGE_KEY = 'sparklaunch_youth_state_v1';
let appState = {
    enrolledCourses: {}, // { courseId: [completedLessonIndices] }
    pitch: null,          // { name, problem, solution, market, funding, updatedAt }
    appliedGrants: [],    // ['g1', ...]
    bookedMentors: []     // [{ id, mentorId, mentorName, topic, slot }]
};

function loadState() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        try {
            appState = { ...appState, ...JSON.parse(saved) };
        } catch (e) {
            console.error('Failed to parse saved state', e);
        }
    }
}

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    updateNavBadge();
}

// 3. NAVIGATION & UI HELPERS
function switchView(viewName) {
    document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(`view-${viewName}`).classList.add('active');

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    if (viewName === 'dashboard') renderDashboard();
    if (viewName === 'training') renderCourses();
    if (viewName === 'enterprise') renderGrants();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

function updateNavBadge() {
    const totalItems = Object.keys(appState.enrolledCourses).length +
                       appState.appliedGrants.length +
                       appState.bookedMentors.length +
                       (appState.pitch ? 1 : 0);
    document.getElementById('navBadge').textContent = totalItems;
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('open');
}

// 4. TRAINING HUB LOGIC
let currentCourseFilter = 'All';

function filterCourses(category) {
    currentCourseFilter = category;
    document.querySelectorAll('#courseFilters .filter-chip').forEach(chip => {
        chip.classList.toggle('active', chip.dataset.cat === category);
    });
    renderCourses();
}

function renderCourses() {
    const grid = document.getElementById('coursesGrid');
    const filtered = currentCourseFilter === 'All'
        ? COURSES
        : COURSES.filter(c => c.category === currentCourseFilter);

    grid.innerHTML = filtered.map(course => {
        const isEnrolled = appState.enrolledCourses.hasOwnProperty(course.id);
        const completedCount = isEnrolled ? appState.enrolledCourses[course.id].length : 0;
        const totalLessons = course.lessons.length;
        const pct = Math.round((completedCount / totalLessons) * 100);

        return `
            <div class="card">
                <div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                        <span class="pill pill-indigo">${course.category}</span>
                        <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600;">${course.duration}</span>
                    </div>
                    <h3 style="margin-bottom: 0.5rem; font-size: 1.15rem;">${course.title}</h3>
                    <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem;">${course.description}</p>
                </div>
                <div>
                    ${isEnrolled ? `
                        <div class="progress-wrapper">
                            <div class="progress-meta">
                                <span>Progress (${completedCount}/${totalLessons})</span>
                                <span>${pct}%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${pct}%;"></div>
                            </div>
                        </div>
                        <button class="btn btn-secondary btn-sm" style="width: 100%;" onclick="openCourseModal('${course.id}')">
                            ${pct === 100 ? '✓ Completed (Review)' : 'Continue Lessons →'}
                        </button>
                    ` : `
                        <button class="btn btn-primary btn-sm" style="width: 100%;" onclick="openCourseModal('${course.id}')">
                            View Curriculum & Enroll
                        </button>
                    `}
                </div>
            </div>
        `;
    }).join('');
}

function openCourseModal(courseId) {
    const course = COURSES.find(c => c.id === courseId);
    if (!course) return;

    document.getElementById('modalCourseCat').textContent = course.category;
    document.getElementById('modalCourseTitle').textContent = course.title;
    document.getElementById('modalCourseDesc').textContent = course.description;

    const isEnrolled = appState.enrolledCourses.hasOwnProperty(courseId);
    const completedList = appState.enrolledCourses[courseId] || [];

    const lessonsHtml = course.lessons.map((lesson, idx) => {
        const done = completedList.includes(idx);
        return `
            <div class="lesson-item ${done ? 'completed' : ''}" onclick="toggleLesson('${courseId}', ${idx})">
                <input type="checkbox" ${done ? 'checked' : ''} style="width: 18px; height: 18px; accent-color: var(--secondary); cursor: pointer;">
                <span style="font-weight: 600; font-size: 0.92rem; flex: 1;">Module ${idx + 1}: ${lesson}</span>
                <span style="font-size: 0.78rem; color: var(--text-muted);">${done ? 'Done' : 'Mark complete'}</span>
            </div>
        `;
    }).join('');

    document.getElementById('modalLessonsList').innerHTML = lessonsHtml;

    const enrollBtn = document.getElementById('modalEnrollBtn');
    if (isEnrolled) {
        enrollBtn.textContent = '✓ Enrolled';
        enrollBtn.className = 'btn btn-secondary';
        enrollBtn.onclick = () => closeModal('courseModal');
    } else {
        enrollBtn.textContent = 'Enroll Free Now';
        enrollBtn.className = 'btn btn-primary';
        enrollBtn.onclick = () => {
            appState.enrolledCourses[courseId] = [];
            saveState();
            renderCourses();
            openCourseModal(courseId);
            showToast(`Enrolled in "${course.title}"!`);
        };
    }

    document.getElementById('courseModal').classList.add('open');
}

function toggleLesson(courseId, lessonIdx) {
    if (!appState.enrolledCourses.hasOwnProperty(courseId)) {
        appState.enrolledCourses[courseId] = [];
    }
    const list = appState.enrolledCourses[courseId];
    const pos = list.indexOf(lessonIdx);
    if (pos === -1) {
        list.push(lessonIdx);
        showToast('Lesson marked complete! 🎉');
    } else {
        list.splice(pos, 1);
    }
    saveState();
    renderCourses();
    openCourseModal(courseId);
    if (document.getElementById('view-dashboard').classList.contains('active')) {
        renderDashboard();
    }
}

// 5. STARTUP & GRANTS LOGIC
function fillSamplePitch() {
    document.getElementById('ventureName').value = 'EcoCrate Logistics';
    document.getElementById('ventureProblem').value = 'Small urban grocers lose 25% of fresh produce during transport due to flimsy single-use cardboard boxes.';
    document.getElementById('ventureSolution').value = 'Collapsible, sanitized, reusable plastic crates rented on a low-cost per-delivery subscription model.';
    document.getElementById('ventureMarket').value = 'Independent supermarkets & farm cooperatives ($15/month per 20 crates)';
    document.getElementById('fundingNeeded').value = '2000';
    showToast('Sample startup pitch loaded!');
}

function savePitch(event) {
    event.preventDefault();
    appState.pitch = {
        name: document.getElementById('ventureName').value.trim(),
        problem: document.getElementById('ventureProblem').value.trim(),
        solution: document.getElementById('ventureSolution').value.trim(),
        market: document.getElementById('ventureMarket').value.trim(),
        funding: document.getElementById('fundingNeeded').value,
        updatedAt: new Date().toLocaleDateString()
    };
    saveState();
    renderGrants();
    showToast('Business Pitch saved to your dashboard!');
}

function populatePitchForm() {
    if (!appState.pitch) return;
    document.getElementById('ventureName').value = appState.pitch.name || '';
    document.getElementById('ventureProblem').value = appState.pitch.problem || '';
    document.getElementById('ventureSolution').value = appState.pitch.solution || '';
    document.getElementById('ventureMarket').value = appState.pitch.market || '';
    document.getElementById('fundingNeeded').value = appState.pitch.funding || '';
}

function renderGrants() {
    const container = document.getElementById('grantsList');
    container.innerHTML = GRANTS.map(grant => {
        const applied = appState.appliedGrants.includes(grant.id);
        return `
            <div class="card">
                <div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                        <span class="pill pill-green">${grant.amount}</span>
                        <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600;">${grant.deadline}</span>
                    </div>
                    <h4 style="margin-bottom: 0.35rem;">${grant.title}</h4>
                    <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 1rem;">${grant.eligibility}</p>
                </div>
                <button class="btn ${applied ? 'btn-outline' : 'btn-secondary'} btn-sm"
                        onclick="applyForGrant('${grant.id}')"
                        ${applied ? 'disabled' : ''}>
                    ${applied ? '✓ Application Submitted' : 'Quick Apply with Saved Pitch'}
                </button>
            </div>
        `;
    }).join('');
}

function applyForGrant(grantId) {
    if (!appState.pitch) {
        showToast('Please save your Business Pitch Canvas first!');
        document.getElementById('ventureName').focus();
        return;
    }
    if (!appState.appliedGrants.includes(grantId)) {
        appState.appliedGrants.push(grantId);
        saveState();
        renderGrants();
        showToast(`Application submitted for "${appState.pitch.name}"!`);
    }
}

// 6. MENTORSHIP DIRECTORY LOGIC
let currentMentorFilter = 'All';

function filterMentors(specialty) {
    currentMentorFilter = specialty;
    document.querySelectorAll('#mentorFilters .filter-chip').forEach(chip => {
        chip.classList.toggle('active', chip.dataset.spec === specialty);
    });
    renderMentors();
}

function renderMentors() {
    const grid = document.getElementById('mentorsGrid');
    const filtered = currentMentorFilter === 'All'
        ? MENTORS
        : MENTORS.filter(m => m.specialty === currentMentorFilter);

    grid.innerHTML = filtered.map(mentor => {
        const isBooked = appState.bookedMentors.some(b => b.mentorId === mentor.id);
        return `
            <div class="card">
                <div>
                    <div class="mentor-header">
                        <div class="avatar">${mentor.initials}</div>
                        <div>
                            <h4 style="margin-bottom: 0.15rem;">${mentor.name}</h4>
                            <p style="font-size: 0.83rem; color: var(--text-muted);">${mentor.role}</p>
                        </div>
                    </div>
                    <span class="pill pill-amber" style="margin-bottom: 0.75rem;">${mentor.specialty}</span>
                    <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1.25rem;">${mentor.bio}</p>
                </div>
                <button class="btn ${isBooked ? 'btn-secondary' : 'btn-outline'} btn-sm" style="width: 100%;" onclick="openMentorModal('${mentor.id}')">
                    ${isBooked ? '✓ Session Booked (Add Another)' : 'Book 30-Min Session'}
                </button>
            </div>
        `;
    }).join('');
}

function openMentorModal(mentorId) {
    const mentor = MENTORS.find(m => m.id === mentorId);
    if (!mentor) return;
    document.getElementById('bookingMentorId').value = mentor.id;
    document.getElementById('modalMentorName').textContent = `Session with ${mentor.name}`;
    document.getElementById('bookingTopic').value = '';
    document.getElementById('mentorModal').classList.add('open');
}

function confirmBooking(event) {
    event.preventDefault();
    const mentorId = document.getElementById('bookingMentorId').value;
    const mentor = MENTORS.find(m => m.id === mentorId);
    const topic = document.getElementById('bookingTopic').value.trim();
    const slot = document.getElementById('bookingSlot').value;

    appState.bookedMentors.push({
        id: 'b_' + Date.now(),
        mentorId: mentor.id,
        mentorName: mentor.name,
        topic,
        slot
    });

    saveState();
    renderMentors();
    closeModal('mentorModal');
    showToast(`Booked 1-on-1 with ${mentor.name} (${slot})!`);
}

// 7. PERSONAL DASHBOARD RENDERER
function renderDashboard() {
    const enrolledIds = Object.keys(appState.enrolledCourses);
    let totalCompletedLessons = 0;
    enrolledIds.forEach(id => {
        totalCompletedLessons += appState.enrolledCourses[id].length;
    });

    document.getElementById('dashCourseCount').textContent = enrolledIds.length;
    document.getElementById('dashLessonSummary').textContent = `${totalCompletedLessons} lessons completed`;
    document.getElementById('dashGrantCount').textContent = appState.appliedGrants.length;
    document.getElementById('dashMentorCount').textContent = appState.bookedMentors.length;

    // Active Courses
    const coursesDiv = document.getElementById('dashCoursesContainer');
    if (enrolledIds.length === 0) {
        coursesDiv.innerHTML = `
            <p style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: 1rem;">You haven't enrolled in any training courses yet.</p>
            <button class="btn btn-primary btn-sm" onclick="switchView('training')">Explore Training Hub</button>
        `;
    } else {
        coursesDiv.innerHTML = enrolledIds.map(id => {
            const c = COURSES.find(item => item.id === id);
            if (!c) return '';
            const done = appState.enrolledCourses[id].length;
            const pct = Math.round((done / c.lessons.length) * 100);
            return `
                <div style="padding: 0.9rem; border: 1px solid var(--border-color); border-radius: var(--radius-sm); margin-bottom: 0.75rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                        <strong style="font-size: 0.95rem;">${c.title}</strong>
                        <span style="font-size: 0.82rem; font-weight: 700; color: var(--secondary-hover);">${pct}%</span>
                    </div>
                    <div class="progress-bar" style="margin-bottom: 0.6rem;">
                        <div class="progress-fill" style="width: ${pct}%;"></div>
                    </div>
                    <button class="btn btn-outline btn-sm" onclick="openCourseModal('${c.id}')">Open Modules</button>
                </div>
            `;
        }).join('');
    }

    // Saved Pitch & Grants
    const pitchDiv = document.getElementById('dashPitchContainer');
    if (!appState.pitch) {
        pitchDiv.innerHTML = `
            <p style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: 1rem;">No startup pitch drafted yet.</p>
            <button class="btn btn-secondary btn-sm" onclick="switchView('enterprise')">Create Pitch Canvas</button>
        `;
    } else {
        const grantBadges = appState.appliedGrants.map(gId => {
            const g = GRANTS.find(item => item.id === gId);
            return g ? `<span class="pill pill-green" style="margin-right: 0.4rem; margin-top: 0.4rem;">✓ ${g.title}</span>` : '';
        }).join('');

        pitchDiv.innerHTML = `
            <div style="background: var(--bg-main); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                    <h4 style="color: var(--primary);">${appState.pitch.name}</h4>
                    <span class="pill pill-indigo">Ask: $${appState.pitch.funding}</span>
                </div>
                <p style="font-size: 0.88rem; margin-bottom: 0.4rem;"><strong>Problem:</strong> ${appState.pitch.problem}</p>
                <p style="font-size: 0.88rem; margin-bottom: 0.4rem;"><strong>Solution:</strong> ${appState.pitch.solution}</p>
                <p style="font-size: 0.88rem; margin-bottom: 0.6rem;"><strong>Model:</strong> ${appState.pitch.market}</p>
                ${grantBadges ? `<div style="margin-top: 0.5rem;">${grantBadges}</div>` : ''}
            </div>
            <button class="btn btn-outline btn-sm" style="margin-top: 0.75rem;" onclick="switchView('enterprise')">Edit Pitch / Apply to Grants</button>
        `;
    }

    // Booked Mentors
    const mentorsDiv = document.getElementById('dashMentorsContainer');
    if (appState.bookedMentors.length === 0) {
        mentorsDiv.innerHTML = `
            <p style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: 1rem;">No mentorship calls scheduled.</p>
            <button class="btn btn-outline btn-sm" onclick="switchView('mentorship')">Browse Mentors</button>
        `;
    } else {
        mentorsDiv.innerHTML = appState.bookedMentors.map(b => `
            <div style="padding: 0.75rem; border: 1px solid var(--border-color); border-radius: var(--radius-sm); margin-bottom: 0.6rem; display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;">
                <div>
                    <strong style="font-size: 0.92rem; display: block;">${b.mentorName}</strong>
                    <span style="font-size: 0.82rem; color: var(--text-muted);">${b.slot} • "${b.topic}"</span>
                </div>
                <span class="pill pill-amber">Confirmed</span>
            </div>
        `).join('');
    }
}

function resetDemoData() {
    if (confirm('Clear all saved courses, pitch data, and bookings?')) {
        localStorage.removeItem(STORAGE_KEY);
        appState = { enrolledCourses: {}, pitch: null, appliedGrants: [], bookedMentors: [] };
        document.getElementById('pitchForm').reset();
        updateNavBadge();
        renderCourses();
        renderGrants();
        renderMentors();
        renderDashboard();
        showToast('All dashboard data reset.');
    }
}

// INITIALIZE APP
loadState();
updateNavBadge();
renderCourses();
renderGrants();
renderMentors();
populatePitchForm();
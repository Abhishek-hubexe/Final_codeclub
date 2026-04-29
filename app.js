


// ==================== APP STATE ====================
const STATE = {
    members: [
        {
            id: 'DC001', name: 'Arjun Sharma', email: 'arjun@college.edu', phone: '+91 9876543210', branch: 'Computer Science',
            year: '3rd Year', role: 'Lead', skills: ['React', 'Node.js', 'Python', 'AWS'], emoji: '👨‍💻', color:
                'linear-gradient(135deg, #6C63FF, #FF6584)', attendance: 95, sessionsAttended: 36, linkedin: '#', github: '#', bio:
                'Full Stack Developer and Hackathon Champion with 3+ years of experience.', joined: '2022-08-01'
        },
        {
            id: 'DC002', name: 'Priya Patel', email: 'priya@college.edu', phone: '+91 9876543211', branch: 'Computer Science',
            year: '3rd Year', role: 'Lead', skills: ['ML', 'Python', 'Data Science', 'TensorFlow'], emoji: '👩‍🔬', color:
                'linear-gradient(135deg, #43E97B, #38F9D7)', attendance: 92, sessionsAttended: 35, linkedin: '#', github: '#', bio:
                'Machine Learning enthusiast and Spectrum published researcher.', joined: '2022-08-01'
        },
        {
            id: 'DC003', name: 'Rohan Verma', email: 'rohan@college.edu', phone: '+91 9876543212', branch: 'Electronics', year:
                '4th Year', role: 'Lead', skills: ['IoT', 'Embedded C', 'Arduino', 'MATLAB'], emoji: '🤖', color:
                'linear-gradient(135deg, #FFD700, #FF9A3C)', attendance: 88, sessionsAttended: 33, linkedin: '#', github: '#', bio: 'IoT expert with 5 published papers in Spectrum conferences.', joined: '2021-08-01'
        },
        {
            id: 'DC004', name: 'Sneha Gupta', email: 'sneha@college.edu', phone: '+91 9876543213', branch: 'IT', year: '2nd Year',
            role: 'Core Team', skills: ['UI/UX', 'Figma', 'CSS', 'Adobe XD'], emoji: '🎨', color: 'linear-gradient(135deg, #FF6584, #FFB347)', attendance: 90, sessionsAttended: 34, linkedin: '#', github: '#', bio: 'Creative designer who bridges art and technology.', joined: '2023-08-01'
        },
        {
            id: 'DC005', name: 'Karthik Raja', email: 'karthik@college.edu', phone: '+91 9876543214', branch: 'Computer Science',
            year: '2nd Year', role: 'Core Team', skills: ['Java', 'Spring Boot', 'MySQL', 'Docker'], emoji: '☕', color:
                'linear-gradient(135deg, #A8EDEA, #667eea)', attendance: 85, sessionsAttended: 32, linkedin: '#', github: '#', bio:
                'Backend developer passionate about scalable systems.', joined: '2023-08-01'
        },
        {
            id: 'DC006', name: 'Ananya Singh', email: 'ananya@college.edu', phone: '+91 9876543215', branch: 'Computer Science',
            year: '3rd Year', role: 'Core Team', skills: ['DevOps', 'Docker', 'AWS', 'Kubernetes'], emoji: '☁️', color:
                'linear-gradient(135deg, #f093fb, #f5576c)', attendance: 88, sessionsAttended: 33, linkedin: '#', github: '#', bio:
                'Cloud engineer with AWS and Azure certifications.', joined: '2022-08-01'
        },
        {
            id: 'DC007', name: 'Vikram Nair', email: 'vikram@college.edu', phone: '+91 9876543216', branch: 'Mechanical', year:
                '1st Year', role: 'General Member', skills: ['C++', 'Algorithms', 'Competitive Coding'], emoji: '⚙️', color:
                'linear-gradient(135deg, #4ECDC4, #44CF6C)', attendance: 78, sessionsAttended: 29, linkedin: '#', github: '#', bio:
                'Competitive programmer solving algorithmic challenges.', joined: '2024-08-01'
        },
        {
            id: 'DC008', name: 'Meera Krishnan', email: 'meera@college.edu', phone: '+91 9876543217', branch: 'Electronics', year:
                '2nd Year', role: 'General Member', skills: ['Python', 'Raspberry Pi', 'Electronics'], emoji: '🌟', color:
                'linear-gradient(135deg, #667eea, #764ba2)', attendance: 82, sessionsAttended: 31, linkedin: '#', github: '#', bio:
                'Embedded systems enthusiast who loves making robots.', joined: '2023-08-01'
        },
        {
            id: 'DC009', name: 'Aditya Kumar', email: 'aditya@college.edu', phone: '+91 9876543218', branch: 'IT', year: '3rd Year', role: 'General Member', skills: ['Android', 'Kotlin', 'Firebase', 'Flutter'], emoji: '📱', color:
                'linear-gradient(135deg, #FF9A3C, #FFD700)', attendance: 75, sessionsAttended: 28, linkedin: '#', github: '#', bio:
                'Mobile app developer with 8 published apps on Play Store.', joined: '2022-08-01'
        },
        {
            id: 'DC010', name: 'Ishaan Bose', email: 'ishaan@college.edu', phone: '+91 9876543219', branch: 'Computer Science',
            year: '1st Year', role: 'General Member', skills: ['HTML', 'CSS', 'JavaScript', 'Vue.js'], emoji: '🌐', color:
                'linear-gradient(135deg, #43E97B, #38F9D7)', attendance: 95, sessionsAttended: 36, linkedin: '#', github: '#', bio:
                'Frontend enthusiast building beautiful user interfaces.', joined: '2024-08-01'
        },
        {
            id: 'DC011', name: 'Riya Menon', email: 'riya@college.edu', phone: '+91 9876543220', branch: 'Computer Science', year:
                '4th Year', role: 'Core Team', skills: ['Go', 'Microservices', 'gRPC', 'Redis'], emoji: '🦋', color:
                'linear-gradient(135deg, #FF6B6B, #FFE66D)', attendance: 91, sessionsAttended: 34, linkedin: '#', github: '#', bio:
                'Backend architect building high-performance distributed systems.', joined: '2021-08-01'
        },
        {
            id: 'DC012', name: 'Dev Patel', email: 'dev@college.edu', phone: '+91 9876543221', branch: 'Electronics', year: '3rd Year', role: 'General Member', skills: ['VLSI', 'Verilog', 'Signal Processing'], emoji: '🔌', color:
                'linear-gradient(135deg, #667eea, #FF6584)', attendance: 79, sessionsAttended: 30, linkedin: '#', github: '#', bio:
                'VLSI enthusiast working on chip design projects.', joined: '2022-08-01'
        },
    ],

    sessions: [
        { 
            id: 'S001', title: 'Web Development Basics', date: '2025-01-05', time: '10:00', duration: '2 hours', venue: 'Lab 3, CS Block', presenter: 'Arjun Sharma', type: 'workshop', desc: 'Introduction to HTML, CSS, and JavaScript with live project building.', emoji: '🌐', attendance: 42, capacity: 50, tags: ['HTML', 'CSS', 'JavaScript'],
            recap: [
                { time: '10:00 AM', title: 'Introduction', desc: 'Overview of web technologies and how the internet works.', icon: '👋' },
                { time: '10:30 AM', title: 'HTML5 Structure', desc: 'Learning semantic HTML and building the skeleton of a portfolio.', icon: '🏗️' },
                { time: '11:15 AM', title: 'CSS3 Styling', desc: 'Mastering flexbox, grid, and modern layout techniques.', icon: '🎨' },
                { time: '12:00 PM', title: 'Live Project', desc: 'Students built and deployed their first responsive landing page.', icon: '🚀' }
            ],
            resources: [
                { label: 'Session Slides', url: '#', type: 'pdf' },
                { label: 'GitHub Repository', url: '#', type: 'github' },
                { label: 'HTML/CSS Cheatsheet', url: '#', type: 'link' }
            ],
            photos: ['https://images.unsplash.com/photo-1517694712202-14dd9538aa97', 'https://images.unsplash.com/photo-1531482615713-2afd69097998']
        },
        {
            id: 'S002', title: 'Python & Machine Learning', date: '2025-01-12', time: '11:00', duration: '3 hours', venue:
                'Seminar Hall', presenter: 'Priya Patel', type: 'workshop', desc: 'Hands-on ML with scikit-learn, pandas, and real datasets.', emoji: '🤖', attendance: 38, capacity: 45, tags: ['Python', 'ML', 'scikit-learn'],
            recap: [
                { time: '11:00 AM', title: 'Python for Data Science', desc: 'Quick recap of NumPy and Pandas for data manipulation.', icon: '🐍' },
                { time: '11:45 AM', title: 'Intro to Scikit-Learn', desc: 'Understanding the ML pipeline: Preprocessing to Prediction.', icon: '📊' },
                { time: '12:30 PM', title: 'Linear Regression Lab', desc: 'Building a house price prediction model from scratch.', icon: '🏠' }
            ],
            resources: [
                { label: 'Jupyter Notebook', url: '#', type: 'code' },
                { label: 'Dataset (CSV)', url: '#', type: 'file' }
            ],
            photos: ['https://images.unsplash.com/photo-1555949963-ff9fe0c870eb', 'https://images.unsplash.com/photo-1527474305487-b87b222841cc']
        },
        { 
            id: 'S003', title: 'React.js Workshop', date: '2025-01-18', time: '10:00', duration: '3 hours', venue: 'Lab 1, IT Block', presenter: 'Arjun Sharma', type: 'workshop', desc: 'Build modern web apps with React hooks and state management.', emoji: '⚛️', attendance: 35, capacity: 40, tags: ['React', 'JavaScript', 'Frontend'],
            recap: [
                { time: '10:00 AM', title: 'Thinking in React', desc: 'Component-based architecture and JSX fundamentals.', icon: '💡' },
                { time: '11:00 AM', title: 'Hooks Deep Dive', desc: 'Mastering useState, useEffect and custom hooks.', icon: '⚓' },
                { time: '12:00 PM', title: 'Project Build', desc: 'Creating a real-time task manager with persistence.', icon: '📝' }
            ],
            resources: [
                { label: 'Starter Kit', url: '#', type: 'zip' },
                { label: 'React Docs Recap', url: '#', type: 'link' }
            ],
            photos: ['https://images.unsplash.com/photo-1633356122544-f134324a6cee', 'https://images.unsplash.com/photo-1581291518655-951307503715']
        },
        { 
            id: 'S004', title: 'Cloud Computing Fundamentals', date: '2025-01-25', time: '14:00', duration: '2 hours', venue: 'Lab 2, CS Block', presenter: 'Ananya Singh', type: 'seminar', desc: 'AWS, GCP, and Azure fundamentals for students with hands-on demos.', emoji: '☁️', attendance: 28, capacity: 35, tags: ['AWS', 'Cloud', 'DevOps'],
            recap: [
                { time: '02:00 PM', title: 'Cloud Paradigm', desc: 'IaaS vs PaaS vs SaaS explained with real examples.', icon: '☁️' },
                { time: '02:45 PM', title: 'AWS Console Walkthrough', desc: 'Launching EC2 instances and S3 buckets.', icon: '🛠️' },
                { time: '03:30 PM', title: 'Serverless Intro', desc: 'Writing your first Lambda function.', icon: '⚡' }
            ]
        },
        { 
            id: 'S005', title: 'National Hackathon Prep', date: '2025-02-01', time: '09:00', duration: '4 hours', venue: 'Main Auditorium', presenter: 'Rohan Verma', type: 'hackathon', desc: 'Intensive preparation for the upcoming national hackathon with team formation.', emoji: '🏆', attendance: 45, capacity: 60, tags: ['Hackathon', 'Teamwork', 'Problem Solving'],
            recap: [
                { time: '09:00 AM', title: 'Ideation Workshop', desc: 'Brainstorming solutions for social impact themes.', icon: '💡' },
                { time: '11:00 AM', title: 'Rapid Prototyping', desc: 'Building MVP mocks in under 90 minutes.', icon: '⏱️' },
                { time: '01:00 PM', title: 'Pitch Deck 101', desc: 'How to present your project to judges.', icon: '🎤' }
            ]
        },
        { 
            id: 'S006', title: 'DevOps & CI/CD', date: '2025-02-10', time: '10:00', duration: '2.5 hours', venue: 'Lab 3, CS Block', presenter: 'Ananya Singh', type: 'workshop', desc: 'Docker, GitHub Actions, and deployment pipelines from scratch.', emoji: '⚙️', attendance: 0, capacity: 40, tags: ['DevOps', 'Docker', 'CI/CD'],
            recap: [
                { time: '10:00 AM', title: 'Dockerizing Apps', desc: 'Writing Dockerfiles and managing containers.', icon: '🐳' },
                { time: '11:00 AM', title: 'GitHub Actions', desc: 'Automating tests and deployments on every push.', icon: '🤖' }
            ]
        },
        { 
            id: 'S007', title: 'Open Source Day', date: '2025-02-20', time: '10:00', duration: '5 hours', venue: 'CS Block Corridor', presenter: 'Arjun Sharma', type: 'talk', desc: 'Learn to contribute to open source projects, GitHub workflows, and community.', emoji: '🌟', attendance: 0, capacity: 80, tags: ['Open Source', 'GitHub', 'Community'],
            recap: [
                { time: '10:00 AM', title: 'Git Mastery', desc: 'Advanced branching, merging, and rebase techniques.', icon: '🌿' },
                { time: '12:00 PM', title: 'Your First PR', desc: 'Finding "good first issues" and contributing code.', icon: '🤝' }
            ]
        },
    ],

    leads: [
        { name: 'Arjun Sharma', role: 'Club President', emoji: '👑', dept: '4th Year CSE', desc: 'Full Stack Developer | Hackathon Champion | Google DSC Lead', color: 'linear-gradient(135deg, #6C63FF, #FF6584)', linkedin: '#', github: '#' },
        { name: 'Priya Patel', role: 'Vice President', emoji: '⭐', dept: '3rd Year CSE', desc: 'ML Enthusiast | Spectrum Published | Research Scholar', color: 'linear-gradient(135deg, #43E97B, #38F9D7)', linkedin: '#', github: '#' },
        { name: 'Rohan Verma', role: 'Technical Lead', emoji: '🔧', dept: '4th Year ECE', desc: 'IoT Expert | 5 Spectrum Papers | Embedded Systems Pro', color: 'linear-gradient(135deg, #FFD700, #FF9A3C)', linkedin: '#', github: '#' },
        { name: 'Sneha Gupta', role: 'Design Lead', emoji: '🎨', dept: '3rd Year IT', desc: 'UI/UX Designer | Creative Director | Figma Expert', color: 'linear-gradient(135deg, #FF6584, #FFB347)', linkedin: '#', github: '#' },
        { name: 'Ananya Singh', role: 'Operations Lead', emoji: '📊', dept: '3rd Year CSE', desc: 'DevOps Engineer | AWS Certified | Cloud Architect', color: 'linear-gradient(135deg, #A8EDEA, #667eea)', linkedin: '#', github: '#' },
        { name: 'Karthik Raja', role: 'Events Lead', emoji: '🎪', dept: '2nd Year CSE', desc: 'Event Manager | Community Builder | Backend Dev', color: 'linear-gradient(135deg, #4ECDC4, #44CF6C)', linkedin: '#', github: '#' },
    ],

    attendance: [
        {
            id: 1, studentId: 'DC001', name: 'Arjun Sharma', branch: 'CSE', session: 'Web Development Basics', sessionId: 'S001',
            dateTime: '2025-01-05 10:15 AM', status: 'Present'
        },
        {
            id: 2, studentId: 'DC002', name: 'Priya Patel', branch: 'CSE', session: 'Web Development Basics', sessionId: 'S001',
            dateTime: '2025-01-05 10:08 AM', status: 'Present'
        },
        {
            id: 3, studentId: 'DC003', name: 'Rohan Verma', branch: 'ECE', session: 'Web Development Basics', sessionId: 'S001',
            dateTime: '2025-01-05 10:22 AM', status: 'Present'
        },
        {
            id: 4, studentId: 'DC007', name: 'Vikram Nair', branch: 'MECH', session: 'Web Development Basics', sessionId: 'S001',
            dateTime: '2025-01-05 10:35 AM', status: 'Absent'
        },
        {
            id: 5, studentId: 'DC004', name: 'Sneha Gupta', branch: 'IT', session: 'Python & Machine Learning', sessionId: 'S002',
            dateTime: '2025-01-12 11:05 AM', status: 'Present'
        },
        {
            id: 6, studentId: 'DC005', name: 'Karthik Raja', branch: 'CSE', session: 'Python & Machine Learning', sessionId:
                'S002', dateTime: '2025-01-12 11:18 AM', status: 'Present'
        },
        {
            id: 7, studentId: 'DC006', name: 'Ananya Singh', branch: 'CSE', session: 'React.js Workshop', sessionId: 'S003',
            dateTime: '2025-01-18 10:10 AM', status: 'Present'
        },
        {
            id: 8, studentId: 'DC008', name: 'Meera Krishnan', branch: 'ECE', session: 'Cloud Computing', sessionId: 'S004',
            dateTime: '2025-01-25 14:05 PM', status: 'Present'
        },
        {
            id: 9, studentId: 'DC009', name: 'Aditya Kumar', branch: 'IT', session: 'Cloud Computing', sessionId: 'S004',
            dateTime: '2025-01-25 14:12 PM', status: 'Present'
        },
        {
            id: 10, studentId: 'DC010', name: 'Ishaan Bose', branch: 'CSE', session: 'National Hackathon Prep', sessionId: 'S005',
            dateTime: '2025-02-01 09:08 AM', status: 'Present'
        },
    ],

    gallery: [
        { title: 'Web Development Basics', date: '2025-01-05', type: 'workshop', emoji: '🌐', attendees: 42, desc: 'Intensive HTML, CSS & JS session with live project building' },
        { title: 'Python & Machine Learning', date: '2025-01-12', type: 'workshop', emoji: '🤖', attendees: 38, desc: 'Hands-on machine learning with scikit-learn and real datasets' },
        { title: 'React.js Workshop', date: '2025-01-18', type: 'workshop', emoji: '⚛️', attendees: 35, desc: 'Modern React with hooks, Context API and state management' },
        { title: 'National Hackathon Prep', date: '2024-12-15', type: 'hackathon', emoji: '🏆', attendees: 80, desc: 'DevClub secured 2nd place at National Tech Hackathon 2024' },
        { title: 'Cloud Computing Fundamentals', date: '2025-01-25', type: 'seminar', emoji: '☁️', attendees: 28, desc: 'AWS, GCP and Azure fundamentals with live demos' },
        { title: 'Open Source Day', date: '2024-11-20', type: 'talk', emoji: '🌟', attendees: 55, desc: 'Contributing to GitHub projects and building open source culture' },
        { title: 'IoT Workshop', date: '2024-10-15', type: 'workshop', emoji: '🔌', attendees: 32, desc: 'Building smart devices with Arduino and Raspberry Pi' },
        { title: 'Cybersecurity Talk', date: '2024-09-20', type: 'talk', emoji: '🔐', attendees: 60, desc: 'Ethical hacking, penetration testing, and security practices' },
        { title: 'App Dev Hackathon', date: '2024-08-10', type: 'hackathon', emoji: '📱', attendees: 75, desc: 'College-level mobile app hackathon with cash prizes' },
    ],

    mvv: [
        { icon: '🎯', title: 'Our Mission', desc: 'To foster a collaborative environment where students develop technical skills, build innovative projects, and prepare for successful careers in technology.', color: 'linear-gradient(135deg, rgba(108,99,255,0.15), rgba(255,101,132,0.15))', iconBg: 'linear-gradient(135deg, #6C63FF, #FF6584)' },
        { icon: '👁️', title: 'Our Vision', desc: 'To be the leading student tech organization that bridges the gap between academia and industry, producing world-class developers and innovators.', color: 'linear-gradient(135deg, rgba(67,233,123,0.15), rgba(56,249,215,0.15))', iconBg: 'linear-gradient(135deg, #43E97B, #38F9D7)' },
        { icon: '💎', title: 'Core Values', desc: 'Innovation, collaboration, inclusivity, continuous learning, integrity, and excellence in everything we create and achieve together.', color: 'linear-gradient(135deg, rgba(255,215,0,0.15), rgba(255,154,60,0.15))', iconBg: 'linear-gradient(135deg, #FFD700, #FF9A3C)' },
        { icon: '🤝', title: 'Community', desc: 'We believe in the power of community — every member has a voice, every idea matters, and every person can make a difference.', color: 'linear-gradient(135deg, rgba(255,101,132,0.15), rgba(255,179,71,0.15))', iconBg: 'linear-gradient(135deg, #FF6584, #FFB347)' },
    ],

    goals: [
        {
            icon: '🚀', title: '200+ Members', desc: 'Expand community to 200 active members', current: 142, target: 200, color:
                '#6C63FF'
        },
        {
            icon: '🏆', title: 'Win 5 Hackathons', desc: 'Participate and win 5 national hackathons', current: 4, target: 5,
            color: '#FF6584'
        },
        {
            icon: '📚', title: '50 Sessions', desc: 'Conduct 50 technical sessions this year', current: 38, target: 50, color:
                '#43E97B'
        },
        {
            icon: '🌐', title: 'Open Source', desc: 'Launch 3 open source projects on GitHub', current: 2, target: 3, color:
                '#FFD700'
        },
        {
            icon: '💼', title: 'Placements', desc: 'Help 30+ members get placed at top companies', current: 18, target: 30, color:
                '#FF9A3C'
        },
        {
            icon: '🎓', title: 'Certifications', desc: 'Issue 100 technical certifications to members', current: 67, target: 100,
            color: '#A8EDEA'
        },
    ],

    features: [
        {
            icon: '💻', title: 'Weekly Coding Sessions', desc: 'Hands-on coding practice with real-world problems every week.',
            bg: 'linear-gradient(135deg, rgba(108,99,255,0.12), rgba(255,101,132,0.08))'
        },
        {
            icon: '🏆', title: 'Hackathons', desc: 'Compete in 24-48 hour hackathons to build amazing projects and win prizes.',
            bg: 'linear-gradient(135deg, rgba(255,101,132,0.12), rgba(255,179,71,0.08))'
        },
        {
            icon: '🎓', title: 'Tech Workshops', desc: 'Learn cutting-edge tech from industry experts and senior developers.', bg:
                'linear-gradient(135deg, rgba(67,233,123,0.12), rgba(56,249,215,0.08))'
        },
        {
            icon: '🌐', title: 'Open Source', desc: 'Contribute to open source projects and build your public portfolio.', bg:
                'linear-gradient(135deg, rgba(255,215,0,0.15), rgba(255,154,60,0.08))'
        },
        {
            icon: '🤝', title: 'Networking', desc: 'Connect with alumni, industry professionals, and like-minded peers.', bg:
                'linear-gradient(135deg, rgba(168,237,234,0.15), rgba(108,99,255,0.08))'
        },
        {
            icon: '💼', title: 'Career Prep', desc: 'Resume reviews, mock interviews, and placement assistance for members.', bg:
                'linear-gradient(135deg, rgba(240,147,251,0.12), rgba(245,87,108,0.08))'
        },
    ],

    testimonials: [
        { text: 'DevClub completely transformed my approach to coding. The weekly sessions are amazing and the community is super supportive!', name: 'Rahul M.', role: 'CSE 3rd Year', emoji: '😊', color: 'linear-gradient(135deg, #6C63FF, #FF6584)', stars: 5 },
        { text: 'Got my first internship at a top MNC thanks to the skills I learned and the network I built through DevClub. Forever grateful!', name: 'Preethi S.', role: 'IT 4th Year', emoji: '🌟', color: 'linear-gradient(135deg, #43E97B, #38F9D7)', stars: 5 },
        {
            text: 'The hackathon training sessions here are incredible. Won 2 hackathons after joining. Best club decision ever!',
            name: 'Harsh K.', role: 'ECE 3rd Year', emoji: '🚀', color: 'linear-gradient(135deg, #FFD700, #FF9A3C)', stars: 5
        },
        { text: "As a 1st year student, DevClub gave me the confidence to start my coding journey. The seniors are incredibly helpful and patient.", name: 'Tanya R.', role: 'CSE 1st Year', emoji: '💎', color: 'linear-gradient(135deg, #FF6584, #FFB347)', stars: 5 },
        {
            text: 'The open source initiatives helped me get into GSoC! DevClub is not just a club, it\'s a career launchpad.',
            name: 'Arjun V.', role: 'CSE 4th Year', emoji: '🔥', color: 'linear-gradient(135deg, #A8EDEA, #667eea)', stars: 5
        },
        {
            text: 'Amazing community, amazing sessions. The quality of workshops here rivals professional bootcamps!', name:
                'Sanya B.', role: 'IT 2nd Year', emoji: '⭐', color: 'linear-gradient(135deg, #f093fb, #f5576c)', stars: 5
        },
    ],

    notifications: [
        { icon: '✅', bg: 'rgba(67,233,123,0.15)', text: 'Attendance marked for Session S004', time: '2 min ago' },
        { icon: '👤', bg: 'rgba(108,99,255,0.15)', text: 'New member Priya Sharma registered', time: '15 min ago' },
        { icon: '📅', bg: 'rgba(255,215,0,0.15)', text: 'Session "DevOps & CI/CD" scheduled for Feb 10', time: '1 hr ago' },
    ],

    currentView: 'grid',
    currentMonth: new Date(),
    currentGalleryFilter: 'all',
    attendancePage: 1,
    attendancePerPage: 8,
    sortConfig: {},
    adminLoggedIn: false,
    theme: localStorage.getItem('devclub-theme') || 'light',
    qrInstances: {},
};

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    startLoader();
    checkURLScan();
});

function startLoader() {
    const termBody = document.getElementById('termBody');
    if (!termBody) {
        setTimeout(() => {
            document.getElementById('pageLoader').classList.add('hidden');
            if (typeof initApp === 'function') initApp();
        }, 2000);
        return;
    }

    const bootLines = [
        { text: '> INITIALIZING DEVCLUB KERNEL v2.0...', class: 'info', delay: 200 },
        { text: '> LOADING MODULES: [HTML, CSS, JS, REACT, NODE]', class: 'info', delay: 300 },
        { text: '> ESTABLISHING SECURE CONNECTION TO SPECTRUM...', class: 'warning', delay: 400 },
        { text: '> CONNECTION ESTABLISHED. PING: 12ms', class: 'success', delay: 200 },
        { text: '> MOUNTING VIRTUAL DOM...', class: 'info', delay: 300 },
        { text: '> BYPASSING MAINFRAME FIREWALLS...', class: 'warning', delay: 400 },
        { text: '> ACCESS GRANTED.', class: 'success', delay: 150 },
        { text: '> COMPILING ASSETS...', class: 'info', delay: 300 },
        { text: '> SYSTEM READY. WELCOME TO DEVCLUB.', class: 'success', delay: 400 },
    ];

    let currentLine = 0;

    function addLine() {
        if (currentLine >= bootLines.length) {
            setTimeout(() => {
                termBody.innerHTML = '<div class="glitch-logo-intro">DEVCLUB</div>';
                setTimeout(() => {
                    document.getElementById('pageLoader').classList.add('hidden');
                    if (typeof initApp === 'function') initApp();
                }, 1200);
            }, 600);
            return;
        }

        const lineData = bootLines[currentLine];
        const lineEl = document.createElement('div');
        lineEl.className = `term-line ${lineData.class}`;
        lineEl.textContent = lineData.text;

        const oldCursor = document.querySelector('.term-cursor');
        if (oldCursor) oldCursor.remove();

        const cursor = document.createElement('span');
        cursor.className = 'term-cursor';
        lineEl.appendChild(cursor);

        termBody.appendChild(lineEl);
        currentLine++;

        setTimeout(addLine, lineData.delay);
    }

    setTimeout(addLine, 500);
}

// ==================== LOADER/THEME ====================
function applyTheme() {
    document.documentElement.setAttribute('data-theme', STATE.theme);
    document.getElementById('themeBtn').textContent = STATE.theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
    STATE.theme = STATE.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('devclub-theme', STATE.theme);
    applyTheme();
    showToast('🎨', 'Theme Changed', STATE.theme === 'dark' ? 'Dark mode activated' : 'Light mode activated');
}

// ==================== NAVIGATION ====================
function showPage(pageName) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(a => a.classList.remove('active'));

    const page = document.getElementById('page-' + pageName);
    if (page) { page.classList.add('active'); window.scrollTo({ top: 0, behavior: 'smooth' }); }

    const navEl = document.getElementById('nav-' + pageName);
    if (navEl) navEl.classList.add('active');

    document.getElementById('navLinks').classList.remove('open');
    document.getElementById('mobileOverlay').classList.remove('active');
    document.getElementById('hamburger').classList.remove('open');
}

function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    const overlay = document.getElementById('mobileOverlay');
    const hamburger = document.getElementById('hamburger');
    navLinks.classList.toggle('open');
    overlay.classList.toggle('active');
    hamburger.classList.toggle('open');
}

function initNavScroll() {
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
}

// ==================== PARTICLES ====================
// ==================== NETWORK PARTICLES ====================
function initParticles() {
    const canvas = document.getElementById('networkCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray = [];
    const numberOfParticles = 80;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.size > 0.2) this.size -= 0.01;
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        draw() {
            ctx.fillStyle = 'rgba(6, 182, 212, 0.5)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function init() {
        particlesArray = [];
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
            for (let j = i; j < particlesArray.length; j++) {
                const dx = particlesArray[i].x - particlesArray[j].x;
                const dy = particlesArray[i].y - particlesArray[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(6, 182, 212, ${1 - distance / 100})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                    ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        init();
    });

    init();
    animate();
}

//====================CODE TYPING====================
function startCodeTyping() {
    const
    el = document.getElementById('codeTyping'); if (!el) return; const code = `<span style="color:#e06c75">const</span>
    <span style="color:#e5c07b">DevClub</span> = {
    <span style="color:#98c379">members</span>: <span style="color:#d19a66">142</span>,
    <span style="color:#98c379">sessions</span>: <span style="color:#d19a66">38</span>,
    <span style="color:#98c379">stack</span>: [
    <span style="color:#98c379">'React'</span>, <span style="color:#98c379">'Python'</span>,
    <span style="color:#98c379">'AWS'</span>, <span style="color:#98c379">'ML'</span>
    ],
    <span style="color:#e06c75">build</span>: () => {
    <span style="color:#e5c07b">console</span>.<span style="color:#56b6c2">log</span>(
    <span style="color:#98c379">'🚀 Building Future!'</span>
    );
    }
    };

    <span style="color:#e5c07b">DevClub</span>.<span style="color:#56b6c2">build</span>();
    <span style="color:#c678dd">// 🚀 Building Future!</span>`;
    el.innerHTML = code;
}

// ==================== FEATURES =====================
function renderFeatures() {
    const grid = document.getElementById('featuresGrid');
    if (!grid) return;
    grid.innerHTML = STATE.features.map(f => `
    <div class="feature-card reveal" style="background:${f.bg};">
        <div class="feature-icon" style="background:rgba(108,99,255,0.1);">${f.icon}</div>
        <h3>${f.title}</h3>
        <p>${f.desc}</p>
    </div>
    `).join('');
    initReveal();
}

// ==================== TESTIMONIALS ====================
function renderTestimonials() {
    const grid = document.getElementById('testimonialsGrid');
    if (!grid) return;
    grid.innerHTML = STATE.testimonials.map(t => `
    <div class="testimonial-card reveal">
        <div class="stars">${'⭐'.repeat(t.stars)}</div>
        <p class="testimonial-text">"${t.text}"</p>
        <div class="testimonial-author">
            <div class="author-avatar" style="background:${t.color};">${t.emoji}</div>
            <div>
                <div class="author-name">${t.name}</div>
                <div class="author-role">${t.role}</div>
            </div>
        </div>
    </div>
    `).join('');
}

// ==================== NEXT SESSION ====================
function updateNextSession() {
    const now = new Date();
    const upcoming = STATE.sessions
        .filter(s => new Date(s.date) >= now)
        .sort((a, b) => new Date(a.date) - new Date(b.date))[0];

    if (!upcoming) return;

    const titleEl = document.getElementById('nextSessionTitle');
    titleEl.textContent = `${upcoming.emoji} ${upcoming.title}`;
    titleEl.style.cursor = 'pointer';
    titleEl.onclick = () => renderSessionDetail(upcoming.id);

    document.getElementById('nextSessionDate').textContent = `📅 ${formatDate(upcoming.date)}`;
    document.getElementById('nextSessionTime').textContent = `⏰ ${upcoming.time}`;
    document.getElementById('nextSessionVenue').textContent = `📍 ${upcoming.venue}`;

    // Countdown
    const target = new Date(`${upcoming.date}T${upcoming.time}`);
    function tick() {
        const diff = target - new Date();
        if (diff <= 0) {
            document.getElementById('cDays').textContent = '00';
            document.getElementById('cHours').textContent = '00'; document.getElementById('cMins').textContent = '00'; return;
        } const d = Math.floor(diff / 86400000); const h = Math.floor((diff % 86400000) / 3600000); const m = Math.floor((diff
            % 3600000) / 60000); document.getElementById('cDays').textContent = String(d).padStart(2, '0');
        document.getElementById('cHours').textContent = String(h).padStart(2, '0');
        document.getElementById('cMins').textContent = String(m).padStart(2, '0');
    } tick(); setInterval(tick, 60000);
}
function startCountdown() { updateNextSession(); }
//====================LEADS====================
function renderLeads() {
    const grid = document.getElementById('leadsGrid'); if (!grid) return;
    grid.innerHTML = STATE.leads.map((l, i) => `
        <div class="lead-card reveal">
            <div class="lead-card-top" style="background:${l.color};"></div>
            <div class="lead-avatar-wrap">
                <div class="lead-avatar" style="background:${l.color};">${l.emoji}</div>
            </div>
            <div class="lead-card-body">
                <div class="lead-name" contenteditable="true">${l.name}</div>
                <div class="lead-role" contenteditable="true">${l.role}</div>
                <div class="lead-desc" contenteditable="true">${l.desc}</div>
                <div class="lead-social">
                    <a href="${l.linkedin}" class="lead-social-btn" title="LinkedIn">💼</a>
                    <a href="${l.github}" class="lead-social-btn" title="GitHub">🐙</a>
                    <button class="lead-social-btn" onclick="removeLead(${i})" title="Remove">🗑️</button>
                </div>
            </div>
        </div>
        `).join('');
}

function addLead() {
    const name = document.getElementById('nl-name').value.trim();
    const role = document.getElementById('nl-role').value.trim();
    if (!name || !role) { showToast('⚠️', 'Missing Fields', 'Please fill in name and role'); return; }

    const colors = ['linear-gradient(135deg, #6C63FF, #FF6584)', 'linear-gradient(135deg, #43E97B, #38F9D7)',
        'linear-gradient(135deg, #FFD700, #FF9A3C)', 'linear-gradient(135deg, #FF6584, #FFB347)',
        'linear-gradient(135deg, #A8EDEA, #667eea)', 'linear-gradient(135deg, #4ECDC4, #44CF6C)'];

    STATE.leads.push({
        name, role,
        emoji: document.getElementById('nl-emoji').value || '⭐',
        dept: document.getElementById('nl-dept').value || 'Member',
        desc: document.getElementById('nl-bio').value || '',
        color: colors[STATE.leads.length % colors.length],
        linkedin: document.getElementById('nl-linkedin').value || '#',
        github: '#'
    });

    renderLeads();
    closeModal('addLeadModal');
    showToast('✅', 'Lead Added', `${name} added as ${role}`);
    ['nl-name', 'nl-role', 'nl-emoji', 'nl-dept', 'nl-bio', 'nl-linkedin'].forEach(id =>
        document.getElementById(id).value = '');
}

function removeLead(i) {
    STATE.leads.splice(i, 1);
    renderLeads();
    showToast('🗑️', 'Lead Removed', 'Lead has been removed');
}

// ==================== MVV ====================
function renderMVV() {
    const grid = document.getElementById('mvvGrid');
    if (!grid) return;
    grid.innerHTML = STATE.mvv.map(m => `
        <div class="mvv-card reveal">
            <div class="mvv-icon" style="background:${m.iconBg};">${m.icon}</div>
            <h3 contenteditable="true">${m.title}</h3>
            <p contenteditable="true">${m.desc}</p>
        </div>
        `).join('');
}

// ==================== GOALS ====================
function renderGoals() {
    const grid = document.getElementById('goalsGrid');
    if (!grid) return;
    grid.innerHTML = STATE.goals.map(g => {
        const pct = Math.round((g.current / g.target) * 100);
        return `
        <div class="goal-card reveal">
            <div class="goal-header">
                <span class="goal-icon">${g.icon}</span>
                <span class="goal-title" contenteditable="true">${g.title}</span>
            </div>
            <p class="goal-desc" contenteditable="true">${g.desc}</p>
            <div class="goal-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width:${pct}%; background:${g.color};"></div>
                </div>
                <div class="progress-text" style="color:${g.color};">${g.current}/${g.target} — ${pct}%</div>
            </div>
        </div>
        `;
    }).join('');
}

// ==================== GALLERY ====================
const galleryColors = [
    'linear-gradient(135deg, #FF6B6B, #FFE66D)',
    'linear-gradient(135deg, #4ECDC4, #44CF6C)',
    'linear-gradient(135deg, #A8EDEA, #FED6E3)',
    'linear-gradient(135deg, #D299C2, #FEF9D7)',
    'linear-gradient(135deg, #667eea, #764ba2)',
    'linear-gradient(135deg, #f093fb, #f5576c)',
    'linear-gradient(135deg, #43E97B, #38F9D7)',
    'linear-gradient(135deg, #FFD700, #FF9A3C)'
];

function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;
    const toRender = window.currentGalleryFilter && window.currentGalleryFilter !== 'all'
        ? STATE.gallery.filter(g => g.type === window.currentGalleryFilter)
        : STATE.gallery;

    grid.innerHTML = toRender.map((g, i) => {
        const color = galleryColors[i % galleryColors.length];
        return `
                <div class="gallery-card reveal" onclick="renderSessionDetail('${g.id || 'S00'+(i+1)}')">
                    <div class="gallery-img-placeholder" style="background:${color};">
                        <span style="font-size: 3rem;">${g.emoji}</span>
                    </div>
                    <div class="gallery-info">
                        <span class="gallery-tag">${g.type.toUpperCase()}</span>
                        <h3>${g.title}</h3>
                        <p>${g.desc}</p>
                        <div class="gallery-meta">
                            <span>📅 ${g.date}</span>
                            <span>👥 ${g.attendees} attended</span>
                        </div>
                    </div>
                </div>
                `;
    }).join('');
    initReveal();
}

function filterGallery(type, btn) {
    window.currentGalleryFilter = type;
    document.querySelectorAll('.filter-chip').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderGallery();
}

// ==================== MEMBERS ====================
function renderMembers(data = STATE.members) {
    const grid = document.getElementById('membersGrid');
    if (!grid) return;
    grid.innerHTML = data.map(m => `
            <div class="member-card reveal">
                <div class="member-banner" style="background:${m.color};"></div>
                <div class="member-avatar-wrap">
                    <div class="member-avatar" style="background:${m.color};">${m.emoji}</div>
                </div>
                <div class="member-info">
                    <h3>${m.name}</h3>
                    <p class="member-role">${m.role}</p>
                    <p class="member-branch">${m.branch} • ${m.year}</p>
                    <p class="member-bio">${m.bio}</p>
                    <div class="member-skills">
                        ${m.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
                    </div>
                </div>
            </div>
            `).join('');
    const countEl = document.getElementById('membersCount');
    if (countEl) countEl.textContent = `Showing ${data.length} members`;
    initReveal();
}

function searchMembers(query) {
    query = query.toLowerCase();
    const filtered = STATE.members.filter(m => m.name.toLowerCase().includes(query) || m.skills.join(' ').toLowerCase().includes(query) || m.branch.toLowerCase().includes(query));
    renderMembers(filtered);
}

function filterMembersByRole(role) {
    if (role === 'all') renderMembers(STATE.members);
    else renderMembers(STATE.members.filter(m => m.role === role || (role === 'General Member' && m.role === 'General Member')));
}

function filterMembersByBranch(branch) {
    if (branch === 'all') renderMembers(STATE.members);
    else renderMembers(STATE.members.filter(m => m.branch.includes(branch)));
}

function setView(viewType) {
    const grid = document.getElementById('membersGrid');
    const gridBtn = document.getElementById('gridViewBtn');
    const listBtn = document.getElementById('listViewBtn');
    if (viewType === 'list') {
        grid.classList.add('list-view');
        listBtn.classList.add('active');
        gridBtn.classList.remove('active');
    } else {
        grid.classList.remove('list-view');
        gridBtn.classList.add('active');
        listBtn.classList.remove('active');
    }
}

// ==================== CALENDAR ====================
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

function renderCalendar() {
    const grid = document.getElementById('calGrid');
    const title = document.getElementById('calMonthTitle');
    if (!grid || !title) return;

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    title.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    grid.innerHTML = '';

    const today = new Date();

    for (let i = 0; i < firstDay; i++) {
        grid.innerHTML += `<div class="cal-day empty"></div>`;
    }

    for (let i = 1; i <= daysInMonth; i++) {
        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
        const sessionsOnDay = STATE.sessions.filter(s => s.date === dateStr);

        let dayClasses = "cal-day";
        if (i === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear()) {
            dayClasses += " today";
        }

        let dotsHtml = sessionsOnDay.map(s => {
            const typeClass = s.type === 'hackathon' ? 'hack-dot' : 'session-dot-leg';
            return `<div class="leg-dot ${typeClass}" title="${s.title}"></div>`;
        }).join('');

        grid.innerHTML += `
                <div class="${dayClasses}">
                    <span class="day-num">${i}</span>
                    <div class="day-dots">${dotsHtml}</div>
                </div>`;
    }
}

function changeMonth(dir) {
    currentMonth += dir;
    if (currentMonth > 11) { currentMonth = 0; currentYear++; }
    if (currentMonth < 0) { currentMonth = 11; currentYear--; }
    renderCalendar();
}

function goToToday() {
    currentMonth = new Date().getMonth();
    currentYear = new Date().getFullYear();
    renderCalendar();
}

function renderSessionsList() {
    const list = document.getElementById('sessionsList');
    if (!list) return;
    const upcoming = STATE.sessions.filter(s => new Date(s.date) >= new Date()).sort((a, b) => new Date(a.date) - new Date(b.date));
    list.innerHTML = upcoming.map(s => `
                <div class="sidebar-session">
                    <div class="session-date-box">
                        <span class="m">${new Date(s.date).toLocaleString('default', { month: 'short' })}</span>
                        <span class="d">${s.date.split('-')[2]}</span>
                    </div>
                    <div>
                        <strong>${s.title}</strong>
                        <div style="font-size:0.8rem; color:var(--text-muted);">${s.time} • ${s.venue}</div>
                    </div>
                </div>
            `).join('');
}

// ==================== ID CARDS ====================
function renderIDCards(data = STATE.members) {
    const grid = document.getElementById('idCardsGrid');
    if (!grid) return;
    grid.innerHTML = data.map((m, i) => {
        const colors = [
            'linear-gradient(135deg, #6C63FF, #FF6584)',
            'linear-gradient(135deg, #43E97B, #38F9D7)',
            'linear-gradient(135deg, #FFD700, #FF9A3C)',
            'linear-gradient(135deg, #FF6584, #FFB347)',
            'linear-gradient(135deg, #A8EDEA, #667eea)'
        ];
        const themeColor = colors[i % colors.length];

        return `
                <div class="id-card reveal">
                    <div class="id-card-inner">
                        <div class="id-front" style="background: var(--bg-card); border-top: 5px solid transparent; border-image: ${themeColor} 1;">
                            <div class="id-header">
                                <div>⚡ DevClub</div>
                                <div>${m.year}</div>
                            </div>
                            <div class="id-body">
                                <div class="id-avatar" style="background:${themeColor};">${m.emoji}</div>
                                <h2>${m.name}</h2>
                                <p class="id-role">${m.role}</p>
                                <p class="id-branch">${m.branch}</p>
                            </div>
                            <div class="id-footer">
                                <span>ID: ${m.id}</span>
                                <span>Blood: O+</span>
                            </div>
                        </div>
                    </div>
                </div>
                `;
    }).join('');
    initReveal();
}

function searchIDCards(query) {
    query = query.toLowerCase();
    const filtered = STATE.members.filter(m => m.name.toLowerCase().includes(query) || m.id.toLowerCase().includes(query));
    renderIDCards(filtered);
}

function filterCardsByTheme(themeIdx) {
    if (themeIdx === 'all') {
        renderIDCards(STATE.members);
    } else {
        renderIDCards(STATE.members.slice(themeIdx, parseInt(themeIdx) + 2));
    }
}

// ==================== QR & ADMIN ====================
function populateQRDropdown() {
    const select = document.getElementById('qrSessionSelect');
    if (!select) return;
    select.innerHTML = '<option value="">-- Choose a Session --</option>' +
        STATE.sessions.map(s => `<option value="${s.id}">${s.date}: ${s.title}</option>`).join('');
}

function generateQR() {
    const sessionId = document.getElementById('qrSessionSelect').value;
    const display = document.getElementById('qrDisplayArea');
    const qrcodeDiv = document.getElementById('qrcode');

    if (!sessionId) {
        display.innerHTML = `<div class="qr-placeholder"><span>📱</span><p>Select a session to generate QR</p></div>`;
        return;
    }

    const session = STATE.sessions.find(s => s.id === sessionId);
    const qrData = `https://devclub.college.edu/attend?s=${sessionId}`;

    qrcodeDiv.innerHTML = '';
    qrcodeDiv.style.display = 'block'; // Make it temporarily visible for library to work well
    qrcodeDiv.style.position = 'absolute';
    qrcodeDiv.style.opacity = '0';
    qrcodeDiv.style.pointerEvents = 'none';

    new QRCode(qrcodeDiv, {
        text: qrData,
        width: 200,
        height: 200,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    display.innerHTML = `<div class="loader-logo" style="animation: spin 1s infinite linear; font-size: 2rem;">⚡</div><p>Generating...</p>`;
    
    setTimeout(() => {
        const qrImg = qrcodeDiv.querySelector('img') || qrcodeDiv.querySelector('canvas');
        if (qrImg) {
            display.innerHTML = '';
            const cloned = qrImg.cloneNode(true);
            cloned.style.display = 'block';
            cloned.style.margin = '0 auto';
            cloned.style.maxWidth = '100%';
            display.appendChild(cloned);
            document.getElementById('qrHint').textContent = `Scan to mark attendance for: ${session.title}`;
        } else {
            display.innerHTML = '<p style="color:red;">Error generating QR. Try again.</p>';
        }
        qrcodeDiv.style.display = 'none';
    }, 600);

    const stats = document.getElementById('qrScanStats');
    if (stats) {
        stats.innerHTML = `
                    <div class="highlight"><span class="h-num">${Math.floor(Math.random() * 50) + 10}</span><span class="h-label">Scans Today</span></div>
                    <div class="highlight"><span class="h-num">85%</span><span class="h-label">Avg Rate</span></div>
                `;
    }
}

function populateSessionFilters() {
    const filter = document.getElementById('sessionFilter');
    if (!filter) return;
    STATE.sessions.forEach(s => {
        filter.innerHTML += `<option value="${s.id}">${s.title}</option>`;
    });
}

// ==================== NAVIGATION & SPA ====================
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

    const page = document.getElementById('page-' + pageId);
    const nav = document.getElementById('nav-' + pageId);

    if (page) page.classList.add('active');
    if (nav) nav.classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.classList.add('page-transitioning');
    setTimeout(() => document.body.classList.remove('page-transitioning'), 220);

    const navLinks = document.getElementById('navLinks');
    const overlay = document.getElementById('mobileOverlay');
    if (navLinks) navLinks.classList.remove('open');
    if (overlay) overlay.classList.remove('active');

    setTimeout(initReveal, 100);
}

function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('open');
    document.getElementById('mobileOverlay').classList.toggle('active');
}

function toggleTheme() {
    document.body.classList.toggle('light-mode');
    const btn = document.getElementById('themeBtn');
    if (document.body.classList.contains('light-mode')) {
        btn.textContent = '☀️';
    } else {
        btn.textContent = '🌙';
    }
}

// ==================== UTILS & EFFECTS ====================
function initReveal() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(r => {
        const windowHeight = window.innerHeight;
        const elementTop = r.getBoundingClientRect().top;
        const elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
            r.classList.add('active');
        }
    });
}

function initScrollEffects() {
    window.addEventListener('scroll', () => {
        initReveal();
        const nav = document.getElementById('navbar');
        if (window.scrollY > 50) {
            nav.style.background = 'var(--bg-nav)';
            nav.style.boxShadow = 'var(--shadow-md)';
        } else {
            nav.style.background = 'transparent';
            nav.style.boxShadow = 'none';
        }

        const backToTop = document.getElementById('backToTop');
        if (backToTop) {
            if (window.scrollY > 500) backToTop.style.display = 'block';
            else backToTop.style.display = 'none';
        }
    });
}

function formatDate(dateStr) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString(undefined, options);
}

// ==================== INIT ====================
function initApp() {
    loadEdits(); // Load persistent edits

    // Terminal Boot Sequence
    const loader = document.getElementById('pageLoader');
    const termBody = document.getElementById('termBody');

    if (loader && termBody) {
        const bootLines = [
            "> INITIALIZING SPECTRUM CORE...",
            "> const branch = new SpectrumBranch({ mode: 'maxed' });",
            "<span class='term-success'>[OK] CONNECTED TO MAINFRAME</span>",
            "> branch.initialize();",
            "> DECRYPTING ASSETS...",
            "<span class='term-warn'>[WARN] QUANTUM ANOMALY DETECTED</span>",
            "> BYPASSING SECURITY PROTOCOLS...",
            "<span class='term-success'>[OK] ACCESS GRANTED. WELCOME.</span>"
        ];

        let lineIdx = 0;

        function printLine() {
            if (lineIdx < bootLines.length) {
                const line = document.createElement('div');
                line.className = 'term-line';
                line.innerHTML = bootLines[lineIdx];
                termBody.appendChild(line);
                lineIdx++;
                setTimeout(printLine, Math.random() * 200 + 100);
            } else {
                setTimeout(() => {
                    loader.classList.add('hidden');
                    setTimeout(() => loader.style.display = 'none', 800);
                }, 500);
            }
        }
        setTimeout(printLine, 300);
    } else {
        if (loader) loader.style.display = 'none';
    }

    if (typeof initParticles === 'function') initParticles();
    if (typeof startCodeTyping === 'function') startCodeTyping();
    if (typeof renderFeatures === 'function') renderFeatures();
    if (typeof renderTestimonials === 'function') renderTestimonials();
    if (typeof updateNextSession === 'function') updateNextSession();
    if (typeof startCountdown === 'function') startCountdown();
    if (typeof renderLeads === 'function') renderLeads();
    if (typeof renderMVV === 'function') renderMVV();
    if (typeof renderGoals === 'function') renderGoals();

    renderGallery();
    renderMembers();
    renderCalendar();
    renderSessionsList();
    renderIDCards();
    populateQRDropdown();
    populateSessionFilters();
    initScrollEffects();

    showPage('home');
}

// ==================== SESSION DETAIL ====================
function renderSessionDetail(sessionId) {
    const session = STATE.sessions.find(s => s.id === sessionId);
    if (!session) return;

    const modal = document.getElementById('sessionDetailModal');
    const content = document.getElementById('sessionDetailContent');
    if (!modal || !content) return;

    const attendanceList = STATE.attendance.filter(a => a.sessionId === sessionId);
    const presentCount = attendanceList.filter(a => a.status === 'Present').length;

    content.innerHTML = `
        <div class="session-detail-layout">
            <div class="session-detail-header">
                <div class="detail-badge">${session.type.toUpperCase()}</div>
                <h2>${session.emoji} ${session.title}</h2>
                <div class="detail-meta">
                    <span>📅 ${formatDate(session.date)}</span>
                    <span>⏰ ${session.time} (${session.duration})</span>
                    <span>📍 ${session.venue}</span>
                    <span>👤 By ${session.presenter}</span>
                </div>
            </div>

            <div class="detail-grid">
                <div class="detail-main">
                    ${session.recap ? `
                        <section class="detail-section">
                            <h3>📜 What Happened</h3>
                            <div class="timeline">
                                ${session.recap.map(event => `
                                    <div class="timeline-item">
                                        <div class="timeline-icon">${event.icon}</div>
                                        <div class="timeline-content">
                                            <div class="timeline-time">${event.time}</div>
                                            <h4>${event.title}</h4>
                                            <p>${event.desc}</p>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </section>
                    ` : `
                        <section class="detail-section">
                            <h3>📝 Description</h3>
                            <p>${session.desc}</p>
                        </section>
                    `}

                    ${session.photos && session.photos.length ? `
                        <section class="detail-section">
                            <h3>📸 Gallery</h3>
                            <div class="detail-gallery">
                                ${session.photos.map(p => `<img src="${p}" alt="Session photo" class="gallery-img" onclick="window.open('${p}')">`).join('')}
                            </div>
                        </section>
                    ` : ''}
                </div>

                <div class="detail-sidebar">
                    <section class="detail-section">
                        <h3>🔗 Resources</h3>
                        <div class="resource-list">
                            ${(session.resources || []).map(r => `
                                <a href="${r.url}" class="resource-card">
                                    <span class="res-icon">${r.type === 'github' ? '🐙' : r.type === 'pdf' ? '📄' : '🔗'}</span>
                                    <span>${r.label}</span>
                                </a>
                            `).join('')}
                            ${!(session.resources || []).length ? '<p style="color:var(--text-light); font-size:0.85rem;">No resources shared yet.</p>' : ''}
                        </div>
                    </section>

                    <section class="detail-section">
                        <h3>📊 Attendance</h3>
                        <div class="detail-stats">
                            <div class="stat-box">
                                <span class="stat-num">${presentCount || session.attendance}</span>
                                <span class="stat-label">Attended</span>
                            </div>
                            <div class="stat-box">
                                <span class="stat-num">${session.capacity}</span>
                                <span class="stat-label">Capacity</span>
                            </div>
                        </div>
                        <div class="progress-bar" style="margin-top:1rem; height:8px;">
                            <div class="progress-fill" style="width:${Math.round(((presentCount || session.attendance) / session.capacity) * 100)}%;"></div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    `;

    openModal('sessionDetailModal');
}

window.onload = initApp;

// ==================== MODALS ====================
function openModal(id) {
    const m = document.getElementById(id);
    if (m) {
        m.style.display = 'flex';
        setTimeout(() => m.classList.add('active'), 10);
        document.body.style.overflow = 'hidden';
    }
}
function closeModal(id) {
    const m = document.getElementById(id);
    if (m) {
        m.classList.remove('active');
        setTimeout(() => m.style.display = 'none', 300);
        document.body.style.overflow = '';
    }
}
window.addEventListener('click', e => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('active');
        setTimeout(() => e.target.style.display = 'none', 300);
        document.body.style.overflow = '';
    }
});

// ==================== ADMIN PORTAL ====================
// ==================== ADMIN PORTAL ====================
function togglePassword(btn) {
    const input = btn.previousElementSibling;
    if (input.type === 'password') {
        input.type = 'text';
        btn.textContent = '🙈';
    } else {
        input.type = 'password';
        btn.textContent = '👁';
    }
}

function adminLogin() {
    const user = document.getElementById('adminUser').value;
    const pass = document.getElementById('adminPass').value;

    if (user === 'admin' && pass === 'devclub2025') {
        STATE.adminLoggedIn = true;
        document.getElementById('adminLogin').style.display = 'none';
        document.getElementById('adminDashboard').style.display = 'block';
        showToast('🔓', 'Access Granted', 'Welcome to the Admin Portal');
        initAdminDashboard();
        document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'block');
    } else {
        showToast('❌', 'Access Denied', 'Invalid credentials');
    }
}

function adminLogout() {
    STATE.adminLoggedIn = false;
    document.getElementById('adminLogin').style.display = 'flex';
    document.getElementById('adminDashboard').style.display = 'none';
    document.getElementById('adminUser').value = '';
    document.getElementById('adminPass').value = '';
    showToast('🔒', 'Logged Out', 'Successfully logged out');
    document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'none');
}
// ==================== ADMIN NAVIGATION ====================
function switchAdminTab(tabId, btn) {
    document.querySelectorAll('.admin-tab').forEach(t => t.style.display = 'none');
    document.querySelectorAll('.sidebar-item').forEach(b => b.classList.remove('active'));

    const targetTab = document.getElementById('admin-tab-' + tabId);
    if (targetTab) targetTab.style.display = 'block';
    if (btn) btn.classList.add('active');

    if (tabId === 'calendar') renderAdminCalendar();
    if (tabId === 'dashboard') initAdminDashboard();
    if (tabId === 'sessions-mgmt') renderSessionsTable();
    if (tabId === 'members-mgmt') renderMembersMgmt();
}

function toggleNotifications() {
    const panel = document.getElementById('notifPanel');
    if (panel) panel.classList.toggle('open');
}

// ==================== ADMIN CALENDAR ====================
let adminCurrentMonth = new Date().getMonth();
let adminCurrentYear = new Date().getFullYear();

function renderAdminCalendar() {
    const grid = document.getElementById('adminCalGrid');
    const title = document.getElementById('adminCalMonthTitle');
    if (!grid || !title) return;

    const firstDay = new Date(adminCurrentYear, adminCurrentMonth, 1).getDay();
    const daysInMonth = new Date(adminCurrentYear, adminCurrentMonth + 1, 0).getDate();
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    title.textContent = `${monthNames[adminCurrentMonth]} ${adminCurrentYear}`;
    grid.innerHTML = '';

    const today = new Date();

    for (let i = 0; i < firstDay; i++) {
        grid.innerHTML += `<div class="cal-day empty"></div>`;
    }

    for (let i = 1; i <= daysInMonth; i++) {
        const dateStr = `${adminCurrentYear}-${String(adminCurrentMonth + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
        const sessionsOnDay = STATE.sessions.filter(s => s.date === dateStr);

        let dayClasses = "cal-day admin-cal-day";
        if (i === today.getDate() && adminCurrentMonth === today.getMonth() && adminCurrentYear === today.getFullYear()) {
            dayClasses += " today";
        }

        let sessionsHtml = sessionsOnDay.map(s => {
            return `<div class="admin-cal-session" title="${s.title}">${s.title}</div>`;
        }).join('');

        grid.innerHTML += `
        <div class="${dayClasses}" onclick="openAddSessionWithDate('${dateStr}')">
            <span class="day-num">${i}</span>
            <div class="day-content">${sessionsHtml}</div>
            <div class="add-indicator">+</div>
        </div>`;
    }
}

function changeAdminMonth(dir) {
    adminCurrentMonth += dir;
    if (adminCurrentMonth > 11) { adminCurrentMonth = 0; adminCurrentYear++; }
    if (adminCurrentMonth < 0) { adminCurrentMonth = 11; adminCurrentYear--; }
    renderAdminCalendar();
}

function goTodayAdmin() {
    adminCurrentMonth = new Date().getMonth();
    adminCurrentYear = new Date().getFullYear();
    renderAdminCalendar();
}

function openAddSessionWithDate(date) {
    openModal('addSessionModal');
    const dateInput = document.getElementById('ns-date');
    if (dateInput) dateInput.value = date;
}

function initAdminDashboard() {
    const dDate = document.getElementById('adminDate');
    if (dDate) dDate.textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    const statsEl = document.getElementById('dashboardStats');
    if (statsEl) {
        const totalSessions = STATE.sessions.length;
        const totalMembers = STATE.members.length;
        const avgAttendance = Math.round(STATE.members.reduce((s, m) => s + m.attendance, 0) / totalMembers);
        const presentCount = STATE.attendance.filter(a => a.status === 'Present').length;
        statsEl.innerHTML = `
            <div class="dash-stat"><span class="dash-stat-icon">👥</span><span class="dash-stat-num" style="color:var(--primary)">${totalMembers}</span><span class="dash-stat-label">Total Members</span><div class="dash-stat-glow" style="background:var(--gradient-1)"></div></div>
            <div class="dash-stat"><span class="dash-stat-icon">📅</span><span class="dash-stat-num" style="color:#5ec4d2">${totalSessions}</span><span class="dash-stat-label">Sessions Held</span><div class="dash-stat-glow" style="background:var(--gradient-2)"></div></div>
            <div class="dash-stat"><span class="dash-stat-icon">📊</span><span class="dash-stat-num" style="color:#d4a55e">${avgAttendance}%</span><span class="dash-stat-label">Avg Attendance</span><div class="dash-stat-glow" style="background:var(--gradient-3)"></div></div>
            <div class="dash-stat"><span class="dash-stat-icon">✅</span><span class="dash-stat-num" style="color:#43E97B">${presentCount}</span><span class="dash-stat-label">Attendance Records</span><div class="dash-stat-glow" style="background:linear-gradient(135deg,#43E97B,#38F9D7)"></div></div>
        `;
    }

    const actFeed = document.getElementById('activityFeed');
    if (actFeed) {
        actFeed.innerHTML = STATE.notifications.map(n => `
            <div class="activity-item">
                <div class="activity-icon" style="background:${n.bg}">${n.icon}</div>
                <div class="activity-text"><div class="activity-desc">${n.text}</div><div class="activity-time">${n.time}</div></div>
            </div>`).join('');
    }

    const topEl = document.getElementById('topAttendees');
    if (topEl) {
        const sorted = [...STATE.members].sort((a, b) => b.attendance - a.attendance).slice(0, 5);
        const colors = ['linear-gradient(135deg,#FFD700,#FF9A3C)', 'linear-gradient(135deg,#C0C0C0,#A8A8A8)', 'linear-gradient(135deg,#CD7F32,#B86A1F)', 'linear-gradient(135deg,#6C63FF,#FF6584)', 'linear-gradient(135deg,#43E97B,#38F9D7)'];
        topEl.innerHTML = sorted.map((m, i) => `
            <div class="attendee-item">
                <div class="attendee-rank" style="background:${colors[i]}">${i + 1}</div>
                <div class="attendee-avatar" style="background:${m.color}">${m.emoji}</div>
                <div class="attendee-info"><div class="attendee-name">${m.name}</div><div class="attendee-pct">${m.attendance}% attendance</div></div>
                <div class="attendee-bar"><div class="attendee-fill" style="width:${m.attendance}%"></div></div>
            </div>`).join('');
    }

    const upEl = document.getElementById('upcomingSessionsDash');
    if (upEl) {
        const upcoming = STATE.sessions.filter(s => new Date(s.date) >= new Date()).slice(0, 4);
        upEl.innerHTML = upcoming.length ? upcoming.map(s => `
            <div class="upcoming-item">
                <span class="upcoming-emoji">${s.emoji}</span>
                <div class="upcoming-info"><div class="upcoming-title">${s.title}</div><div class="upcoming-date">📅 ${s.date} • ${s.time}</div></div>
            </div>`).join('') : '<p style="color:var(--text-light);font-size:0.85rem;">No upcoming sessions</p>';
    }

    const notifList = document.getElementById('notifList');
    if (notifList) {
        notifList.innerHTML = STATE.notifications.map(n => `
            <div class="notif-item">
                <div class="notif-icon" style="background:${n.bg}">${n.icon}</div>
                <div><div class="notif-text">${n.text}</div><div class="notif-time">${n.time}</div></div>
            </div>`).join('');
    }

    renderAttendance();
    renderSessionsTable();
    renderMembersMgmt();
    renderAnalytics();
    renderQRManager();
}

// ==================== TOAST ====================
function showToast(icon, title, desc) {
    const container = document.getElementById('toastContainer') || document.body;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.cssText = 'display:flex;align-items:center;gap:12px;background:var(--bg-card);border:1px solid var(--border);border-left:4px solid var(--primary);border-radius:14px;padding:14px 18px;box-shadow:0 8px 30px rgba(0,0,0,0.4);animation:toastIn 0.4s ease;min-width:280px;max-width:360px;position:relative;';
    toast.innerHTML = `<span style="font-size:1.4rem">${icon}</span><div style="flex:1"><div style="font-weight:700;font-size:0.9rem;color:var(--text)">${title}</div><div style="font-size:0.8rem;color:var(--text-secondary);margin-top:2px">${desc}</div></div><button onclick="this.parentElement.remove()" style="background:none;border:none;color:var(--text-light);cursor:pointer;font-size:1rem;padding:2px">✕</button>`;
    container.appendChild(toast);
    setTimeout(() => { toast.style.animation = 'toastOut 0.3s ease forwards'; setTimeout(() => toast.remove(), 350); }, 3500);
}

// ==================== ADD MEMBER ====================
function addMember() {
    const name = document.getElementById('nm-name').value.trim();
    const id = document.getElementById('nm-id').value.trim();
    const email = document.getElementById('nm-email').value.trim();
    if (!name || !id || !email) { showToast('⚠️', 'Missing Fields', 'Please fill Name, ID and Email'); return; }
    const colors = ['linear-gradient(135deg,#6C63FF,#FF6584)', 'linear-gradient(135deg,#43E97B,#38F9D7)', 'linear-gradient(135deg,#FFD700,#FF9A3C)', 'linear-gradient(135deg,#FF6584,#FFB347)', 'linear-gradient(135deg,#A8EDEA,#667eea)'];
    const emojis = ['👨‍💻', '👩‍💻', '🚀', '💡', '🌟', '⚡', '🎯', '🔥'];
    const newM = {
        id, name, email,
        phone: document.getElementById('nm-phone').value || '',
        branch: document.getElementById('nm-branch').value || 'Computer Science',
        year: document.getElementById('nm-year').value || '1st Year',
        role: document.getElementById('nm-role').value || 'General Member',
        skills: (document.getElementById('nm-skills').value || '').split(',').map(s => s.trim()).filter(Boolean),
        linkedin: document.getElementById('nm-linkedin').value || '#',
        github: document.getElementById('nm-github').value || '#',
        bio: document.getElementById('nm-bio').value || 'DevClub Member',
        emoji: emojis[STATE.members.length % emojis.length],
        color: colors[STATE.members.length % colors.length],
        attendance: 0, sessionsAttended: 0,
        joined: new Date().toISOString().split('T')[0]
    };
    STATE.members.push(newM);
    renderMembers(); renderIDCards(); renderMembersMgmt();
    closeModal('addMemberModal');
    ['nm-name', 'nm-id', 'nm-email', 'nm-phone', 'nm-skills', 'nm-linkedin', 'nm-github', 'nm-bio'].forEach(i => { const el = document.getElementById(i); if (el) el.value = ''; });
    showToast('✅', 'Member Added', `${name} has been added successfully!`);
}

// ==================== ADD SESSION ====================
function addSession() {
    const title = document.getElementById('ns-title').value.trim();
    const date = document.getElementById('ns-date').value;
    if (!title || !date) { showToast('⚠️', 'Missing Fields', 'Title and Date are required'); return; }
    const emojis = { 'workshop': '🛠️', 'seminar': '🎤', 'hackathon': '🏆', 'talk': '💬' };
    const type = document.getElementById('ns-type').value || 'workshop';
    const newS = {
        id: 'S' + String(STATE.sessions.length + 1).padStart(3, '0'),
        title, date, type,
        time: document.getElementById('ns-time').value || '10:00',
        duration: document.getElementById('ns-duration').value || '2 hours',
        venue: document.getElementById('ns-venue').value || 'TBD',
        presenter: document.getElementById('ns-presenter').value || 'TBD',
        capacity: parseInt(document.getElementById('ns-capacity').value) || 50,
        desc: document.getElementById('ns-desc').value || '',
        tags: (document.getElementById('ns-tags').value || '').split(',').map(t => t.trim()).filter(Boolean),
        emoji: emojis[type] || '📅', attendance: 0
    };
    STATE.sessions.push(newS);
    renderCalendar(); renderAdminCalendar(); renderSessionsList(); renderSessionsTable(); populateQRDropdown(); populateSessionFilters();
    closeModal('addSessionModal');
    showToast('📅', 'Session Added', `"${title}" has been scheduled!`);
}

// ==================== ADD GALLERY ITEM ====================
function addGalleryItem() {
    const title = document.getElementById('sp-title').value.trim();
    if (!title) { showToast('⚠️', 'Missing Fields', 'Session title is required'); return; }
    STATE.gallery.unshift({
        title,
        date: document.getElementById('sp-date').value || new Date().toISOString().split('T')[0],
        type: document.getElementById('sp-type').value || 'workshop',
        emoji: document.getElementById('sp-emoji').value || '📸',
        desc: document.getElementById('sp-desc').value || '',
        attendees: parseInt(document.getElementById('sp-attendees').value) || 0
    });
    renderGallery();
    closeModal('addSessionPhotoModal');
    showToast('📸', 'Added to Gallery', `"${title}" is now in the gallery!`);
}

// ==================== JOIN CLUB ====================
function joinClub() {
    const name = document.getElementById('j-name').value.trim();
    const id = document.getElementById('j-id').value.trim();
    const email = document.getElementById('j-email').value.trim();
    if (!name || !id || !email) { showToast('⚠️', 'Missing Fields', 'Name, ID and Email are required'); return; }
    closeModal('joinModal');
    showToast('🚀', 'Application Submitted!', `Welcome ${name}! We'll contact you soon.`);
    ['j-name', 'j-id', 'j-email', 'j-phone', 'j-why', 'j-skills'].forEach(i => { const el = document.getElementById(i); if (el) el.value = ''; });
}

// ==================== ATTENDANCE ====================
function renderAttendance() {
    const tbody = document.getElementById('attendanceBody');
    if (!tbody) return;
    const sf = document.getElementById('sessionFilter')?.value || 'all';
    const stf = document.getElementById('statusFilter')?.value || 'all';
    let data = STATE.attendance;
    if (sf !== 'all') data = data.filter(a => a.sessionId === sf);
    if (stf !== 'all') data = data.filter(a => a.status === stf);
    tbody.innerHTML = data.map(a => `
        <tr>
            <td>${a.id}</td>
            <td><code style="background:rgba(94,210,156,0.1);padding:2px 8px;border-radius:6px;font-size:0.8rem">${a.studentId}</code></td>
            <td><strong>${a.name}</strong></td><td>${a.branch}</td><td>${a.session}</td>
            <td style="font-size:0.8rem;color:var(--text-secondary)">${a.dateTime}</td>
            <td><span class="status-${a.status.toLowerCase()}">${a.status}</span></td>
            <td><button class="btn btn-danger" style="padding:4px 10px;font-size:0.75rem" onclick="deleteAttendance(${a.id})">🗑</button></td>
        </tr>`).join('');
    const sum = document.getElementById('attendanceSummary');
    if (sum) {
        const total = data.length, present = data.filter(a => a.status === 'Present').length;
        sum.innerHTML = `
            <div class="att-sum-card"><div class="att-sum-num" style="color:var(--primary)">${total}</div><div class="att-sum-label">Total Records</div></div>
            <div class="att-sum-card"><div class="att-sum-num" style="color:#43E97B">${present}</div><div class="att-sum-label">Present</div></div>
            <div class="att-sum-card"><div class="att-sum-num" style="color:#e05555">${total - present}</div><div class="att-sum-label">Absent</div></div>
            <div class="att-sum-card"><div class="att-sum-num" style="color:#FFD700">${total ? Math.round(present / total * 100) : 0}%</div><div class="att-sum-label">Rate</div></div>`;
    }
}
function filterAttendance() { renderAttendance(); }
function deleteAttendance(id) { STATE.attendance = STATE.attendance.filter(a => a.id !== id); renderAttendance(); showToast('🗑️', 'Record Deleted', 'Attendance record removed'); }
function markManualAttendance() {
    const sessionId = document.getElementById('ma-session')?.value;
    const studentId = (document.getElementById('ma-studentId')?.value || '').trim().toUpperCase();
    const status = document.getElementById('ma-status')?.value || 'Present';
    if (!sessionId || !studentId) { showToast('⚠️', 'Missing Fields', 'Select session and enter student ID'); return; }
    const member = STATE.members.find(m => m.id === studentId);
    if (!member) { showToast('❌', 'Not Found', `Student ${studentId} not found`); return; }
    const session = STATE.sessions.find(s => s.id === sessionId);
    STATE.attendance.push({ id: STATE.attendance.length + 1, studentId, name: member.name, branch: member.branch.substring(0, 3).toUpperCase(), session: session?.title || sessionId, sessionId, dateTime: new Date().toLocaleString(), status });
    renderAttendance(); closeModal('markAttendanceModal');
    showToast('✅', 'Attendance Marked', `${member.name} marked ${status}`);
}
function lookupStudent(val) {
    const info = document.getElementById('ma-studentInfo');
    if (!info) return;
    const m = STATE.members.find(m => m.id === val.toUpperCase());
    if (m) { info.style.display = 'flex'; info.innerHTML = `<div style="font-size:1.8rem">${m.emoji}</div><div><strong>${m.name}</strong><div style="font-size:0.8rem;color:var(--text-light)">${m.branch} • ${m.year}</div></div>`; }
    else info.style.display = 'none';
}
function sortTable(type, key) {
    if (type === 'attendance') { STATE.attendance.sort((a, b) => String(a[key]).localeCompare(String(b[key]))); renderAttendance(); }
}
function exportAttendance() {
    const rows = [['ID', 'Student ID', 'Name', 'Branch', 'Session', 'Date & Time', 'Status'], ...STATE.attendance.map(a => [a.id, a.studentId, a.name, a.branch, a.session, a.dateTime, a.status])];
    const csv = rows.map(r => r.join(',')).join('\n');
    const a = document.createElement('a'); a.href = 'data:text/csv,' + encodeURIComponent(csv); a.download = 'attendance.csv'; a.click();
    showToast('⬇️', 'Exported', 'Attendance data downloaded as CSV');
}
function exportMembers() {
    const rows = [['ID', 'Name', 'Email', 'Branch', 'Year', 'Role', 'Attendance%'], ...STATE.members.map(m => [m.id, m.name, m.email, m.branch, m.year, m.role, m.attendance])];
    const csv = rows.map(r => r.join(',')).join('\n');
    const a = document.createElement('a'); a.href = 'data:text/csv,' + encodeURIComponent(csv); a.download = 'members.csv'; a.click();
    showToast('⬇️', 'Exported', 'Members data downloaded as CSV');
}

// ==================== SESSIONS TABLE ====================
function renderSessionsTable() {
    const tbody = document.getElementById('sessionsTableBody');
    if (!tbody) return;
    tbody.innerHTML = STATE.sessions.map(s => `
        <tr>
            <td><code style="background:rgba(94,196,210,0.1);padding:2px 8px;border-radius:6px;font-size:0.8rem">${s.id}</code></td>
            <td><strong>${s.emoji} ${s.title}</strong></td>
            <td>${s.date}</td><td>${s.time}</td><td>${s.venue}</td><td>${s.presenter}</td>
            <td><span style="background:rgba(94,210,156,0.1);color:var(--primary);padding:3px 10px;border-radius:50px;font-size:0.75rem;font-weight:700">${s.type.toUpperCase()}</span></td>
            <td>${s.attendance}/${s.capacity}</td>
            <td style="display:flex;gap:5px;">
                <button class="btn btn-secondary" style="padding:4px 8px;font-size:0.7rem" onclick="renderSessionDetail('${s.id}')">👁 View</button>
                <button class="btn btn-secondary" style="padding:4px 8px;font-size:0.7rem" onclick="genMgrQR('${s.id}')">📱 QR</button>
                <button class="btn btn-danger" style="padding:4px 8px;font-size:0.7rem" onclick="deleteSession('${s.id}')">🗑</button>
            </td>
        </tr>`).join('');
}
function deleteSession(id) { STATE.sessions = STATE.sessions.filter(s => s.id !== id); renderSessionsTable(); renderCalendar(); renderSessionsList(); showToast('🗑️', 'Session Deleted', 'Session removed'); }

// ==================== MEMBERS MANAGEMENT ====================
function renderMembersMgmt() {
    const tbody = document.getElementById('membersMgmtBody');
    if (!tbody) return;
    tbody.innerHTML = STATE.members.map((m, i) => `
        <tr>
            <td><code style="background:rgba(94,210,156,0.1);padding:2px 8px;border-radius:6px;font-size:0.8rem">${m.id}</code></td>
            <td><div style="display:flex;align-items:center;gap:10px"><div style="width:36px;height:36px;border-radius:50%;background:${m.color};display:flex;align-items:center;justify-content:center;font-size:1.2rem">${m.emoji}</div><strong>${m.name}</strong></div></td>
            <td style="font-size:0.82rem">${m.email}</td><td>${m.branch}</td><td>${m.year}</td>
            <td><span style="background:rgba(94,210,156,0.1);color:var(--primary);padding:3px 10px;border-radius:50px;font-size:0.75rem;font-weight:700">${m.role}</span></td>
            <td>${m.sessionsAttended}</td><td>${m.attendance}%</td>
            <td><button class="btn btn-danger" style="padding:4px 10px;font-size:0.75rem" onclick="deleteMember(${i})">🗑</button></td>
        </tr>`).join('');
}
function deleteMember(i) { const name = STATE.members[i].name; STATE.members.splice(i, 1); renderMembers(); renderIDCards(); renderMembersMgmt(); showToast('🗑️', 'Member Removed', `${name} has been removed`); }

// ==================== QR MANAGER ====================
function renderQRManager() {
    const grid = document.getElementById('qrManagerGrid');
    if (!grid) return;
    grid.innerHTML = STATE.sessions.map(s => `
        <div class="qr-mgr-card">
            <div class="qr-mgr-emoji">${s.emoji}</div>
            <div class="qr-mgr-title">${s.title}</div>
            <div class="qr-mgr-date">${s.date}</div>
            <div class="qr-mgr-display" id="qmgr-${s.id}"></div>
            <div class="qr-mgr-actions">
                <button class="btn btn-primary btn-sm" onclick="genMgrQR('${s.id}')">📱 Generate</button>
                <button class="btn btn-secondary btn-sm" onclick="downloadQR()">⬇️</button>
            </div>
        </div>`).join('');
}
function genMgrQR(id) {
    const el = document.getElementById('qmgr-' + id);
    if (!el) return;
    
    const qrcodeDiv = document.getElementById('qrcode');
    if (!qrcodeDiv) return;

    qrcodeDiv.innerHTML = '';
    qrcodeDiv.style.display = 'block';
    qrcodeDiv.style.position = 'absolute';
    qrcodeDiv.style.opacity = '0';

    if (typeof QRCode !== 'undefined') {
        new QRCode(qrcodeDiv, { 
            text: 'https://devclub.app/attend?s=' + id, 
            width: 150, 
            height: 150, 
            colorDark: '#000', 
            colorLight: '#fff', 
            correctLevel: QRCode.CorrectLevel.H 
        });

        el.innerHTML = '<div style="font-size:0.7rem; color:var(--text-light);">Generating...</div>';
        
        setTimeout(() => {
            const qrImg = qrcodeDiv.querySelector('img') || qrcodeDiv.querySelector('canvas');
            if (qrImg) {
                el.innerHTML = '';
                const cloned = qrImg.cloneNode(true);
                cloned.style.width = '80px';
                cloned.style.height = '80px';
                cloned.style.display = 'block';
                cloned.style.margin = '0 auto';
                el.appendChild(cloned);
            }
            qrcodeDiv.style.display = 'none';
        }, 500);
    }
}
function generateAllQRs() { STATE.sessions.forEach(s => genMgrQR(s.id)); showToast('📱', 'All QRs Generated', 'QR codes ready for all sessions'); }
function downloadQR() { showToast('⬇️', 'Download', 'Right-click the QR image to save it'); }
function copyQRLink() { navigator.clipboard?.writeText('https://devclub.app/attend').then(() => showToast('🔗', 'Copied', 'QR link copied to clipboard')); }

// ==================== ANALYTICS ====================
function renderAnalytics() {
    const grid = document.getElementById('analyticsGrid');
    if (!grid) return;
    const byRole = {};
    STATE.members.forEach(m => { byRole[m.role] = (byRole[m.role] || 0) + 1; });
    const roleColors = { 'Lead': '#6C63FF', 'Core Team': '#43E97B', 'General Member': '#FF9A3C' };
    const total = STATE.members.length;
    grid.innerHTML = `
        <div class="analytics-card">
            <h4>👥 Members by Role</h4>
            <div class="analytics-legend">
                ${Object.entries(byRole).map(([role, count]) => `<div class="legend-item"><div class="legend-dot" style="background:${roleColors[role] || '#888'}"></div><span>${role}: <strong>${count}</strong> (${Math.round(count / total * 100)}%)</span></div>`).join('')}
            </div>
        </div>
        <div class="analytics-card">
            <h4>📅 Sessions by Type</h4>
            <div class="analytics-legend">
                ${['workshop', 'seminar', 'hackathon', 'talk'].map(type => { const c = STATE.sessions.filter(s => s.type === type).length; const col = type === 'hackathon' ? '#FFD700' : type === 'workshop' ? '#43E97B' : type === 'seminar' ? '#6C63FF' : '#FF6584'; return `<div class="legend-item"><div class="legend-dot" style="background:${col}"></div><span>${type.charAt(0).toUpperCase() + type.slice(1)}: <strong>${c}</strong></span></div>`; }).join('')}
            </div>
        </div>`;
}

// ==================== SETTINGS ====================
function saveSettings() { showToast('💾', 'Saved', 'Settings updated successfully'); }

// ==================== URL SCAN CHECK ====================
function checkURLScan() {
    const params = new URLSearchParams(window.location.search);
    const sid = params.get('s');
    if (sid) { const s = STATE.sessions.find(x => x.id === sid); if (s) { const el = document.getElementById('scanSessionName'); if (el) el.textContent = s.title; showPage('scan'); } }
}

// ==================== ID CARD THEME FILTER (FIXED) ====================
let _cardThemeOverride = null;
function filterCardsByTheme(val) {
    _cardThemeOverride = (val === 'all') ? null : parseInt(val);
    renderIDCards();
}

// Override renderIDCards to support theme override
(function () {
    const _orig = renderIDCards;
    renderIDCards = function (data) {
        data = data || STATE.members;
        const grid = document.getElementById('idCardsGrid');
        if (!grid) return;
        const allColors = [
            'linear-gradient(135deg,#6C63FF,#FF6584)',
            'linear-gradient(135deg,#43E97B,#38F9D7)',
            'linear-gradient(135deg,#FFD700,#FF9A3C)',
            'linear-gradient(135deg,#FF6584,#FFB347)',
            'linear-gradient(135deg,#A8EDEA,#667eea)'
        ];
        grid.innerHTML = data.map((m, i) => {
            const themeColor = (_cardThemeOverride !== null) ? allColors[_cardThemeOverride % allColors.length] : (m.idCardColor || allColors[i % allColors.length]);
            return `
            <div class="id-card reveal">
                <div style="background:${themeColor};padding:1.2rem 1.5rem;display:flex;justify-content:space-between;align-items:center;border-radius:var(--radius-lg) var(--radius-lg) 0 0">
                    <div style="color:white;font-weight:900;font-size:1rem">⚡ DevClub</div>
                    <div style="color:rgba(255,255,255,0.85);font-size:0.82rem">${m.year}</div>
                </div>
                <div style="background:var(--bg-card);padding:1.5rem;text-align:center">
                    <div style="width:72px;height:72px;border-radius:50%;background:${themeColor};display:flex;align-items:center;justify-content:center;font-size:2rem;margin:0 auto 1rem;border:3px solid rgba(255,255,255,0.2)">${m.emoji}</div>
                    <h2 style="font-size:1.1rem;font-weight:900;color:var(--text);margin-bottom:0.3rem">${m.name}</h2>
                    <p style="font-size:0.82rem;font-weight:700;color:var(--primary);margin-bottom:0.2rem">${m.role}</p>
                    <p style="font-size:0.8rem;color:var(--text-secondary)">${m.branch}</p>
                    <div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;margin-top:0.8rem">
                        ${(m.skills || []).slice(0, 3).map(s => `<span style="background:rgba(94,210,156,0.1);color:var(--primary);padding:2px 8px;border-radius:50px;font-size:0.72rem;font-weight:600">${s}</span>`).join('')}
                    </div>
                </div>
                <div style="background:var(--bg);border-top:2px dashed var(--border);padding:1rem 1.5rem;display:flex;justify-content:space-between;align-items:center;border-radius:0 0 var(--radius-lg) var(--radius-lg)">
                    <span style="font-size:0.85rem;font-weight:700;font-family:monospace;color:var(--primary)">${m.id}</span>
                    <span style="font-size:0.75rem;color:var(--text-light)">Blood: O+</span>
                </div>
            </div>`;
        }).join('');
        initReveal();
    };
})();

// ==================== ADMIN-ONLY EDIT MODE ====================
let isEditMode = false;
function toggleEditMode() {

    if (!STATE.adminLoggedIn) { showToast('🔒', 'Access Denied', 'Only admins can edit site content'); return; }
    isEditMode = !isEditMode;
    document.body.setAttribute('data-edit-mode', isEditMode);
    const editBtn = document.getElementById('editBtn');
    if (editBtn) editBtn.classList.toggle('active', isEditMode);
    const sel = '.page h1,.page h2,.page h3,.page p:not(.toast *),.page td,.page th';
    const editables = document.querySelectorAll(sel);
    if (isEditMode) {
        editables.forEach((el, i) => {
            if (!el.getAttribute('data-edit-id')) el.setAttribute('data-edit-id', 'auto-' + i);
            el.setAttribute('contenteditable', 'true');
            if (!el.dataset.lsn) { el.addEventListener('blur', () => saveEdit(el)); el.dataset.lsn = '1'; }
            el.style.outline = '1px dashed rgba(94,210,156,0.4)';
        });
        showToast('✏️', 'Edit Mode ON', 'Click any text to edit. Changes save automatically.');
    } else {
        editables.forEach(el => { el.setAttribute('contenteditable', 'false'); el.style.outline = 'none'; });
        showToast('🔒', 'Edit Mode OFF', 'Changes saved to local storage.');
    }
}
function saveEdit(el) { localStorage.setItem('dc-edit-' + el.getAttribute('data-edit-id'), el.innerHTML); }
function loadEdits() { document.querySelectorAll('[data-edit-id]').forEach(el => { const s = localStorage.getItem('dc-edit-' + el.getAttribute('data-edit-id')); if (s) el.innerHTML = s; }); }

// ==================== STUDENT COLOR PICKER ====================
function applyStudentTheme(color) {
    document.documentElement.style.setProperty('--primary', color);
    document.documentElement.style.setProperty('--accent-green', color);
    document.documentElement.style.setProperty('--gradient-1', `linear-gradient(135deg, ${color}, ${color}99)`);
    localStorage.setItem('student-theme-color', color);
    showToast('🎨', 'Theme Updated', 'Your accent color has been applied everywhere!');
}
(function loadStudentTheme() {
    const c = localStorage.getItem('student-theme-color');
    if (c) {
        document.documentElement.style.setProperty('--primary', c);
        document.documentElement.style.setProperty('--accent-green', c);
        document.documentElement.style.setProperty('--gradient-1', `linear-gradient(135deg, ${c}, ${c}99)`);
    }
})();

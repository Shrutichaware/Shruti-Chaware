export interface SkillCategory {
  id: string;
  title: string;
  iconKey: 'code' | 'chart' | 'table' | 'database' | 'search' | 'wrench';
  skills: string[];
}

export interface ProjectItem {
  id: 'hr-analytics' | 'ecommerce-sales';
  title: string;
  technologies: string[];
  description: string;
  features: string[];
  previewImage: string;
  githubUrl: string;
  liveDemoUrl: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  iconKey: 'analytics' | 'business' | 'mis' | 'powerbi' | 'sql';
  points: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  organization: string;
  issueDate: string;
  credentialUrl: string;
}

export const PROFILE = {
  name: 'Shruti Chaware',
  shortRole: 'Data Analyst | Business Analyst',
  animatedTitles: [
    'Aspiring Data Analyst',
    'Business Analyst',
    'Power BI Developer',
  ],
  tagline: 'Turning Data Into Insights. Turning Insights Into Impact.',
  heroIntro:
    'Computer Science Engineering graduate skilled in SQL, Python, Microsoft Excel, and Power BI — transforming raw business datasets into clear visualizations and actionable insights.',
  defaultAvatar: '/assets/aistudio/WhatsApp_Image_2026-11-01_at_3.06.07_PM_4b685491.jpeg',
  resumeUrl: 'https://cdn.imageurlgenerator.com/uploads/f4dfe1ec-363c-4e9f-bf81-5a42d906dcfd.pdf',
  aboutParagraphs: [
    'I am a Computer Science Engineering graduate with a strong interest in Data Analytics and Business Intelligence. I have hands-on training experience in SQL, Python, Excel, and Power BI, with a focus on data cleaning, exploratory analysis, dashboard development, and business reporting.',
    'I enjoy working with data to identify patterns, monitor performance, and generate meaningful insights that support better business decisions. I am continuously improving my analytical and technical skills and looking forward to starting my professional career.',
  ],
  fullBio:
    'I am a motivated and detail-oriented Computer Science Engineering graduate with a strong interest in Data Analytics and Business Intelligence. Skilled in Excel, SQL, Power BI, and Python, I enjoy transforming raw data into meaningful insights through data analysis, visualization, and interactive dashboards. I have a passion for identifying trends, solving business problems, and supporting data-driven decision-making.',
  careerFocus: [
    'Data Analyst',
    'Business Analyst',
    'MIS Executive',
    'Power BI Developer',
    'SQL & Python Data Analyst',
  ],
  highlights: [
    {label: 'Education', value: 'Computer Science Engineering Graduate'},
    {label: 'Training', value: 'Data Analytics Training at Speedup Infotech'},
    {label: 'Location', value: 'Based in Maharashtra, India'},
    {label: 'Preferred Location', value: 'Pune, Maharashtra, India'},
    {label: 'Availability', value: 'Open to Entry-Level Opportunities'},
  ],
  contact: {
    email: 'shrutichaware100@gmail.com',
    linkedin: 'https://www.linkedin.com/in/shruti-chaware2004',
    github: 'https://github.com/Shrutichaware',
    location: 'Pune, Maharashtra, India',
    description:
      'I am actively looking for entry-level opportunities in Data Analytics, Business Analysis, MIS Reporting, and Power BI Development, preferably in Pune. If you are a recruiter, hiring manager, or professional interested in collaborating, feel free to connect with me.',
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming & Query Languages',
    iconKey: 'code',
    skills: ['SQL', 'Python', 'Pandas', 'NumPy'],
  },
  {
    id: 'bi',
    title: 'Data Visualization & BI',
    iconKey: 'chart',
    skills: ['Power BI', 'DAX', 'Power Query', 'Matplotlib', 'KPI Dashboards'],
  },
  {
    id: 'excel',
    title: 'Microsoft Excel',
    iconKey: 'table',
    skills: [
      'Pivot Tables',
      'VLOOKUP',
      'XLOOKUP',
      'INDEX-MATCH',
      'Conditional Formatting',
      'Charts',
      'Data Validation',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    iconKey: 'database',
    skills: ['MySQL', 'SQL Server'],
  },
  {
    id: 'analysis',
    title: 'Data Analysis',
    iconKey: 'search',
    skills: [
      'Data Cleaning',
      'Data Transformation',
      'Exploratory Data Analysis (EDA)',
      'Statistical Analysis',
      'Data Validation',
      'Trend Analysis',
      'Performance Monitoring',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    iconKey: 'wrench',
    skills: ['Jupyter Notebook', 'Git', 'GitHub', 'MS Office'],
  },
];

export const EXPERIENCE = {
  role: 'Data Scientist — Training & Experience',
  company: 'Speedup Infotech',
  duration: 'May 2026 – Present',
  responsibilities: [
    'Collect, clean, transform, and analyze structured business datasets to support reporting and decision-making.',
    'Write SQL queries using joins, subqueries, aggregate functions, and filters to extract business data.',
    'Use Python (Pandas, NumPy) for data manipulation, cleaning, and exploratory data analysis.',
    'Develop and maintain interactive Power BI dashboards to track business performance and KPIs.',
    'Perform data validation and quality checks to ensure accuracy and consistency of reports.',
    'Prepare business reports in Excel using Pivot Tables, lookup functions, and charts.',
    'Identify business trends and performance gaps.',
    'Collaborate with stakeholders and cross-functional teams to gather reporting requirements and deliver actionable insights.',
  ],
};

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'hr-analytics',
    title: 'HR Analytics Dashboard',
    technologies: ['Excel', 'Power BI'],
    description:
      'Developed an HR Analytics Dashboard to analyze employee data, workforce trends, attrition patterns, and departmental performance.',
    features: [
      'Employee attrition analysis',
      'Department-wise workforce analysis',
      'Employee performance monitoring',
      'HR KPIs and interactive visualizations',
      'Workforce trend analysis',
    ],
    previewImage: '/assets/aistudio/HR_Analysis_Dashboard__1__1174fd37.png',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'ecommerce-sales',
    title: 'E-Commerce Sales Analysis Dashboard',
    technologies: ['Excel', 'SQL', 'Power BI'],
    description:
      'Developed an E-Commerce Sales Analysis Dashboard to analyze sales performance, identify top-selling products, and understand high-revenue business segments.',
    features: [
      'Sales performance analysis',
      'Top-selling product identification',
      'Revenue analysis',
      'Category-wise sales performance',
      'Business KPI monitoring',
      'Interactive dashboard visualizations',
    ],
    previewImage: '',
    githubUrl: '',
    liveDemoUrl: '',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'data-analysis',
    title: 'Data Analysis',
    iconKey: 'analytics',
    points: [
      'Analyze structured datasets',
      'Identify trends and patterns',
      'Generate actionable business insights',
    ],
  },
  {
    id: 'business-analysis',
    title: 'Business Analysis',
    iconKey: 'business',
    points: [
      'Monitor business performance',
      'Analyze KPIs',
      'Support data-driven decision-making',
    ],
  },
  {
    id: 'mis-reporting',
    title: 'MIS Reporting',
    iconKey: 'mis',
    points: [
      'Prepare Excel reports',
      'Create Pivot Table summaries',
      'Track operational performance',
    ],
  },
  {
    id: 'power-bi',
    title: 'Power BI Development',
    iconKey: 'powerbi',
    points: [
      'Develop interactive dashboards',
      'Create KPI visualizations',
      'Transform business data into reports',
    ],
  },
  {
    id: 'sql-python',
    title: 'SQL & Python Analysis',
    iconKey: 'sql',
    points: [
      'Extract data using SQL',
      'Clean and transform datasets',
      'Perform exploratory data analysis using Python',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'be-cse',
    degree: 'Bachelor of Engineering (B.E.) – Computer Science and Engineering',
    institution: 'Prof. Ram Meghe College of Engineering and Management, Amravati, Maharashtra',
    duration: '2022–2026',
    scoreLabel: 'CGPA',
    scoreValue: '7.5 / 10',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Ekta Junior College, Maharashtra',
    duration: '2021–2022',
    scoreLabel: 'Percentage',
    scoreValue: '80.64%',
  },
];

// Only verified credentials should be added here (or via the in-page credential manager).
export const INITIAL_CERTIFICATIONS: CertificationItem[] = [];

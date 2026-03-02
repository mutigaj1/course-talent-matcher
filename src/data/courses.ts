export type Course = {
  name: string;
  category: 'STEM' | 'Business' | 'Arts' | 'Health' | 'Law' | 'Education';
  keywords: string[];
  strengths: string[];
  careers: string[];
  description: string;
};

export const courses: Course[] = [
  { name: 'Computer Science', category: 'STEM', keywords: ['coding', 'programming', 'logic', 'math', 'technology', 'problem solving'], strengths: ['Analytical thinking', 'Building software'], careers: ['Software Engineer', 'Data Engineer', 'Product Engineer'], description: 'Design and build software, systems, and digital solutions.' },
  { name: 'Software Engineering', category: 'STEM', keywords: ['coding', 'apps', 'web', 'development', 'systems', 'testing'], strengths: ['Team coding', 'System design'], careers: ['Full-Stack Developer', 'QA Engineer', 'DevOps Engineer'], description: 'Focuses on practical software delivery, testing, and architecture.' },
  { name: 'Data Science', category: 'STEM', keywords: ['data', 'statistics', 'python', 'analysis', 'ai', 'machine learning'], strengths: ['Pattern recognition', 'Data storytelling'], careers: ['Data Scientist', 'ML Engineer', 'BI Analyst'], description: 'Turn data into insights and predictive models for decisions.' },
  { name: 'Electrical Engineering', category: 'STEM', keywords: ['circuits', 'electronics', 'physics', 'design', 'innovation'], strengths: ['Hardware design', 'Troubleshooting'], careers: ['Electrical Engineer', 'Embedded Engineer', 'Power Systems Engineer'], description: 'Build and maintain electrical and electronic systems.' },
  { name: 'Civil Engineering', category: 'STEM', keywords: ['construction', 'structures', 'design', 'physics', 'infrastructure'], strengths: ['Structural thinking', 'Project planning'], careers: ['Civil Engineer', 'Site Engineer', 'Transport Planner'], description: 'Design infrastructure like roads, bridges, and buildings.' },
  { name: 'Architecture', category: 'STEM', keywords: ['design', 'drawing', 'creativity', 'spaces', 'construction', 'art'], strengths: ['Visual design', 'Spatial reasoning'], careers: ['Architect', 'Urban Designer', 'Interior Architect'], description: 'Blend design, engineering, and creativity to shape spaces.' },
  { name: 'Cybersecurity', category: 'STEM', keywords: ['security', 'networks', 'hacking', 'risk', 'systems', 'forensics'], strengths: ['Risk detection', 'Incident response'], careers: ['Security Analyst', 'Penetration Tester', 'SOC Analyst'], description: 'Protect organizations from digital threats and attacks.' },
  { name: 'Business Administration', category: 'Business', keywords: ['leadership', 'management', 'planning', 'operations', 'strategy'], strengths: ['Decision making', 'People coordination'], careers: ['Operations Manager', 'Business Analyst', 'Project Manager'], description: 'Develop management and strategic business skills.' },
  { name: 'Finance', category: 'Business', keywords: ['numbers', 'investments', 'accounting', 'economics', 'risk'], strengths: ['Financial analysis', 'Forecasting'], careers: ['Financial Analyst', 'Investment Analyst', 'Treasury Officer'], description: 'Manage money, investments, and business financial planning.' },
  { name: 'Accounting', category: 'Business', keywords: ['bookkeeping', 'auditing', 'tax', 'compliance', 'numbers'], strengths: ['Accuracy', 'Compliance mindset'], careers: ['Accountant', 'Auditor', 'Tax Consultant'], description: 'Track, report, and assure financial records and compliance.' },
  { name: 'Marketing', category: 'Business', keywords: ['branding', 'communication', 'creativity', 'sales', 'social media'], strengths: ['Customer insight', 'Campaign planning'], careers: ['Digital Marketer', 'Brand Manager', 'Growth Specialist'], description: 'Understand customers and grow products through campaigns.' },
  { name: 'Economics', category: 'Business', keywords: ['policy', 'analysis', 'markets', 'statistics', 'research'], strengths: ['Systems thinking', 'Policy reasoning'], careers: ['Economist', 'Policy Analyst', 'Research Analyst'], description: 'Study markets, incentives, and economic behavior.' },
  { name: 'Law', category: 'Law', keywords: ['debate', 'justice', 'reading', 'argument', 'ethics', 'policy'], strengths: ['Critical reasoning', 'Persuasion'], careers: ['Advocate', 'Legal Officer', 'Compliance Counsel'], description: 'Interpret law, build arguments, and protect rights.' },
  { name: 'International Relations', category: 'Law', keywords: ['politics', 'policy', 'diplomacy', 'global', 'research', 'communication'], strengths: ['Negotiation', 'Geopolitical analysis'], careers: ['Diplomat', 'Policy Advisor', 'NGO Program Officer'], description: 'Examine global systems, diplomacy, and international policy.' },
  { name: 'Nursing', category: 'Health', keywords: ['care', 'empathy', 'biology', 'patients', 'health', 'service'], strengths: ['Patient care', 'Clinical communication'], careers: ['Registered Nurse', 'Clinical Officer', 'Community Health Nurse'], description: 'Deliver frontline healthcare and patient support.' },
  { name: 'Medicine (MBChB)', category: 'Health', keywords: ['biology', 'chemistry', 'health', 'patients', 'science', 'diagnosis'], strengths: ['Clinical reasoning', 'Resilience'], careers: ['Doctor', 'Medical Officer', 'Specialist'], description: 'Train to diagnose, treat, and manage disease.' },
  { name: 'Pharmacy', category: 'Health', keywords: ['chemistry', 'drugs', 'health', 'science', 'precision'], strengths: ['Medication management', 'Detail orientation'], careers: ['Pharmacist', 'Regulatory Officer', 'Clinical Pharmacist'], description: 'Focus on medicines, treatment safety, and patient guidance.' },
  { name: 'Public Health', category: 'Health', keywords: ['community', 'prevention', 'data', 'health policy', 'research'], strengths: ['Population thinking', 'Program design'], careers: ['Public Health Officer', 'Epidemiology Assistant', 'Health Program Manager'], description: 'Improve health outcomes at community and population level.' },
  { name: 'Psychology', category: 'Health', keywords: ['people', 'behavior', 'listening', 'research', 'counseling'], strengths: ['Empathy', 'Behavioral analysis'], careers: ['Counselor', 'HR Specialist', 'Behavioral Researcher'], description: 'Understand mind, behavior, and human development.' },
  { name: 'Journalism & Media Studies', category: 'Arts', keywords: ['writing', 'storytelling', 'communication', 'media', 'curiosity'], strengths: ['Interviewing', 'Story craft'], careers: ['Journalist', 'Content Producer', 'Media Researcher'], description: 'Create and communicate stories across media platforms.' },
  { name: 'Graphic Design', category: 'Arts', keywords: ['design', 'creativity', 'visual', 'art', 'branding', 'illustration'], strengths: ['Visual communication', 'Creative execution'], careers: ['Graphic Designer', 'UI Designer', 'Brand Designer'], description: 'Translate ideas into compelling visual communication.' },
  { name: 'Film & Animation', category: 'Arts', keywords: ['video', 'storytelling', 'creativity', 'editing', 'design', 'media'], strengths: ['Narrative design', 'Production planning'], careers: ['Animator', 'Video Editor', 'Film Producer'], description: 'Craft visual stories through motion, film, and animation.' },
  { name: 'Education (Arts)', category: 'Education', keywords: ['teaching', 'mentoring', 'communication', 'leadership', 'patience'], strengths: ['Classroom facilitation', 'Curriculum planning'], careers: ['Teacher', 'Curriculum Developer', 'Academic Coordinator'], description: 'Prepare to teach and support learning in schools.' },
  { name: 'Education (Science)', category: 'Education', keywords: ['teaching', 'science', 'biology', 'physics', 'math', 'mentoring'], strengths: ['Science communication', 'Instructional design'], careers: ['Science Teacher', 'Lab Instructor', 'Education Officer'], description: 'Train to teach science subjects effectively.' },
];

export const suggestionChips = [
  'coding', 'design', 'biology', 'debate', 'teaching', 'leadership', 'math', 'creativity', 'research', 'communication', 'problem solving', 'empathy'
];

export const examplePrompts = [
  'I enjoy coding, math, and building apps.',
  'I love helping people, biology, and community service.',
  'I am creative, like drawing and branding, and enjoy storytelling.',
  'I like debating, reading policies, and justice topics.',
];

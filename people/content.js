/* PEOPLE PAGE: everything that changes lives here. How it moves is in app.js. */
window.PAGE = {
  ask: 'Ask Us',
  first: ['Data Engineer', 'AI Engineer', 'Solution Designer'],   /* tapped by themselves when the page opens */
  skills: ['Data Engineer', 'AI Engineer', 'Data Scientist', 'Data Analyst', 'Business Analyst', 'Solution Designer', 'Full-Stack Developer', 'Quality Engineer'],
  /* tool logos shown in the last step: one file each in the logos folder */
  logos: ['snowflake', 'claude', 'databricks', 'aws', 'powerbi', 'openai', 'kafka', 'python', 'azure', 'gemini', 'tableau', 'dbt', 'googlecloud', 'langchain', 'spark', 'postgresql', 'fabric', 'huggingface', 'googlebigquery', 'mcp', 'datafactory', 'crewai', 'sap', 'mlflow', 'awsglue', 'vertexai', 'airbyte', 'langfuse', 'oracle', 'azureai', 'talend'],
  other: { label: 'Others', add: 'Add this skill', full: 'That is a full team. Tap one to remove it.' },
  /* share of our people, in percent */
  floor: { shares: [[59, 'Data and System Engineers'], [24, 'AI Engineers'], [17, 'Solution Designers']], certified: ['50%+', 'Certified'] },
  steps: [
    { tab: 'Gap', title: 'Fill the Gaps in Your Team', text: 'Tap the skills you are missing.', button: 'Fill My Gap' },
    { tab: 'People', title: 'We Bring Them Together Three Ways', text: '', button: 'See My Team', beats: [['From Our Bench', 'Skilled people, ready to start'], ['Hired for You', 'AI helps us look, people decide'], ['Trained for You', 'Learning planned around your work']] },
    { tab: 'Team', title: 'How Should They Work With You?', text: '', button: 'Send Me This Team', see: 'Show Me This Team' }
  ],
  /* the three groups in the People step, and what each one goes through */
  groups: [
    { name: 'Our Bench', stops: ['Skills Match', 'Ready to Start'] },
    { name: 'New Hires', stops: ['Find', 'Screen', 'Test', 'Review', 'Meet'] },
    { name: 'Learning', stops: ['Learning Plan', 'Practice', 'Certified'] }
  ],
  shapes: [
    { id: 'specialist', name: 'Specialist', text: 'Joins your team as one of you', core: 'Your Team', say: 'as specialists in our team' },
    { id: 'pod', name: 'Pod', text: 'Mixed skills, with a delivery lead', core: 'Your Project', say: 'as a pod' },
    { id: 'coe', name: 'Centre of Excellence', text: 'Starts small and grows with demand', core: 'Shared Experts', say: 'as a Centre of Excellence' },
    { id: 'project', name: 'Complete Project', text: 'Agreed scope, cost and timeline', core: 'One Team, Start to Finish', say: 'to deliver a complete project' }
  ],
  /* the counter in the last step. Complete Project has none, because we plan that team */
  count: { title: 'How Many People?', one: 'person', many: 'people', less: 'One person fewer', more: 'One person more', max: 50 },
  back: 'Back',
  words: { team: 'Your Team', start: 'Your Idea', end: 'Delivered' },
  form: { title: 'Let’s Build Your Team', text: 'Change anything you like, and tell us how to reach you.', question: 'What do you need?', button: 'Send', back: 'Back', need: 'We need: ', missing: 'Please add an email or phone number so we can reply.', note: 'This form is not connected yet, so nothing was sent.' }
};

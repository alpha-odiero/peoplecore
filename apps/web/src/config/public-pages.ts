export type PublicPageMeta = {
  path: string
  title: string
  description: string
}

export type FeaturePageContent = PublicPageMeta & {
  slug: string
  h1: string
  intro: string
  highlights: string[]
  related: string[]
}

export type FaqItem = {
  question: string
  answer: string
}

export const FEATURE_PAGES: FeaturePageContent[] = [
  {
    path: '/features/employee-management',
    slug: 'employee-management',
    title: 'Employee Management Software',
    description: 'Manage employee records, employment status, departments, documents, CSV imports, org views, and audit history in one PeopleCore workspace.',
    h1: 'Employee management software for organized HR teams',
    intro: 'PeopleCore keeps employee information together so HR teams can find records, track status changes, and understand how the organization is structured without juggling spreadsheets.',
    highlights: [
      'Centralized employee profiles and employment details',
      'Status changes, department assignment, and department org views',
      'Document uploads through presigned, controlled storage',
      'CSV employee import with validation and idempotency',
      'Audit events that record important changes',
    ],
    related: ['attendance-management', 'leave-management', 'reports-and-analytics'],
  },
  {
    path: '/features/attendance-management',
    slug: 'attendance-management',
    title: 'Attendance Management System',
    description: 'Track daily attendance records and review attendance activity alongside other HR workflows in PeopleCore.',
    h1: 'Attendance management that stays connected to employee records',
    intro: 'PeopleCore records attendance activity and surfaces today’s attendance in the dashboard so managers can see who is present without leaving the workspace.',
    highlights: [
      'Daily attendance records per employee',
      'Dashboard summary for today’s attendance',
      'Attendance history in the dedicated attendance view',
      'Role-based access for HR and managers',
    ],
    related: ['leave-management', 'employee-management', 'reports-and-analytics'],
  },
  {
    path: '/features/leave-management',
    slug: 'leave-management',
    title: 'Leave Management Software',
    description: 'Review and decide on leave requests with PeopleCore leave management, approval queues, and clear request history.',
    h1: 'Leave management with a clear approval trail',
    intro: 'PeopleCore brings leave requests into the same workspace as employee records and approvals, making it easier to review requests and keep a record of decisions.',
    highlights: [
      'Leave requests tied to employee records',
      'Approval queue for pending decisions',
      'Dashboard visibility for pending leave',
      'Audit history for workflow activity',
    ],
    related: ['approvals-and-workflows', 'attendance-management', 'employee-management'],
  },
  {
    path: '/features/payroll-management',
    slug: 'payroll-management',
    title: 'Payroll Management Software',
    description: 'Keep payroll records connected to employee data in PeopleCore and review payroll information through role-based access.',
    h1: 'Payroll records connected to the employee lifecycle',
    intro: 'PeopleCore provides a payroll area inside the HR workspace so payroll information can be reviewed alongside the employee data it depends on.',
    highlights: [
      'Salary structures, payroll runs, and payslip records',
      'Permission-based access for payroll information',
      'Connected employee and department context',
      'Payroll run approval and CSV export',
    ],
    related: ['employee-management', 'reports-and-analytics', 'approvals-and-workflows'],
  },
  {
    path: '/features/performance-management',
    slug: 'performance-management',
    title: 'Performance Management Software',
    description: 'Run performance cycles and keep performance information linked to employees with PeopleCore performance management.',
    h1: 'Performance management without another disconnected tool',
    intro: 'PeopleCore includes performance cycles in the same system as employee records, so reviews and related workflows stay connected to the people they describe.',
    highlights: [
      'Performance cycles and review records',
      'Employee-linked goals and feedback',
      'Manager and HR access controls',
      'Workspace-wide reporting hooks',
    ],
    related: ['employee-management', 'recruitment', 'reports-and-analytics'],
  },
  {
    path: '/features/recruitment',
    slug: 'recruitment',
    title: 'Recruitment Management Software',
    description: 'Manage candidates and open positions in PeopleCore and move hiring work into the employee lifecycle.',
    h1: 'Recruitment management for growing teams',
    intro: 'PeopleCore tracks candidates and recruiting activity so hiring information can be reviewed before a candidate becomes an employee record.',
    highlights: [
      'Candidate records and recruiting sources',
      'Open position tracking on the dashboard',
      'Interviews, offers, and handoff into employee records',
      'Shared workspace for HR and hiring managers',
    ],
    related: ['employee-management', 'performance-management', 'approvals-and-workflows'],
  },
  {
    path: '/features/approvals-and-workflows',
    slug: 'approvals-and-workflows',
    title: 'HR Approval Workflows',
    description: 'Route HR approvals, follow-up queues, and notifications through PeopleCore workflows with a visible audit trail.',
    h1: 'HR approval workflows your team can actually follow',
    intro: 'PeopleCore combines approvals, follow-up queues, and notifications so requests move through a visible process instead of getting lost in inboxes.',
    highlights: [
      'Approval queues for HR decisions',
      'Follow-up queue built from pending HR requests',
      'Notifications for pending items',
      'Audit events for workflow actions',
    ],
    related: ['leave-management', 'payroll-management', 'employee-management'],
  },
  {
    path: '/features/reports-and-analytics',
    slug: 'reports-and-analytics',
    title: 'HR Reports and Dashboards',
    description: 'Review workforce information through PeopleCore dashboards, reports, and activity feeds built on your HR data.',
    h1: 'HR reporting built on live workspace data',
    intro: 'PeopleCore brings dashboard totals, reports, and an activity feed into one place so HR leaders can review headcount, approvals, and recent changes.',
    highlights: [
      'Dashboard summaries for employees and departments',
      'Reports based on existing HR records',
      'Activity feed for recent workspace events',
      'Audit log for detailed change history',
    ],
    related: ['employee-management', 'attendance-management', 'performance-management'],
  },
]

export const STATIC_PUBLIC_PAGES: PublicPageMeta[] = [
  {
    path: '/',
    title: 'Employee Management Software for HR Teams',
    description: 'PeopleCore brings employee records, attendance, leave, payroll, recruiting, performance, and HR workflows together in one secure workspace.',
  },
  {
    path: '/features',
    title: 'HR Software Features',
    description: 'Explore the PeopleCore HR platform: employee records, attendance, leave, payroll, recruiting, performance, approvals, and reporting.',
  },
  {
    path: '/about',
    title: 'About PeopleCore',
    description: 'Learn what PeopleCore is, who it serves, and how its employee management workspace supports everyday HR operations.',
  },
  {
    path: '/faqs',
    title: 'PeopleCore FAQs',
    description: 'Answers to common questions about PeopleCore employee management software, access control, tenant workspaces, and HR workflows.',
  },
  {
    path: '/docs',
    title: 'PeopleCore Documentation',
    description: 'Practical guides for setting up PeopleCore, managing employee records, running HR workflows, and reviewing workspace activity.',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    description: 'Read how PeopleCore handles account information, employee workspace data, authentication, and local session storage.',
  },
  {
    path: '/terms-of-service',
    title: 'Terms of Service',
    description: 'Understand the terms that apply when you create and use a PeopleCore employee management workspace.',
  },
]

export const HOME_FAQ: FaqItem[] = [
  {
    question: 'What is PeopleCore?',
    answer: 'PeopleCore is an employee management system that brings employee records, HR workflows, attendance, leave, payroll, recruiting, performance, and reporting into one workspace.',
  },
  {
    question: 'Who is PeopleCore for?',
    answer: 'It is built for HR teams, people managers, and administrators who need to manage employee information and day-to-day HR workflows in a shared system.',
  },
  {
    question: 'Can I manage more than one organization in PeopleCore?',
    answer: 'PeopleCore uses tenant workspaces, so each organization gets its own separated workspace, users, roles, and employee records.',
  },
  {
    question: 'Does PeopleCore support importing employee data?',
    answer: 'Yes. The workspace includes an employee import area for CSV files.',
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is PeopleCore?',
    answer: 'PeopleCore is employee management software that brings employee records, HR workflows, attendance, leave, payroll, recruiting, performance, and reporting into one workspace.',
  },
  {
    question: 'Can PeopleCore manage separate organizations?',
    answer: 'Yes. PeopleCore uses tenant workspaces so each organization has its own users, roles, and employee records.',
  },
  {
    question: 'Who can access employee information?',
    answer: 'Access is controlled by workspace roles and permissions. Sensitive areas such as payroll and administration are gated by permission checks.',
  },
  {
    question: 'Does PeopleCore keep a record of changes?',
    answer: 'Yes. The workspace includes audit events and an activity feed so teams can review important actions.',
  },
  {
    question: 'Can employee data be imported into PeopleCore?',
    answer: 'Yes. The import area accepts employee CSV files and reports validation issues before starting an import.',
  },
  {
    question: 'Does PeopleCore support light and dark themes?',
    answer: 'Yes. The workspace theme can be toggled and the preference is saved locally in the browser.',
  },
  {
    question: 'How do I get started with PeopleCore?',
    answer: 'Create a workspace from the Get Started page, then add employees, departments, and the HR workflows your organization needs.',
  },
  {
    question: 'How do I sign in to my workspace?',
    answer: 'Use the existing Sign In page with the credentials issued by your workspace administrator.',
  },
  {
    question: 'What should I do if I cannot access a workspace area?',
    answer: 'Check that you are signed in with the correct account, then ask your workspace administrator whether your role includes the required permission.',
  },
  {
    question: 'Where can I review changes made in the workspace?',
    answer: 'Workspace activity and audit views show important actions where your role has permission to access them.',
  },
]

export const INDEXABLE_PAGES: PublicPageMeta[] = [
  ...STATIC_PUBLIC_PAGES,
  ...FEATURE_PAGES.map(({ path, title, description }) => ({ path, title, description })),
]

export function findFeaturePage(slug?: string): FeaturePageContent | undefined {
  return FEATURE_PAGES.find((page) => page.slug === slug)
}

export function findPublicPage(path: string): PublicPageMeta | undefined {
  return INDEXABLE_PAGES.find((page) => page.path === path)
}

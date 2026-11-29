import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { MarketingLayout } from '@/features/marketing/MarketingLayout'

const HomePage = lazy(() => import('@/features/marketing/HomePage').then((m) => ({ default: m.HomePage })))
const FeaturesPage = lazy(() => import('@/features/marketing/FeaturesPages').then((m) => ({ default: m.FeaturesPage })))
const FeatureDetailPage = lazy(() => import('@/features/marketing/FeaturesPages').then((m) => ({ default: m.FeatureDetailPage })))
const AboutPage = lazy(() => import('@/features/marketing/ContentPages').then((m) => ({ default: m.AboutPage })))
const FaqPage = lazy(() => import('@/features/marketing/ContentPages').then((m) => ({ default: m.FaqPage })))
const DocsPage = lazy(() => import('@/features/marketing/ContentPages').then((m) => ({ default: m.DocsPage })))
const PrivacyPage = lazy(() => import('@/features/marketing/ContentPages').then((m) => ({ default: m.PrivacyPage })))
const TermsPage = lazy(() => import('@/features/marketing/ContentPages').then((m) => ({ default: m.TermsPage })))
const NotFoundPage = lazy(() => import('@/features/marketing/ContentPages').then((m) => ({ default: m.NotFoundPage })))
const LoginPage = lazy(() => import('@/features/auth/LoginPage').then((m) => ({ default: m.LoginPage })))
const RegisterPage = lazy(() => import('@/features/auth/RegisterPage').then((m) => ({ default: m.RegisterPage })))
const DashboardPage = lazy(() => import('@/features/dashboard/DashboardPage').then((m) => ({ default: m.DashboardPage })))
const EmployeesPage = lazy(() => import('@/features/employees/EmployeesPage').then((m) => ({ default: m.EmployeesPage })))
const EmployeeDetailPage = lazy(() => import('@/features/employees/EmployeeDetailPage').then((m) => ({ default: m.EmployeeDetailPage })))
const DepartmentsPage = lazy(() => import('@/features/org/DepartmentsPage').then((m) => ({ default: m.DepartmentsPage })))
const OrgChartPage = lazy(() => import('@/features/org/OrgChartPage').then((m) => ({ default: m.OrgChartPage })))
const UsersRolesPage = lazy(() => import('@/features/users-roles/UsersRolesPage').then((m) => ({ default: m.UsersRolesPage })))
const AuditLogPage = lazy(() => import('@/features/audit/AuditLogPage').then((m) => ({ default: m.AuditLogPage })))
const SettingsPage = lazy(() => import('@/features/settings/SettingsPage').then((m) => ({ default: m.SettingsPage })))
const ApprovalsPage = lazy(() => import('@/features/approvals/ApprovalsPage').then((m) => ({ default: m.ApprovalsPage })))
const AttendancePage = lazy(() => import('@/features/attendance/AttendancePage').then((m) => ({ default: m.AttendancePage })))
const ReportsPage = lazy(() => import('@/features/reports/ReportsPage').then((m) => ({ default: m.ReportsPage })))
const LeavePage = lazy(() => import('@/features/leave/LeavePage').then((m) => ({ default: m.LeavePage })))
const PayrollPage = lazy(() => import('@/features/payroll/PayrollPage').then((m) => ({ default: m.PayrollPage })))
const RecruitingPage = lazy(() => import('@/features/recruiting/RecruitingPage').then((m) => ({ default: m.RecruitingPage })))
const OnboardingPage = lazy(() => import('@/features/onboarding/OnboardingPage').then((m) => ({ default: m.OnboardingPage })))
const PerformancePage = lazy(() => import('@/features/performance/PerformancePage').then((m) => ({ default: m.PerformancePage })))
const TasksPage = lazy(() => import('@/features/tasks/TasksPage').then((m) => ({ default: m.TasksPage })))
const CalendarPage = lazy(() => import('@/features/calendar/CalendarPage').then((m) => ({ default: m.CalendarPage })))
const ImportExportPage = lazy(() => import('@/features/import-export/ImportExportPage').then((m) => ({ default: m.ImportExportPage })))
const ActivityFeedPage = lazy(() => import('@/features/activity/ActivityFeedPage').then((m) => ({ default: m.ActivityFeedPage })))

export function App() {
  return (
    <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
      <Routes>
        <Route element={<MarketingLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/features/:slug" element={<FeatureDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faq" element={<Navigate to="/faqs" replace />} />
          <Route path="/faqs" element={<FaqPage />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/privacy-policy" element={<PrivacyPage />} />
          <Route path="/terms-of-service" element={<TermsPage />} />
        </Route>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/activity" element={<ActivityFeedPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/employees" element={<EmployeesPage />} />
            <Route path="/employees/:id" element={<EmployeeDetailPage />} />
            <Route path="/org/departments" element={<DepartmentsPage />} />
            <Route path="/org/chart" element={<OrgChartPage />} />
            <Route path="/approvals" element={<ApprovalsPage />} />
            <Route path="/tasks" element={<TasksPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/leave" element={<LeavePage />} />
            <Route path="/attendance" element={<AttendancePage />} />
            <Route path="/payroll" element={<PayrollPage />} />
            <Route path="/recruiting" element={<RecruitingPage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/performance" element={<PerformancePage />} />
            <Route path="/admin/users-roles" element={<UsersRolesPage />} />
            <Route path="/admin/audit" element={<AuditLogPage />} />
            <Route path="/admin/import-export" element={<ImportExportPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}

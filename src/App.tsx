import { Navigate, Route, Routes } from "react-router-dom"
import { Toaster } from "react-hot-toast"
import ProtectedRoute from "@/components/shared/ProtectedRoute"
import AuthPage from "@/features/auth/AuthPage"
import ContributionDetailPage from "@/features/contributions/ContributionDetailPage"
import ContributionsPage from "@/features/contributions/ContributionsPage"
import MemberContributionDetailPage from "@/features/contributions/MemberContributionDetailPage"
import RecurringContributionDetailPage from "@/features/recurring-contributions/RecurringContributionDetailPage"
import RecurringContributionsPage from "@/features/recurring-contributions/RecurringContributionsPage"
import DashboardPage from "@/features/dashboard/DashboardPage"
import ExpensesPage from "@/features/expenses/ExpensesPage"
import MembersPage from "@/features/members/MembersPage"
import ProfilePage from "@/features/profile/ProfilePage"
import UsersPage from "@/features/users/UsersPage"

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<AuthPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/members"
          element={
            <ProtectedRoute permission="members:read">
              <MembersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contributions"
          element={
            <ProtectedRoute permission="contributions:read">
              <ContributionsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contributions/:id"
          element={
            <ProtectedRoute permission="contributions:read">
              <ContributionDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contributions/:contributionId/members/:memberId"
          element={
            <ProtectedRoute permission="contributions:read">
              <MemberContributionDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recurring-contributions"
          element={
            <ProtectedRoute permission="contributions:read">
              <RecurringContributionsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recurring-contributions/:id"
          element={
            <ProtectedRoute permission="contributions:read">
              <RecurringContributionDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/expenses"
          element={
            <ProtectedRoute permission="expenses:read">
              <ExpensesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users"
          element={
            <ProtectedRoute permission="users:read">
              <UsersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
      <Toaster position="top-center" />
    </>
  )
}

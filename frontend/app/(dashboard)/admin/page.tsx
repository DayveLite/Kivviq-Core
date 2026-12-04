'use client'

import { useCallback, useEffect, useState } from 'react'
import { getToken } from '@/lib/auth'

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === 'production'
    ? 'https://kivviq.ethiodeploy.app'
    : 'http://localhost:8000')

interface UserRow {
  id: string
  email: string
  is_active: boolean
  created_at: string
  run_count: number
  last_run_at: string | null
}

type LoadState =
  | { status: 'loading' }
  | { status: 'ready'; users: UserRow[] }
  | { status: 'unauthorized'; message: string }
  | { status: 'forbidden'; message: string }
  | { status: 'error'; message: string }

function formatDate(value: string | null): string {
  if (!value) return '—'
  const date = new Date(value.endsWith('Z') ? value : `${value}Z`)
  return Number.isNaN(date.getTime()) ? '—' : date.toLocaleString()
}

export default function AdminPage() {
  const [state, setState] = useState<LoadState>({ status: 'loading' })

  const loadUsers = useCallback(async () => {
    setState({ status: 'loading' })

    const token = getToken()
    if (!token) {
      setState({
        status: 'unauthorized',
        message: 'Your session is missing. Sign in again, then reopen the admin page.',
      })
      return
    }

    try {
      const response = await fetch(`${API_URL}/api/v1/admin/users`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      })

      if (response.status === 401) {
        setState({
          status: 'unauthorized',
          message: 'Your session is invalid or expired. Sign out and sign in again.',
        })
        return
      }

      if (response.status === 403 || response.status === 404) {
        setState({
          status: 'forbidden',
          message:
            'This account is not authorized for the admin panel. Add the exact sign-in email to ADMIN_EMAILS in the backend deployment environment, then restart or redeploy the backend.',
        })
        return
      }

      if (!response.ok) {
        throw new Error(`The backend returned HTTP ${response.status}.`)
      }

      const data = (await response.json()) as { users?: UserRow[] }
      if (!Array.isArray(data.users)) {
        throw new Error('The admin endpoint returned an unexpected response.')
      }

      setState({ status: 'ready', users: data.users })
    } catch (error) {
      setState({
        status: 'error',
        message:
          error instanceof Error
            ? `${error.message} Check that NEXT_PUBLIC_API_URL points to the live Kivviq backend (${API_URL}).`
            : 'Unable to load admin data. Check the backend URL and try again.',
      })
    }
  }, [])

  useEffect(() => {
    void loadUsers()
  }, [loadUsers])

  if (state.status === 'loading') {
    return <div className="p-10 text-sm text-slate-400">Loading admin data…</div>
  }

  if (state.status !== 'ready') {
    const title =
      state.status === 'unauthorized'
        ? 'Sign-in required'
        : state.status === 'forbidden'
          ? 'Admin access not configured'
          : 'Could not load admin data'

    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">{state.message}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              onClick={() => void loadUsers()}
              className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Try again
            </button>
            {state.status === 'unauthorized' && (
              <a
                href="/login"
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Sign in
              </a>
            )}
          </div>
        </div>
      </div>
    )
  }

  const { users } = state
  const active = users.filter((user) => user.run_count > 0).length

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">Admin · Signups</h1>
          <p className="mt-1 text-sm text-slate-500">
            {users.length} registered · {active} have sent at least one run
          </p>
        </div>
        <button
          onClick={() => void loadUsers()}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          Refresh
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[560px] text-sm">
          <thead className="bg-slate-50 text-left text-xs text-slate-500">
            <tr>
              <th className="px-4 py-2.5 font-medium">Email</th>
              <th className="px-4 py-2.5 font-medium">Signed up</th>
              <th className="px-4 py-2.5 text-right font-medium">Runs</th>
              <th className="px-4 py-2.5 font-medium">Last run</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t border-slate-100">
                <td className="px-4 py-2.5 text-slate-800">{user.email}</td>
                <td className="px-4 py-2.5 text-slate-500">{formatDate(user.created_at)}</td>
                <td className="px-4 py-2.5 text-right font-mono text-slate-700">{user.run_count}</td>
                <td className="px-4 py-2.5 text-slate-500">{formatDate(user.last_run_at)}</td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-sm text-slate-400">
                  No registered users yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

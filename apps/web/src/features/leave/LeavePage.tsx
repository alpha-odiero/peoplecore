import { useCallback, useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { employeesApi, leaveApi, type LeaveBalanceRecord, type LeaveRequestRecord, type LeaveTypeRecord } from '@/lib/api'
import { useAuth } from '@/lib/auth'

type LeaveFormPayload = {
  employeeId: string
  leaveTypeId?: string
  startDate: string
  endDate: string
  reason?: string
}

type EmployeeOption = { id: string; firstName: string; lastName: string }

type NewLeaveRequestModalProps = {
  open: boolean
  employees: EmployeeOption[]
  types: LeaveTypeRecord[]
  preferredEmployeeId?: string | null
  onClose: () => void
  onSubmit: (payload: LeaveFormPayload) => Promise<boolean>
}

function NewLeaveRequestModal({
  open,
  employees,
  types,
  preferredEmployeeId,
  onClose,
  onSubmit,
}: NewLeaveRequestModalProps) {
  const [employeeId, setEmployeeId] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [reason, setReason] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const leaveType = useMemo(
    () => types.find((type) => type.code === 'ANNUAL') ?? types.find((type) => type.isActive) ?? types[0],
    [types],
  )

  useEffect(() => {
    if (!open) return
    setEmployeeId((current) => {
      if (current && employees.some((employee) => employee.id === current)) return current
      if (preferredEmployeeId && employees.some((employee) => employee.id === preferredEmployeeId)) return preferredEmployeeId
      return employees[0]?.id || ''
    })
  }, [open, employees, preferredEmployeeId])

  const effectiveEndDate = endDate || startDate
  const blockedReason =
    !employees.length ? 'Create an employee before submitting a leave request.'
      : !employeeId ? 'Select an employee.'
        : !startDate ? 'Choose a start date.'
          : endDate && endDate < startDate ? 'End date must be on or after start date.'
            : ''

  async function handleSubmit() {
    if (submitting || blockedReason) return
    setSubmitting(true)
    try {
      const submitted = await onSubmit({
        employeeId,
        ...(leaveType?.id ? { leaveTypeId: leaveType.id } : {}),
        startDate,
        endDate: effectiveEndDate,
        reason: reason || undefined,
      })
      if (submitted) {
        setStartDate('')
        setEndDate('')
        setReason('')
        onClose()
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Modal open={open} title="New leave request" onClose={onClose}>
      <div className="space-y-3">
        {!employees.length && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] text-amber-800 sm:text-xs">
            No employees are available.
          </div>
        )}
        <select value={employeeId} onChange={(event) => setEmployeeId(event.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-500 sm:px-4 sm:py-2.5">
          <option value="">Select employee</option>
          {employees.map((employee) => <option key={employee.id} value={employee.id}>{employee.firstName} {employee.lastName}</option>)}
        </select>
        {leaveType && (
          <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
            <span className="text-xs text-slate-500">Leave type</span>
            <span className="truncate text-sm font-medium text-slate-900">{leaveType.name}</span>
          </div>
        )}
        <div className="grid grid-cols-2 gap-2">
          <input type="date" aria-label="Start date" value={startDate} onChange={(event) => setStartDate(event.target.value)} className="w-full min-w-0 rounded-xl border border-slate-300 px-2.5 py-2 text-xs outline-none focus:border-brand-500 sm:px-3 sm:text-sm" />
          <input type="date" aria-label="End date (optional)" value={endDate} onChange={(event) => setEndDate(event.target.value)} className="w-full min-w-0 rounded-xl border border-slate-300 px-2.5 py-2 text-xs outline-none focus:border-brand-500 sm:px-3 sm:text-sm" />
        </div>
        <textarea value={reason} onChange={(event) => setReason(event.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-500" placeholder="Reason (optional)" rows={2} />
        {blockedReason && <p className="text-[11px] text-slate-500 sm:text-xs">{blockedReason}</p>}
        <div className="grid grid-cols-2 gap-2">
          <Button variant="secondary" className="w-full" onClick={onClose}>Cancel</Button>
          <Button className="w-full" onClick={() => void handleSubmit()} disabled={submitting || Boolean(blockedReason)}>{submitting ? 'Submitting...' : 'Submit request'}</Button>
        </div>
      </div>
    </Modal>
  )
}

export function LeavePage() {
  const { user } = useAuth()
  const [types, setTypes] = useState<LeaveTypeRecord[]>([])
  const [balances, setBalances] = useState<LeaveBalanceRecord[]>([])
  const [requests, setRequests] = useState<LeaveRequestRecord[]>([])
  const [employees, setEmployees] = useState<EmployeeOption[]>([])
  const [creating, setCreating] = useState(false)
  const [loading, setLoading] = useState(true)

  const loadCatalog = useCallback(async () => {
    const [typesResult, employeesResult] = await Promise.allSettled([
      leaveApi.types(),
      employeesApi.list({ pageSize: 100 }),
    ])
    if (typesResult.status === 'fulfilled') setTypes(typesResult.value)
    else toast.error(typesResult.reason instanceof Error ? typesResult.reason.message : 'Unable to load leave types')
    if (employeesResult.status === 'fulfilled') setEmployees(employeesResult.value.data)
    else toast.error(employeesResult.reason instanceof Error ? employeesResult.reason.message : 'Unable to load employees')
  }, [])

  const refreshActivity = useCallback(async () => {
    const [balancesResult, requestsResult] = await Promise.allSettled([
      leaveApi.balances(),
      leaveApi.requests({}),
    ])
    if (balancesResult.status === 'fulfilled') setBalances(balancesResult.value)
    else toast.error(balancesResult.reason instanceof Error ? balancesResult.reason.message : 'Unable to load leave balances')
    if (requestsResult.status === 'fulfilled') setRequests(requestsResult.value)
    else toast.error(requestsResult.reason instanceof Error ? requestsResult.reason.message : 'Unable to load leave requests')
  }, [])

  useEffect(() => {
    void (async () => {
      setLoading(true)
      await Promise.all([loadCatalog(), refreshActivity()])
      setLoading(false)
    })()
  }, [loadCatalog, refreshActivity])

  const summary = useMemo(() => ({
    allowance: balances.reduce((sum, row) => sum + row.allowanceDays, 0),
    used: balances.reduce((sum, row) => sum + row.usedDays, 0),
    pending: balances.reduce((sum, row) => sum + row.pendingDays, 0),
  }), [balances])

  const submitRequest = useCallback(async (payload: LeaveFormPayload) => {
    try {
      await leaveApi.request(payload)
      toast.success('Leave request submitted')
      await refreshActivity()
      return true
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to submit leave request')
      return false
    }
  }, [refreshActivity])

  async function decide(id: string, decision: 'approved' | 'rejected') {
    try {
      await leaveApi.decide(id, decision)
      toast.success(`Leave ${decision}`)
      await refreshActivity()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to update leave request')
    }
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader eyebrow="Time & Leave" title="Leave Management" description="Leave balances, requests, and approvals." action={<Button className="w-full sm:w-auto" onClick={() => setCreating(true)}>New leave request</Button>} />
      <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
        {[
          ['Annual allowance', `${summary.allowance} days`],
          ['Used this year', `${summary.used} days`],
          ['Pending requests', `${summary.pending} days`],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm backdrop-blur sm:p-5">
            <div className="text-xs text-slate-500 sm:text-sm">{label}</div>
            <div className="mt-1.5 text-xl font-bold text-slate-900 sm:mt-2 sm:text-2xl">{value}</div>
          </div>
        ))}
      </div>
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm backdrop-blur">
        <div className="border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-900 sm:px-5 sm:py-4">Leave requests</div>
        <div className="table-scroll">
          <table className="min-w-full text-xs sm:text-sm">
          <thead className="bg-slate-50/80 text-left text-slate-500"><tr><th className="px-3 py-2.5 font-medium sm:px-5 sm:py-3">Employee</th><th className="px-3 py-2.5 font-medium sm:px-5 sm:py-3">Type</th><th className="px-3 py-2.5 font-medium sm:px-5 sm:py-3">Period</th><th className="px-3 py-2.5 font-medium sm:px-5 sm:py-3">Days</th><th className="px-3 py-2.5 font-medium sm:px-5 sm:py-3">Status</th><th className="px-3 py-2.5 font-medium sm:px-5 sm:py-3">Action</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {requests.map((request) => (
              <tr key={request.id} className="hover:bg-slate-50/60">
                <td className="px-3 py-3 font-medium text-slate-900 sm:px-5 sm:py-4">{request.employee.firstName} {request.employee.lastName}</td>
                <td className="px-3 py-3 text-slate-600 sm:px-5 sm:py-4">{request.leaveType.name}</td>
                <td className="px-3 py-3 text-slate-600 sm:px-5 sm:py-4">{request.startDate.slice(0, 10)} → {request.endDate.slice(0, 10)}</td>
                <td className="px-3 py-3 text-slate-600 sm:px-5 sm:py-4">{request.days}</td>
                <td className="px-3 py-3 capitalize text-slate-600 sm:px-5 sm:py-4">{request.status}</td>
                <td className="px-3 py-3 sm:px-5 sm:py-4">
                  {request.status === 'pending' ? (
                    <div className="flex gap-2">
                      <Button variant="secondary" onClick={() => void decide(request.id, 'approved')}>Approve</Button>
                      <Button variant="ghost" onClick={() => void decide(request.id, 'rejected')}>Reject</Button>
                    </div>
                  ) : <span className="text-slate-400">—</span>}
                </td>
              </tr>
            ))}
            {requests.length === 0 && <tr><td colSpan={6} className="px-3 py-8 text-center text-slate-500 sm:px-5 sm:py-12">{loading ? 'Loading leave requests...' : 'No leave requests yet.'}</td></tr>}
          </tbody>
          </table>
        </div>
      </div>
      <NewLeaveRequestModal
        open={creating}
        employees={employees}
        types={types}
        preferredEmployeeId={user?.employeeId}
        onClose={() => setCreating(false)}
        onSubmit={submitRequest}
      />
    </div>
  )
}

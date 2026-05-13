import { cn } from '@/lib/cn'

interface EyebrowProps { icon?: string; children: React.ReactNode; className?: string }
export function SectionEyebrow({ icon, children, className }: EyebrowProps) {
  return (
    <div className={cn('flex items-center gap-2 mb-4', className)}>
      {icon && <i className={`ti ti-${icon} text-[#F4845F] text-[13px]`} aria-hidden="true" />}
      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1A1612]">{children}</span>
      <div className="flex-1 h-[1.5px] bg-[#F0EBE3]" />
    </div>
  )
}

interface StatCardProps {
  label: string
  value: string
  note?: string
  noteColor?: string
  valueColor?: string
}
export function StatCard({ label, value, note, noteColor = '#B0A090', valueColor = '#1A1612' }: StatCardProps) {
  return (
    <div className="p-[0.9rem_1.1rem] border-r border-[#F0EBE3] last:border-r-0">
      <div className="text-[10px] uppercase tracking-[0.13em] text-[#B0A090] mb-1">{label}</div>
      <div className="font-serif text-[21px] font-semibold tracking-tight" style={{ color: valueColor }}>{value}</div>
      {note && <div className="text-[11px] mt-0.5" style={{ color: noteColor }}>{note}</div>}
    </div>
  )
}

export function EmptyState({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <div className="text-center py-10 px-4 border-[1.5px] border-dashed border-[#F0EBE3] rounded-[13px] mb-5">
      <i className={`ti ti-${icon} text-[24px] block mb-2 text-[#D0C8C0]`} aria-hidden="true" />
      <p className="text-[13px] text-[#B0A090]">{children}</p>
    </div>
  )
}

interface AddButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { children: React.ReactNode }
export function AddButton({ children, className, ...props }: AddButtonProps) {
  return (
    <button
      className={cn('w-full py-[9px] bg-[#F4845F] text-white rounded-[10px] text-[13px] font-semibold hover:opacity-90 transition-opacity', className)}
      {...props}
    >
      {children}
    </button>
  )
}

interface FieldProps { label: string; children: React.ReactNode }
export function Field({ label, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[11px] text-[#B0A090] tracking-[0.03em]">{label}</label>
      {children}
    </div>
  )
}

export function FieldInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className="border-b border-[#F0EBE3] bg-transparent text-[14px] text-[#1A1612] outline-none py-0.5 px-1 focus:border-[#F4845F] transition-colors w-full"
      {...props}
    />
  )
}

export function FieldRow({ prefix, children }: { prefix?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-1">
      {prefix && <span className="text-[13px] text-[#F4845F] font-medium">{prefix}</span>}
      {children}
    </div>
  )
}

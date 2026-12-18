import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react';
import { LoaderCircle, Orbit } from 'lucide-react';
export const field = 'w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-500 focus:border-brand focus:outline-none focus:ring-2 focus:ring-indigo-100';
export const primary = 'inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed';
export const secondary = 'inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm font-semibold text-ink hover:bg-slate-50';
export function Button({ children, busy = false, variant = 'primary', className = '', disabled, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & {
    busy?: boolean;
    variant?: 'primary' | 'secondary';
}) { return <button {...props} disabled={disabled || busy} className={`${variant === 'primary' ? primary : secondary} ${className}`}>{busy && <LoaderCircle aria-hidden="true" size={16} className="animate-spin"/>}{children}</button>; }
export function Input({ className = '', ...props }: InputHTMLAttributes<HTMLInputElement>) { return <input {...props} className={`${field} ${className}`}/>; }
export function Panel({ children, className = '' }: {
    children: ReactNode;
    className?: string;
}) { return <section className={`rounded-2xl border border-line bg-white p-5 shadow-sm ${className}`}>{children}</section>; }
export function Notice({ children, error = false }: {
    children: ReactNode;
    error?: boolean;
}) { return <div role={error ? 'alert' : 'status'} className={`rounded-xl border p-3 text-sm ${error ? 'border-red-200 bg-red-50 text-red-800' : 'border-indigo-200 bg-indigo-50 text-indigo-900'}`}>{children}</div>; }
export function Brand() { return <div className="flex items-center gap-2.5 font-bold tracking-tight"><span className="grid size-9 place-items-center rounded-xl bg-brand text-white"><Orbit size={22} aria-hidden="true"/></span><span className="text-xl">Orbit<span className="text-indigo-400"> AI</span></span></div>; }

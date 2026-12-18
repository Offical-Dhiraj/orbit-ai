"use client";
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Input, Notice } from './ui';
export default function AuthForm({ initialRegister = false }: {
    initialRegister?: boolean;
}) {
    const router = useRouter();
    const [register, setRegister] = useState(initialRegister), [email, setEmail] = useState(''), [password, setPassword] = useState(''), [busy, setBusy] = useState(false), [error, setError] = useState(''), [info, setInfo] = useState('');
    async function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); setBusy(true); setError(''); setInfo(''); try {
        const r = await fetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password, mode: register ? 'register' : 'login' }) });
        const data = await r.json();
        if (!r.ok)
            throw new Error(data.error);
        if (data.signedIn) {
            router.replace('/dashboard');
            router.refresh();
        }
        else {
            setInfo('Check your email for the confirmation link, then sign in.');
            setRegister(false);
        }
    }
    catch (e) {
        setError(e instanceof Error ? e.message : 'Unable to connect');
    }
    finally {
        setBusy(false);
    } }
    return <><h1 className="text-3xl font-bold tracking-tight">{register ? 'Create account' : 'Welcome back'}</h1><p className="mt-2 text-sm text-muted">{register ? 'Start your private workspace.' : 'Sign in to your Orbit workspace.'}</p><form onSubmit={submit} className="mt-7 space-y-4"><label className="block text-sm font-medium">Email address<Input className="mt-1.5" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"/></label><label className="block text-sm font-medium">Password<Input className="mt-1.5" type="password" autoComplete={register ? 'new-password' : 'current-password'} minLength={8} maxLength={128} required value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 8 characters"/></label>{error && <Notice error>{error}</Notice>}{info && <Notice>{info}</Notice>}<Button busy={busy} type="submit" className="w-full">{register ? 'Create account' : 'Sign in'}</Button></form><p className="mt-6 text-center text-sm text-muted">{register ? 'Already have an account?' : 'New to Orbit?'} <button type="button" disabled={busy} className="font-semibold text-brand underline-offset-4 hover:underline" onClick={() => { setRegister(!register); setError(''); setInfo(''); }}>{register ? 'Sign in' : 'Create account'}</button></p></>;
}

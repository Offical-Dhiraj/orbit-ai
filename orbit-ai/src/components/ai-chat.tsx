"use client";
import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Sparkles, Send, UserRound, RotateCcw, Copy } from 'lucide-react';
import type { Message } from '@/lib/types';
import { Button, Notice, Panel, field } from './ui';
const suggestions = ['Create a 7-day plan for a SaaS dashboard.', 'Break a React project into manageable tasks.', 'Suggest ways to improve website accessibility.'];
export default function AIChat() {
    const [messages, setMessages] = useState<Message[]>([]), [input, setInput] = useState(''), [busy, setBusy] = useState(false), [error, setError] = useState(''), [copied, setCopied] = useState(false);
    const end = useRef<HTMLDivElement>(null);
    useEffect(() => { if (messages.length)
        end.current?.scrollIntoView({ behavior: 'auto', block: 'nearest' }); }, [messages, busy]);
    async function send(e: FormEvent) { e.preventDefault(); const text = input.trim(); if (!text || busy)
        return; setError(''); setInput(''); setBusy(true); const previous = messages; const next: Message[] = [...messages, { role: 'user', text }]; setMessages(next); try {
        const r = await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: next.slice(-13).map(m => ({ ...m, text: m.text.slice(0, m.role === 'user' ? 2000 : 12000) })) }) });
        const data = await r.json();
        if (!r.ok)
            throw new Error(data.error);
        setMessages([...next, { role: 'assistant', text: data.text }]);
    }
    catch (e) {
        setError(e instanceof Error ? e.message : 'AI request failed');
        setMessages(previous);
        setInput(text);
    }
    finally {
        setBusy(false);
    } }
    async function copy(text: string) { try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
    }
    catch {
        setError('Clipboard unavailable. Select and copy the text manually.');
    } }
    return <div className="space-y-5"><header className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-widest text-brand">Intelligence</p><h1 className="mt-2 text-3xl font-bold tracking-tight">AI Assistant</h1><p className="mt-1 text-sm text-muted">Your creative partner for planning and productivity.</p></div><Button variant="secondary" disabled={busy} onClick={() => { setMessages([]); setInput(''); setError(''); setCopied(false); }}><RotateCcw size={16}/> New chat</Button></header><Panel className="flex min-h-[65vh] flex-col"><div role="log" aria-label="Chat conversation" aria-live="polite" className="max-h-[58vh] flex-1 space-y-5 overflow-y-auto p-1 sm:p-3">{messages.length === 0 && <div className="mx-auto max-w-lg py-12 text-center"><span className="mx-auto grid size-14 place-items-center rounded-2xl bg-indigo-100 text-brand"><Sparkles size={28}/></span><h2 className="mt-4 text-2xl font-bold">What are we working on?</h2><p className="mt-2 text-sm text-muted">Choose a prompt or ask your own question.</p><div className="mt-6 grid gap-2">{suggestions.map(s => <button key={s} onClick={() => setInput(s)} className="rounded-xl border border-line bg-white p-3 text-left text-sm hover:border-brand hover:bg-indigo-50">{s}</button>)}</div></div>}{messages.map((m, i) => <div key={i} className={`flex gap-2 sm:gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}><span className={`grid size-8 shrink-0 place-items-center rounded-full ${m.role === 'user' ? 'order-2 bg-slate-200' : 'bg-indigo-100 text-brand'}`}>{m.role === 'user' ? <UserRound size={16}/> : <Sparkles size={16}/>}</span><div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${m.role === 'user' ? 'bg-brand text-white' : 'bg-slate-100 text-ink'}`}><p className="mb-1 text-xs font-bold">{m.role === 'user' ? 'You' : 'Orbit AI'}</p><p className="whitespace-pre-wrap break-words leading-relaxed">{m.text}</p>{m.role === 'assistant' && <button aria-label="Copy AI response" onClick={() => copy(m.text)} className="mt-2 rounded p-1 text-muted hover:bg-white"><Copy size={15}/></button>}</div></div>)}{busy && <p role="status" className="animate-pulse text-sm text-muted">Orbit is thinking…</p>}<div ref={end}/></div>{error && <Notice error>{error}</Notice>}{copied && <p role="status" className="text-xs text-muted">Response copied.</p>}<form onSubmit={send} className="mt-4 border-t border-line pt-4"><label htmlFor="message" className="sr-only">Message</label><div className="flex items-end gap-2"><textarea id="message" className={`${field} min-h-16 resize-y`} maxLength={2000} rows={2} placeholder="Ask anything about your project…" value={input} onChange={e => setInput(e.target.value)} disabled={busy}/><Button type="submit" busy={busy} disabled={!input.trim()} aria-label="Send message"><Send size={17}/><span className="hidden sm:inline">Send</span></Button></div><p className="mt-2 text-xs text-muted">AI can make mistakes. Do not share confidential information. Chat is not saved after refresh. Limit: 20 requests/day.</p></form></Panel></div>;
}

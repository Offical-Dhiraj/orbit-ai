"use client";
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { FolderKanban, Activity, CheckCircle2, Plus, Search, Pencil, Trash2, Sparkles, ArrowRight } from 'lucide-react';
import { statuses, type Project, type ProjectInput, type Status } from '@/lib/types';
import { filterProjects, summarize } from '@/lib/projects';
import { Button, Input, Notice, Panel, field, primary, secondary } from './ui';
import ProjectForm from './project-form';
const PAGE = 5;
export default function ProjectsWorkspace({ overview = false }: {
    overview?: boolean;
}) {
    const [items, setItems] = useState<Project[]>([]), [loading, setLoading] = useState(true), [error, setError] = useState(''), [query, setQuery] = useState(''), [status, setStatus] = useState<Status | 'All'>('All'), [sort, setSort] = useState<'newest' | 'name'>('newest'), [page, setPage] = useState(1), [editing, setEditing] = useState<Project | 'new' | null>(null), [busy, setBusy] = useState(false), [reload, setReload] = useState(0), [deleting, setDeleting] = useState<string | null>(null), [notice, setNotice] = useState('');
    useEffect(() => { const controller = new AbortController(); fetch('/api/projects', { signal: controller.signal }).then(async (r) => { const d = await r.json(); if (!r.ok)
        throw new Error(d.error); return d as Project[]; }).then(d => { setItems(d); setLoading(false); }).catch(e => { if (!controller.signal.aborted) {
        setError(e.message || 'Unable to load projects');
        setLoading(false);
    } }); return () => controller.abort(); }, [reload]);
    const stats = summarize(items), filtered = useMemo(() => filterProjects(items, query, status, sort), [items, query, status, sort]), pages = Math.max(1, Math.ceil(filtered.length / PAGE)), current = Math.min(page, pages), visible = overview ? items.slice(0, 5) : filtered.slice((current - 1) * PAGE, current * PAGE);
    async function save(value: ProjectInput) { setBusy(true); setError(''); setNotice(''); try {
        const id = editing && editing !== 'new' ? editing.id : null;
        const r = await fetch(id ? `/api/projects/${id}` : '/api/projects', { method: id ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(value) });
        const d = await r.json();
        if (!r.ok)
            throw new Error(d.error);
        setItems(old => id ? old.map(p => p.id === id ? d : p) : [d, ...old]);
        setEditing(null);
        setPage(1);
        setNotice(id ? 'Project updated.' : 'Project created.');
    }
    catch (e) {
        setError(e instanceof Error ? e.message : 'Save failed');
    }
    finally {
        setBusy(false);
    } }
    async function remove(id: string) { setBusy(true); setError(''); setNotice(''); try {
        const r = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
        const d = await r.json();
        if (!r.ok)
            throw new Error(d.error);
        setItems(old => old.filter(p => p.id !== id));
        setDeleting(null);
        setNotice('Project deleted.');
    }
    catch (e) {
        setError(e instanceof Error ? e.message : 'Delete failed');
    }
    finally {
        setBusy(false);
    } }
    return <div className="space-y-6"><header className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-widest text-brand">Your workspace</p><h1 className="mt-2 text-3xl font-bold tracking-tight">{overview ? 'Overview' : 'Projects'}</h1><p className="mt-1 text-sm text-muted">{overview ? 'A snapshot of your work and progress.' : 'Organize and manage your project portfolio.'}</p></div>{overview ? <Link href="/dashboard/projects" className={primary}>Manage projects <ArrowRight size={16}/></Link> : <Button disabled={loading || busy} onClick={() => { setEditing('new'); setDeleting(null); }}><Plus size={17}/> New project</Button>}</header>
    <div className="grid gap-4 sm:grid-cols-3">{[{ label: 'Total projects', value: stats.total, icon: FolderKanban }, { label: 'In progress', value: stats.active, icon: Activity }, { label: 'Completed', value: stats.completed, icon: CheckCircle2 }].map(({ label, value, icon: Icon }) => <Panel key={label}><div className="flex justify-between"><p className="text-sm font-medium text-muted">{label}</p><Icon size={20} className="text-brand"/></div><p className="mt-3 text-3xl font-bold tabular-nums">{loading ? '—' : value}</p></Panel>)}</div>
    {error && <><Notice error>{error}</Notice><Button variant="secondary" onClick={() => { setError(''); setLoading(true); setReload(n => n + 1); }}>Reload projects</Button></>}{notice && <Notice>{notice}</Notice>}
    {editing && <Panel><h2 className="mb-4 text-lg font-semibold">{editing === 'new' ? 'Create project' : 'Edit project'}</h2><ProjectForm key={editing === 'new' ? 'new' : editing.id} initial={editing === 'new' ? undefined : editing} busy={busy} onSave={save} onCancel={() => setEditing(null)}/></Panel>}
    {deleting && <Panel><p className="font-semibold">Delete this project?</p><p className="mt-1 text-sm text-muted">This action cannot be undone.</p><div className="mt-3 flex gap-2"><Button busy={busy} onClick={() => remove(deleting)}>Confirm deletion</Button><Button disabled={busy} variant="secondary" onClick={() => setDeleting(null)}>Cancel</Button></div></Panel>}
    <div className={overview ? 'grid gap-5 xl:grid-cols-[2fr_1fr]' : ''}><Panel><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-semibold">{overview ? 'Recent projects' : 'All projects'}</h2>{overview && <Link href="/dashboard/projects" className="text-sm font-semibold text-brand">View all</Link>}</div>{!overview && <div className="my-4 grid gap-3 sm:grid-cols-[2fr_1fr_1fr]"><div className="relative"><Search size={16} className="absolute left-3 top-3 text-muted"/><Input aria-label="Search projects" className="pl-9" placeholder="Search projects…" value={query} onChange={e => { setQuery(e.target.value); setPage(1); }}/></div><select aria-label="Filter by status" className={field} value={status} onChange={e => { setStatus(e.target.value as Status | 'All'); setPage(1); }}><option>All</option>{statuses.map(s => <option key={s}>{s}</option>)}</select><select aria-label="Sort projects" className={field} value={sort} onChange={e => { setSort(e.target.value as 'newest' | 'name'); setPage(1); }}><option value="newest">Newest first</option><option value="name">Name A–Z</option></select></div>}
    {loading ? <div role="status" className="py-10 text-center text-sm text-muted">Loading projects…</div> : visible.length === 0 ? <div className="py-10 text-center"><FolderKanban className="mx-auto text-slate-400"/><p className="mt-3 font-medium">{items.length ? 'No matching projects' : 'No projects yet'}</p><p className="mt-1 text-sm text-muted">{items.length ? 'Change your search or filters.' : 'Create your first project to get started.'}</p></div> : <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[480px] text-left text-sm"><thead className="border-b border-line text-xs uppercase text-muted"><tr><th scope="col" className="p-3">Project</th><th scope="col" className="p-3">Status</th>{!overview && <th scope="col" className="p-3 text-right">Actions</th>}</tr></thead><tbody>{visible.map(p => <tr key={p.id} className="border-b border-line last:border-0"><td className="max-w-xs p-3"><p className="font-semibold break-words">{p.name}</p><p className="mt-1 line-clamp-2 text-xs text-muted">{p.description || 'No description'}</p></td><td className="p-3"><span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${p.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : p.status === 'In progress' ? 'bg-amber-100 text-amber-900' : 'bg-slate-100 text-slate-700'}`}>{p.status}</span></td>{!overview && <td className="p-3"><div className="flex justify-end gap-1"><button disabled={busy} aria-label={`Edit ${p.name}`} className="rounded-lg p-2 text-brand hover:bg-indigo-50" onClick={() => { setEditing(p); setDeleting(null); }}><Pencil size={17}/></button><button disabled={busy} aria-label={`Delete ${p.name}`} className="rounded-lg p-2 text-red-700 hover:bg-red-50" onClick={() => { setDeleting(p.id); setEditing(null); }}><Trash2 size={17}/></button></div></td>}</tr>)}</tbody></table></div>}
    {!overview && !loading && <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-muted"><span>{filtered.length} projects · Page {current} of {pages}</span><div className="flex gap-2"><Button variant="secondary" disabled={current === 1} onClick={() => setPage(current - 1)}>Previous</Button><Button variant="secondary" disabled={current === pages} onClick={() => setPage(current + 1)}>Next</Button></div></div>}</Panel>{overview && <Panel className="border-indigo-200 bg-indigo-50"><Sparkles className="text-brand"/><h2 className="mt-4 text-xl font-bold">Work smarter with AI</h2><p className="mt-2 text-sm leading-relaxed text-muted">Need a project roadmap, a task breakdown or fresh ideas? Ask your Orbit assistant.</p><Link className={`${secondary} mt-5`} href="/dashboard/ai">Open AI assistant <ArrowRight size={16}/></Link></Panel>}</div></div>;
}

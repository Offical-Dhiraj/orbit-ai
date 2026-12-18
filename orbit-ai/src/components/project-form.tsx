"use client";
import { useState, type FormEvent } from 'react';
import { statuses, type ProjectInput } from '@/lib/types';
import { projectSchema } from '@/lib/validation';
import { Button, Input, Notice, field } from './ui';
export default function ProjectForm({ initial, onSave, onCancel, busy = false }: {
    initial?: ProjectInput;
    onSave: (value: ProjectInput) => void;
    onCancel: () => void;
    busy?: boolean;
}) {
    const [name, setName] = useState(initial?.name ?? ''), [description, setDescription] = useState(initial?.description ?? ''), [status, setStatus] = useState<ProjectInput['status']>(initial?.status ?? 'Planned'), [error, setError] = useState('');
    function submit(e: FormEvent) { e.preventDefault(); const parsed = projectSchema.safeParse({ name, description, status }); if (!parsed.success) {
        setError('Enter a project name of 2–80 characters and valid details.');
        return;
    } setError(''); onSave(parsed.data); }
    return <form onSubmit={submit} className="space-y-4"><label className="block text-sm font-medium">Project name<Input className="mt-1.5" value={name} onChange={e => setName(e.target.value)} required maxLength={80} placeholder="e.g. Website redesign"/></label><label className="block text-sm font-medium">Description<textarea className={`${field} mt-1.5`} value={description} onChange={e => setDescription(e.target.value)} maxLength={500} rows={3}/></label><label className="block text-sm font-medium">Status<select className={`${field} mt-1.5`} value={status} onChange={e => setStatus(e.target.value as ProjectInput['status'])}>{statuses.map(s => <option key={s}>{s}</option>)}</select></label>{error && <Notice error>{error}</Notice>}<div className="flex gap-2"><Button busy={busy} type="submit">Save project</Button><Button variant="secondary" type="button" disabled={busy} onClick={onCancel}>Cancel</Button></div></form>;
}

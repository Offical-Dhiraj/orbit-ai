import type { Project, Status } from './types';
export function summarize(items: Project[]) { return { total: items.length, active: items.filter(p => p.status === 'In progress').length, completed: items.filter(p => p.status === 'Completed').length }; }
export function filterProjects(items: Project[], query: string, status: Status | 'All', sort: 'newest' | 'name') {
    const q = query.trim().toLowerCase();
    return items.filter(p => (status === 'All' || p.status === status) && `${p.name} ${p.description}`.toLowerCase().includes(q)).sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : b.created_at.localeCompare(a.created_at));
}

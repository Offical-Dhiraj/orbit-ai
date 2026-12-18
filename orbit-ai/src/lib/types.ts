export const statuses = ['Planned', 'In progress', 'Completed'] as const;
export type Status = typeof statuses[number];
export type Project = {
    id: string;
    name: string;
    description: string;
    status: Status;
    created_at: string;
    updated_at: string;
};
export type ProjectInput = Pick<Project, 'name' | 'description' | 'status'>;
export type Message = {
    role: 'user' | 'assistant';
    text: string;
};

import { z } from 'zod';
import { statuses } from './types';
export const projectSchema = z.object({ name: z.string().trim().min(2).max(80), description: z.string().trim().max(500), status: z.enum(statuses) }).strict();
export const credentialsSchema = z.object({ email: z.email().max(254), password: z.string().min(8).max(128), mode: z.enum(['login', 'register']) }).strict();
export const chatSchema = z.object({ messages: z.array(z.object({ role: z.enum(['user', 'assistant']), text: z.string().trim().min(1).max(12000) })).min(1).max(13) }).strict().refine(v => v.messages.at(-1)?.role === 'user' && v.messages.at(-1)!.text.length <= 2000 && v.messages.every(m => m.role !== 'user' || m.text.length <= 2000), 'Invalid message history');
export const idSchema = z.uuid();

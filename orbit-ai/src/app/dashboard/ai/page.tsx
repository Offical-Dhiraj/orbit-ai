import type { Metadata } from 'next';
import AIChat from '@/components/ai-chat';
export const metadata: Metadata = { title: 'AI Assistant' };
export default function Assistant() { return <AIChat />; }

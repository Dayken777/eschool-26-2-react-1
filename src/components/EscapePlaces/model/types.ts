import type { LucideIcon } from 'lucide-react';

export interface EscapePlace {
  id: string;
  title: string;
  description: string;
  backgroundColor: string;
  icon: LucideIcon;
  hasButton: boolean;
}

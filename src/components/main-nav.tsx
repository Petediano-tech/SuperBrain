'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, HelpCircle, LayoutDashboard, Library, Settings, Sparkles } from 'lucide-react';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/lessons', icon: BookOpen, label: 'Lessons' },
  { href: '/quizzes', icon: HelpCircle, label: 'Quizzes' },
  { href: '/resources', icon: Library, label: 'Resources' },
  { href: '/personalized-path', icon: Sparkles, label: 'AI Learning Path' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith(item.href)}
            tooltip={item.label}
          >
            <Link href={item.href}>
              <item.icon />
              <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

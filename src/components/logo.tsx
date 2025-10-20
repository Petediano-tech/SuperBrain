import { GraduationCap } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-3 group-data-[collapsible=icon]:justify-center">
      <div className="bg-primary text-primary-foreground p-2 rounded-lg">
        <GraduationCap className="h-6 w-6" />
      </div>
      <h1 className="text-xl font-bold text-inherit group-data-[collapsible=icon]:hidden whitespace-nowrap">
        SkillHub
      </h1>
    </div>
  );
}

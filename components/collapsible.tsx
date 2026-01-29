import { ReactNode } from 'react';

interface CollapsibleProps {
  title: string;
  children: ReactNode;
}

export default function Collapsible({ title, children }: CollapsibleProps) {
  return (
    <details className="border rounded-lg p-4 mb-4">
      <summary className="cursor-pointer font-semibold">
        {title}
      </summary>
      <div className="mt-3">
        {children}
      </div>
    </details>
  );
}
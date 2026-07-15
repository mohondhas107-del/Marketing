import { type ReactNode } from 'react';

interface Column {
  key: string;
  label: string;
  render?: (row: Record<string, any>) => ReactNode;
  className?: string;
}

interface Props {
  columns: Column[];
  data: Record<string, any>[];
  empty?: string;
}

export default function DataTable({ columns, data, empty = 'No data available' }: Props) {
  return (
    <div className="glass rounded-3xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-neutral-200/50 dark:border-neutral-800/50">
              {columns.map((c) => (
                <th key={c.key} className={`text-left px-5 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider ${c.className || ''}`}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-12 text-sm text-neutral-400">{empty}</td>
              </tr>
            ) : (
              data.map((row, i) => (
                <tr key={i} className="border-b border-neutral-200/30 dark:border-neutral-800/30 hover:bg-primary-500/5 transition-colors">
                  {columns.map((c) => (
                    <td key={c.key} className={`px-5 py-4 text-sm text-neutral-700 dark:text-neutral-300 ${c.className || ''}`}>
                      {c.render ? c.render(row) : row[c.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

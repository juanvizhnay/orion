import React from 'react';

interface Column<T> {
  header: string;
  accessorKey: keyof T;
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  title?: string;
}

export const Table = <T extends { [key: string]: any }>({ data, columns, title }: TableProps<T>) => {
  return (
    <div className="w-full bg-space-800/30 backdrop-blur-md rounded-xl border border-white/10 overflow-hidden">
      {title && (
        <div className="px-6 py-4 border-b border-white/10 bg-space-800/50">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-400">
          <thead className="bg-space-900/50 text-xs uppercase text-gray-200 font-medium">
            <tr>
              {columns.map((col, idx) => (
                <th key={idx} className="px-6 py-4 tracking-wider">
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-6 py-8 text-center text-gray-500">
                  No hay datos disponibles
                </td>
              </tr>
            ) : (
              data.map((row, rowIndex) => (
                <tr key={rowIndex} className="hover:bg-white/5 transition-colors">
                  {columns.map((col, colIndex) => (
                    <td key={colIndex} className="px-6 py-4 whitespace-nowrap">
                      {String(row[col.accessorKey] ?? '-')}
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
};

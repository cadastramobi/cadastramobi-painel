export function exportToCSV(data: Record<string, unknown>[], filename: string, headers?: Record<string, string>): void {
  if (data.length === 0) return;

  const keys = Object.keys(headers || data[0]);
  const headerRow = keys.map(k => headers?.[k] || k).join(',');
  
  const rows = data.map(row =>
    keys.map(key => {
      const val = row[key];
      const str = val === null || val === undefined ? '' : String(val);
      // Escape commas and quotes
      return str.includes(',') || str.includes('"') ? `"${str.replace(/"/g, '""')}"` : str;
    }).join(',')
  );

  const csvContent = [headerRow, ...rows].join('\n');
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  
  URL.revokeObjectURL(url);
}

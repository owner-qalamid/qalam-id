/**
 * Generate CSV from array of objects and trigger browser download.
 * @param data - Array of row objects
 * @param filename - Output filename (without .csv extension)
 * @param headers - Optional custom header labels (defaults to object keys)
 */
export function generateCSV<T extends Record<string, unknown>>(
  data: T[],
  filename: string,
  headers?: string[],
): void {
  if (!data || data.length === 0) return;

  const keys = Object.keys(data[0]);
  const headerRow = headers || keys;

  // Build CSV rows
  const rows: string[] = [headerRow.join(',')];

  data.forEach((row) => {
    const values = keys.map((key) => {
      const value = row[key];
      if (value === null || value === undefined) return '';
      const str = String(value);
      // Escape quotes and wrap in quotes if contains comma, quote, or newline
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    });
    rows.push(values.join(','));
  });

  const csvContent = rows.join('\n');
  const bom = '\uFEFF'; // BOM for Excel UTF-8 support
  const blob = new Blob([bom + csvContent], {
    type: 'text/csv;charset=utf-8;',
  });

  // Trigger download
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${filename}.csv`);
  document.body.appendChild(link);
  link.click();

  // Cleanup
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

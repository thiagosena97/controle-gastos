import { File, Paths } from 'expo-file-system';
import { isAvailableAsync, shareAsync } from 'expo-sharing';
import { ICsvExporter, CsvRow } from '../../application/ports/out/ICsvExporter';

export class CsvExporter implements ICsvExporter {
  async export(rows: CsvRow[], filename: string): Promise<string> {
    if (rows.length === 0) throw new Error('Nenhum dado para exportar');

    const headers = Object.keys(rows[0]);
    const csvLines = [
      headers.join(','),
      ...rows.map((row) =>
        headers.map((h) => {
          const val = row[h];
          const str = String(val);
          return str.includes(',') || str.includes('"') ? `"${str.replace(/"/g, '""')}"` : str;
        }).join(','),
      ),
    ];

    const csvContent = csvLines.join('\n');
    const file = new File(Paths.cache, `${filename}_${Date.now()}.csv`);
    file.write(csvContent);

    if (await isAvailableAsync()) {
      await shareAsync(file.uri, { mimeType: 'text/csv', dialogTitle: 'Exportar CSV' });
    }

    return file.uri;
  }
}

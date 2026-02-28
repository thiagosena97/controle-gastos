export interface CsvRow {
  [key: string]: string | number | boolean;
}

export interface ICsvExporter {
  export(rows: CsvRow[], filename: string): Promise<string>;
}

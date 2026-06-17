import * as XLSX from "xlsx";

type SheetData = {
  sheetName: string;
  rows: Record<string, unknown>[];
}[];

export function exportToXlsx(filename: string, sheets: SheetData) {
  const wb = XLSX.utils.book_new();

  sheets.forEach(({ sheetName, rows }) => {
    const ws = XLSX.utils.json_to_sheet(rows);

    // Column widths
    const cols = rows[0] ? Object.keys(rows[0]).map(() => ({ wch: 20 })) : [];
    ws["!cols"] = cols;

    XLSX.utils.book_append_sheet(wb, ws, sheetName);
  });

  XLSX.writeFile(wb, `${filename}.xlsx`);
}
/**
 * Lee un archivo subido por Dirección y lo convierte a texto para el parser.
 * - CSV / TSV / TXT: se leen directo.
 * - Excel (.xlsx): se carga read-excel-file de forma diferida y cada hoja se
 *   vuelca a CSV, anteponiendo el nombre de la hoja como encabezado de sección
 *   (así "Salas"/"Alumnos"/"Docentes" guían la clasificación).
 *   El formato .xls antiguo no está soportado: hay que guardarlo como .xlsx o CSV.
 */
const csvCell = (v: unknown) => {
  const t = v == null ? "" : v instanceof Date ? v.toISOString().slice(0, 10) : String(v);
  return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
};

export async function readImportFile(file: File): Promise<string> {
  const name = file.name.toLowerCase();
  if (name.endsWith(".xls")) {
    throw new Error("El formato .xls antiguo no está soportado. Guardalo como .xlsx o CSV.");
  }
  if (name.endsWith(".xlsx")) {
    const { default: readXlsxFile } = await import("read-excel-file/universal-single-thread");
    const sheets = await readXlsxFile(file);
    const parts: string[] = [];
    for (const { sheet, data } of sheets) {
      const csv = data.map((row) => row.map(csvCell).join(",")).join("\n");
      if (!csv.replace(/[,\n]/g, "").trim()) continue;
      parts.push(sheet);   // encabezado de sección
      parts.push(csv);
    }
    return parts.join("\n");
  }
  return await file.text();
}

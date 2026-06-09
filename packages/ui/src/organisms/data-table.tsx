import * as React from "react";
import { cn } from "../utils";

/** Column definition for DataTable. */
export interface DataTableColumn<TData> {
  /** Unique key for this column, matches a key in TData. */
  accessorKey: keyof TData;
  /** Display header label. */
  header: string;
  /** Optional custom cell renderer. */
  cell?: (row: TData) => React.ReactNode;
  /** Whether this column is sortable. */
  sortable?: boolean;
  /** CSS class for the column. */
  className?: string;
}

/** Props for the DataTable component. */
export interface DataTableProps<TData> {
  /** Column definitions. */
  columns: DataTableColumn<TData>[];
  /** Data rows. */
  data: TData[];
  /** Whether the table is in a loading state. */
  isLoading?: boolean;
  /** Message to show when data is empty. */
  emptyMessage?: string;
  /** Additional CSS class. */
  className?: string;
}

/**
 * Generic data table component.
 * Renders a table with the provided columns and data.
 */
export function DataTable<TData extends Record<string, any>>({
  columns,
  data,
  isLoading = false,
  emptyMessage = "Tidak ada data.",
  className,
}: DataTableProps<TData>) {
  if (isLoading) {
    return (
      <div className={cn("w-full", className)}>
        <div className="rounded-md border">
          <div className="p-8 text-center text-muted-foreground">
            Memuat data...
          </div>
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className={cn("w-full", className)}>
        <div className="rounded-md border">
          <div className="p-8 text-center text-muted-foreground">
            {emptyMessage}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("w-full", className)}>
      <div className="rounded-md border overflow-x-auto">
        <table className="w-full caption-bottom text-sm">
          <thead className="[&_tr]:border-b">
            <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
              {columns.map((column) => (
                <th
                  key={String(column.accessorKey)}
                  className={cn(
                    "h-12 px-4 text-left align-middle font-medium text-muted-foreground",
                    column.className
                  )}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="[&_tr:last-child]:border-0">
            {data.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"
              >
                {columns.map((column) => (
                  <td
                    key={String(column.accessorKey)}
                    className={cn("p-4 align-middle", column.className)}
                  >
                    {column.cell
                      ? column.cell(row)
                      : String(row[column.accessorKey] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

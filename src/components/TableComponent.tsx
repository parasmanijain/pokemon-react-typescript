import clsx from "clsx";

export type TableDataType = "string" | "url";

export interface TableCell {
    value: string;
    type: TableDataType;
}

export interface TableColumn<TCol extends string = string> {
    label: string;
    id: TCol;
}

export type TableRow<TCol extends string = string> = {
    id: string;
} & Record<TCol, TableCell>;

export interface TableComponentProps<TCol extends string = string> {
    columns: TableColumn<TCol>[];
    rows: TableRow<TCol>[];
    onRowClick?: (row: TableRow<TCol>) => void;
    width?: string; // Tailwind width class or custom width like "w-[80vw]"
}

export function TableComponent<TCol extends string = string>({
    columns,
    rows,
    onRowClick,
    width = "w-[80vw]", // ✅ default 80vw
}: TableComponentProps<TCol>) {
    return (
        <div
            className={clsx(
                "overflow-x-auto rounded-xl border border-gray-200 shadow-sm",
                width
            )}
        >
            <table className="min-w-full border-collapse bg-white">
                <thead className="bg-gray-100">
                    <tr>
                        {columns.map((column) => (
                            <th
                                key={column.id}
                                className="px-5 py-3 text-left text-sm font-semibold text-gray-700 uppercase tracking-wide"
                            >
                                {column.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {rows.map((row) => (
                        <tr
                            key={row.id}
                            onClick={() => onRowClick?.(row)}
                            className={clsx(
                                onRowClick && "cursor-pointer hover:bg-gray-50 transition-colors"
                            )}
                        >
                            {columns.map((column) => {
                                const cell = row[column.id];
                                return (
                                    <td
                                        key={column.id}
                                        className="px-5 py-3 text-sm text-gray-700"
                                    >
                                        <span className="font-medium">{cell.value}</span>
                                    </td>
                                );
                            })}
                        </tr>
                    ))}

                    {rows.length === 0 && (
                        <tr>
                            <td
                                colSpan={columns.length}
                                className="px-5 py-10 text-center text-gray-400"
                            >
                                No data available
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

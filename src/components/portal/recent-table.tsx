import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Screening } from "@/lib/portal-data";
import { VerdictBadge } from "./verdict-badge";

interface RecentTableProps {
  rows: Screening[];
  hasUser?: boolean;
}

export function RecentTable({ rows, hasUser = false }: RecentTableProps): React.JSX.Element {
  if (rows.length === 0) return <p className="py-10 text-center text-sm text-muted-foreground">No screenings match.</p>;
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Date</TableHead><TableHead>Code</TableHead><TableHead className="hidden md:table-cell">Goods</TableHead>
          <TableHead>Route</TableHead>{hasUser && <TableHead className="hidden lg:table-cell">User</TableHead>}<TableHead className="text-right">Verdict</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r.id}>
            <TableCell className="whitespace-nowrap text-muted-foreground">{r.date}</TableCell>
            <TableCell className="font-mono font-semibold">{r.code}</TableCell>
            <TableCell className="hidden max-w-56 truncate md:table-cell">{r.description}</TableCell>
            <TableCell className="whitespace-nowrap font-mono text-sm">{r.route.join(" → ")}</TableCell>
            {hasUser && <TableCell className="hidden text-muted-foreground lg:table-cell">{r.user}</TableCell>}
            <TableCell className="text-right"><VerdictBadge status={r.status} /></TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

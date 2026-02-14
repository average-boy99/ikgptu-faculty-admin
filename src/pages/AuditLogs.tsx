import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { auditLogs } from "@/data/mockData";

const actionColors: Record<string, string> = {
  Add: "bg-green-100 text-green-800 border-green-200",
  Edit: "bg-blue-100 text-blue-800 border-blue-200",
  Delete: "bg-red-100 text-red-800 border-red-200",
};

const AuditLogs = () => (
  <div>
    <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Audit Logs</h2>
    <div className="border rounded-sm overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-primary hover:bg-primary">
            <TableHead className="text-primary-foreground font-semibold">Timestamp</TableHead>
            <TableHead className="text-primary-foreground font-semibold">User</TableHead>
            <TableHead className="text-primary-foreground font-semibold">Action</TableHead>
            <TableHead className="text-primary-foreground font-semibold">Details</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {auditLogs.map((log, i) => (
            <TableRow key={log.id} className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}>
              <TableCell className="text-muted-foreground text-sm font-mono">{log.timestamp}</TableCell>
              <TableCell>{log.user}</TableCell>
              <TableCell>
                <Badge variant="outline" className={`rounded-sm ${actionColors[log.action]}`}>
                  {log.action}
                </Badge>
              </TableCell>
              <TableCell>{log.details}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  </div>
);

export default AuditLogs;

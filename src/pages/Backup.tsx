import { Database, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { backupRecords } from "@/data/mockData";
import { toast } from "@/hooks/use-toast";

const Backup = () => (
  <div>
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-serif font-bold text-foreground">Backup</h2>
      <Button size="sm" className="gap-1 rounded-sm" onClick={() => toast({ title: "Backup Started", description: "Manual backup is in progress..." })}>
        <Database className="h-4 w-4" /> Create Backup
      </Button>
    </div>

    <Card className="rounded-sm shadow-sm">
      <CardHeader className="border-b">
        <CardTitle className="text-lg font-serif">Recent Backups</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-primary hover:bg-primary">
              <TableHead className="text-primary-foreground font-semibold">Timestamp</TableHead>
              <TableHead className="text-primary-foreground font-semibold">Size</TableHead>
              <TableHead className="text-primary-foreground font-semibold">Type</TableHead>
              <TableHead className="text-primary-foreground font-semibold">Status</TableHead>
              <TableHead className="text-primary-foreground font-semibold">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {backupRecords.map((b, i) => (
              <TableRow key={b.id} className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}>
                <TableCell className="text-muted-foreground text-sm font-mono">{b.timestamp}</TableCell>
                <TableCell>{b.size}</TableCell>
                <TableCell><Badge variant="outline" className="rounded-sm">{b.type}</Badge></TableCell>
                <TableCell>
                  <Badge variant={b.status === "Completed" ? "default" : "destructive"} className="rounded-sm">{b.status}</Badge>
                </TableCell>
                <TableCell>
                  {b.status === "Completed" && (
                    <Button variant="ghost" size="sm"><Download className="h-4 w-4" /></Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </div>
);

export default Backup;

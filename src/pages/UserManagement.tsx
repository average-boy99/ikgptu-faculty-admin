import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UserPlus } from "lucide-react";
import { systemUsers } from "@/data/mockData";

const UserManagement = () => (
  <div>
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-serif font-bold text-foreground">User Management</h2>
      <Button size="sm" className="gap-1 rounded-sm">
        <UserPlus className="h-4 w-4" /> Add User
      </Button>
    </div>
    <div className="border rounded-sm overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-primary hover:bg-primary">
            <TableHead className="text-primary-foreground font-semibold">Name</TableHead>
            <TableHead className="text-primary-foreground font-semibold">Email</TableHead>
            <TableHead className="text-primary-foreground font-semibold">Role</TableHead>
            <TableHead className="text-primary-foreground font-semibold">Last Login</TableHead>
            <TableHead className="text-primary-foreground font-semibold">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {systemUsers.map((u, i) => (
            <TableRow key={u.id} className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}>
              <TableCell className="font-medium">{u.name}</TableCell>
              <TableCell>{u.email}</TableCell>
              <TableCell>
                <Badge variant="outline" className="rounded-sm">{u.role}</Badge>
              </TableCell>
              <TableCell className="text-muted-foreground text-sm">{u.lastLogin}</TableCell>
              <TableCell>
                <Badge variant={u.status === "Active" ? "default" : "secondary"} className="rounded-sm">{u.status}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  </div>
);

export default UserManagement;

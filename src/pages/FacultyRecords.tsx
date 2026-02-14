import { useState } from "react";
import { Search, Download } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { facultyData, branches, years, months } from "@/data/mockData";

const FacultyRecords = () => {
  const [search, setSearch] = useState("");
  const [branchFilter, setBranchFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");
  const [monthFilter, setMonthFilter] = useState("all");

  const filtered = facultyData.filter((f) => {
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.department.toLowerCase().includes(search.toLowerCase());
    const matchBranch = branchFilter === "all" || f.branch === branchFilter;
    const matchYear = yearFilter === "all" || f.year === Number(yearFilter);
    const matchMonth = monthFilter === "all" || f.month === monthFilter;
    return matchSearch && matchBranch && matchYear && matchMonth;
  });

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-2xl font-serif font-bold text-foreground">Faculty Records</h2>
          <p className="text-sm text-muted-foreground mt-1">View and manage all guest faculty entries</p>
        </div>
        <Button variant="outline" size="sm" className="gap-1.5 rounded-none">
          <Download className="h-4 w-4" /> Export
        </Button>
      </div>

      <Separator className="mb-6 mt-4" />

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by name or department..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 rounded-none" />
        </div>
        <Select value={branchFilter} onValueChange={setBranchFilter}>
          <SelectTrigger className="w-[140px] rounded-none"><SelectValue placeholder="Branch" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Branches</SelectItem>
            {branches.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={yearFilter} onValueChange={setYearFilter}>
          <SelectTrigger className="w-[120px] rounded-none"><SelectValue placeholder="Year" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Years</SelectItem>
            {years.map((y) => <SelectItem key={y} value={y.toString()}>{y}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={monthFilter} onValueChange={setMonthFilter}>
          <SelectTrigger className="w-[140px] rounded-none"><SelectValue placeholder="Month" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Months</SelectItem>
            {months.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="border rounded-none overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-primary hover:bg-primary">
              <TableHead className="text-primary-foreground font-semibold text-xs">ID</TableHead>
              <TableHead className="text-primary-foreground font-semibold text-xs">Name</TableHead>
              <TableHead className="text-primary-foreground font-semibold text-xs">Department</TableHead>
              <TableHead className="text-primary-foreground font-semibold text-xs">Branch</TableHead>
              <TableHead className="text-primary-foreground font-semibold text-xs">Qualification</TableHead>
              <TableHead className="text-primary-foreground font-semibold text-xs">Joining Date</TableHead>
              <TableHead className="text-primary-foreground font-semibold text-xs">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((f, i) => (
              <TableRow key={f.id} className={i % 2 === 0 ? "bg-card" : "bg-muted/20"}>
                <TableCell className="text-sm">{f.id}</TableCell>
                <TableCell className="font-medium text-sm">{f.name}</TableCell>
                <TableCell className="text-sm">{f.department}</TableCell>
                <TableCell className="text-sm">{f.branch}</TableCell>
                <TableCell className="text-sm">{f.qualification}</TableCell>
                <TableCell className="text-sm">{f.joiningDate}</TableCell>
                <TableCell>
                  <Badge variant={f.status === "Active" ? "default" : "secondary"} className="rounded-none text-[11px]">
                    {f.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow><TableCell colSpan={7} className="text-center py-10 text-muted-foreground">No records found.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default FacultyRecords;

import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { facultyData, branches, years } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const BLUE = "hsl(210, 100%, 20%)";

const branchSummary = branches.map((b) => ({
  branch: b,
  total: facultyData.filter((f) => f.branch === b).length,
  active: facultyData.filter((f) => f.branch === b && f.status === "Active").length,
}));

const Reports = () => (
  <div>
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-serif font-bold text-foreground">Reports</h2>
      <Button variant="outline" size="sm" className="gap-1 rounded-sm">
        <Download className="h-4 w-4" /> Export Report
      </Button>
    </div>

    <div className="flex gap-3 mb-6">
      <Select defaultValue="all">
        <SelectTrigger className="w-[140px] rounded-sm"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Years</SelectItem>
          {years.map((y) => <SelectItem key={y} value={y.toString()}>{y}</SelectItem>)}
        </SelectContent>
      </Select>
      <Select defaultValue="all">
        <SelectTrigger className="w-[140px] rounded-sm"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Branches</SelectItem>
          {branches.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
        </SelectContent>
      </Select>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
      <Card className="rounded-sm border-t-4 border-t-primary shadow-sm">
        <CardContent className="p-5 text-center">
          <p className="text-sm text-muted-foreground">Total Records</p>
          <p className="text-3xl font-bold text-foreground">{facultyData.length}</p>
        </CardContent>
      </Card>
      <Card className="rounded-sm border-t-4 border-t-primary shadow-sm">
        <CardContent className="p-5 text-center">
          <p className="text-sm text-muted-foreground">Active Faculty</p>
          <p className="text-3xl font-bold text-foreground">{facultyData.filter(f => f.status === "Active").length}</p>
        </CardContent>
      </Card>
      <Card className="rounded-sm border-t-4 border-t-primary shadow-sm">
        <CardContent className="p-5 text-center">
          <p className="text-sm text-muted-foreground">Inactive Faculty</p>
          <p className="text-3xl font-bold text-foreground">{facultyData.filter(f => f.status === "Inactive").length}</p>
        </CardContent>
      </Card>
    </div>

    <Card className="rounded-sm shadow-sm">
      <CardContent className="p-5">
        <h3 className="font-serif font-bold text-foreground mb-4">Branch-wise Summary</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={branchSummary}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="branch" fontSize={12} />
            <YAxis allowDecimals={false} fontSize={12} />
            <Tooltip />
            <Bar dataKey="total" fill={BLUE} name="Total" radius={[2, 2, 0, 0]} />
            <Bar dataKey="active" fill="hsl(44, 97%, 54%)" name="Active" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  </div>
);

export default Reports;

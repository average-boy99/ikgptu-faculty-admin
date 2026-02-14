import { Users, Calendar, GitBranch, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { facultyData, branches } from "@/data/mockData";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line,
} from "recharts";

const stats = [
  { label: "Total Faculty", value: facultyData.length, icon: Users },
  { label: "Years Covered", value: 3, icon: Calendar },
  { label: "Total Branches", value: branches.length, icon: GitBranch },
  { label: "Latest Year", value: 2024, icon: Clock },
];

const branchData = branches.map((b) => ({
  branch: b,
  count: facultyData.filter((f) => f.branch === b).length,
}));

const yearData = [2022, 2023, 2024].map((y) => ({
  year: y.toString(),
  count: facultyData.filter((f) => f.year === y).length,
}));

const monthData = ["Jan", "Feb", "Mar", "Jun", "Jul", "Aug", "Sep", "Nov"].map((m) => {
  const full = { Jan: "January", Feb: "February", Mar: "March", Jun: "June", Jul: "July", Aug: "August", Sep: "September", Nov: "November" }[m]!;
  return { month: m, count: facultyData.filter((f) => f.month === full).length };
});

const BLUE = "hsl(210, 100%, 20%)";
const GOLD = "hsl(44, 97%, 54%)";

const Dashboard = () => (
  <div className="max-w-6xl">
    <div className="mb-8">
      <h2 className="text-2xl font-serif font-bold text-foreground">Dashboard</h2>
      <p className="text-sm text-muted-foreground mt-1">Overview of guest faculty records and statistics</p>
    </div>

    <Separator className="mb-8" />

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      {stats.map((s) => (
        <Card key={s.label} className="border-t-[3px] border-t-primary rounded-none shadow-sm border-x-0 border-b-0">
          <CardContent className="p-6 flex items-center gap-5">
            <div className="p-3 bg-muted/60 rounded">
              <s.icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">{s.label}</p>
              <p className="text-2xl font-bold text-foreground mt-1">{s.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
      <Card className="rounded-none shadow-sm">
        <CardContent className="p-6">
          <h3 className="font-serif font-bold text-foreground text-sm mb-6">Branch Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={branchData} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" />
              <XAxis dataKey="branch" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis allowDecimals={false} fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip />
              <Bar dataKey="count" fill={BLUE} radius={[1, 1, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="rounded-none shadow-sm">
        <CardContent className="p-6">
          <h3 className="font-serif font-bold text-foreground text-sm mb-6">Year-wise Faculty Count</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={yearData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" />
              <XAxis dataKey="year" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis allowDecimals={false} fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke={GOLD} strokeWidth={2} dot={{ fill: BLUE, r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>

    <Card className="rounded-none shadow-sm">
      <CardContent className="p-6">
        <h3 className="font-serif font-bold text-foreground text-sm mb-6">Month-wise Distribution</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={monthData} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" />
            <XAxis dataKey="month" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis allowDecimals={false} fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip />
            <Bar dataKey="count" fill={GOLD} radius={[1, 1, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  </div>
);

export default Dashboard;

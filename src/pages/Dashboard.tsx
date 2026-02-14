import { Users, Calendar, GitBranch, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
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
  <div>
    <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Dashboard</h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
      {stats.map((s) => (
        <Card key={s.label} className="border-t-4 border-t-primary rounded-sm shadow-sm">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-muted rounded-sm">
              <s.icon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="text-3xl font-bold text-foreground">{s.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <Card className="rounded-sm shadow-sm">
        <CardContent className="p-5">
          <h3 className="font-serif font-bold text-foreground mb-4">Branch Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={branchData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="branch" fontSize={12} />
              <YAxis allowDecimals={false} fontSize={12} />
              <Tooltip />
              <Bar dataKey="count" fill={BLUE} radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="rounded-sm shadow-sm">
        <CardContent className="p-5">
          <h3 className="font-serif font-bold text-foreground mb-4">Year-wise Faculty Count</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={yearData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" fontSize={12} />
              <YAxis allowDecimals={false} fontSize={12} />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke={GOLD} strokeWidth={3} dot={{ fill: BLUE, r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>

    <Card className="rounded-sm shadow-sm">
      <CardContent className="p-5">
        <h3 className="font-serif font-bold text-foreground mb-4">Month-wise Distribution</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={monthData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" fontSize={12} />
            <YAxis allowDecimals={false} fontSize={12} />
            <Tooltip />
            <Bar dataKey="count" fill={GOLD} radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  </div>
);

export default Dashboard;

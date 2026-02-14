import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { branches } from "@/data/mockData";
import { toast } from "@/hooks/use-toast";

const AddFaculty = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Faculty Added", description: "New faculty record has been added successfully." });
  };

  return (
    <div className="max-w-4xl">
      <div className="mb-2">
        <h2 className="text-2xl font-serif font-bold text-foreground">Add Faculty</h2>
        <p className="text-sm text-muted-foreground mt-1">Enter details of the new guest faculty member</p>
      </div>

      <Separator className="mb-8 mt-4" />

      <Card className="rounded-none shadow-sm">
        <CardHeader className="border-b bg-muted/30 py-4">
          <CardTitle className="text-sm font-serif font-bold">Faculty Details</CardTitle>
        </CardHeader>
        <CardContent className="p-8">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-wide text-muted-foreground">Full Name</Label>
              <Input placeholder="Dr. / Er. Name" className="rounded-none" required />
            </div>
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-wide text-muted-foreground">Department</Label>
              <Input placeholder="Department name" className="rounded-none" required />
            </div>
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-wide text-muted-foreground">Branch</Label>
              <Select required>
                <SelectTrigger className="rounded-none"><SelectValue placeholder="Select branch" /></SelectTrigger>
                <SelectContent>
                  {branches.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-wide text-muted-foreground">Qualification</Label>
              <Input placeholder="Ph.D. / M.Tech / etc." className="rounded-none" required />
            </div>
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-wide text-muted-foreground">Joining Date</Label>
              <Input type="date" className="rounded-none" required />
            </div>
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-wide text-muted-foreground">Contact Number</Label>
              <Input placeholder="10-digit mobile" className="rounded-none" required />
            </div>
            <div className="md:col-span-2 flex gap-3 pt-6 border-t mt-2">
              <Button type="submit" className="rounded-none px-8">Submit</Button>
              <Button type="button" variant="outline" className="rounded-none px-8">Cancel</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddFaculty;

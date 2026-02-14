import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { branches } from "@/data/mockData";
import { toast } from "@/hooks/use-toast";

const AddFaculty = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Faculty Added", description: "New faculty record has been added successfully." });
  };

  return (
    <div>
      <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Add Faculty</h2>
      <Card className="rounded-sm shadow-sm max-w-4xl">
        <CardHeader className="border-b">
          <CardTitle className="text-lg font-serif">Faculty Details</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input placeholder="Dr. / Er. Name" className="rounded-sm" required />
            </div>
            <div className="space-y-2">
              <Label>Department</Label>
              <Input placeholder="Department name" className="rounded-sm" required />
            </div>
            <div className="space-y-2">
              <Label>Branch</Label>
              <Select required>
                <SelectTrigger className="rounded-sm"><SelectValue placeholder="Select branch" /></SelectTrigger>
                <SelectContent>
                  {branches.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Qualification</Label>
              <Input placeholder="Ph.D. / M.Tech / etc." className="rounded-sm" required />
            </div>
            <div className="space-y-2">
              <Label>Joining Date</Label>
              <Input type="date" className="rounded-sm" required />
            </div>
            <div className="space-y-2">
              <Label>Contact Number</Label>
              <Input placeholder="10-digit mobile" className="rounded-sm" required />
            </div>
            <div className="md:col-span-2 flex gap-3 pt-4">
              <Button type="submit" className="rounded-sm">Submit</Button>
              <Button type="button" variant="outline" className="rounded-sm">Cancel</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddFaculty;

import { Upload, FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";

const BulkUpload = () => {
  const handleUpload = () => {
    toast({ title: "Upload Started", description: "Processing your file..." });
  };

  return (
    <div>
      <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Bulk Upload</h2>
      <div className="grid gap-6 max-w-3xl">
        <Card className="rounded-sm shadow-sm">
          <CardHeader className="border-b">
            <CardTitle className="text-lg font-serif">Upload Faculty Data</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="border-2 border-dashed border-border rounded-sm p-10 text-center">
              <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-foreground font-medium mb-1">Drag and drop your CSV/Excel file here</p>
              <p className="text-sm text-muted-foreground mb-4">Supported formats: .csv, .xlsx</p>
              <Button variant="outline" className="rounded-sm" onClick={handleUpload}>
                <FileText className="h-4 w-4 mr-2" /> Browse Files
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-sm shadow-sm">
          <CardHeader className="border-b">
            <CardTitle className="text-lg font-serif">Instructions</CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-3 text-sm text-muted-foreground">
            <p>1. Download the template file using the button below.</p>
            <p>2. Fill in the faculty data following the template columns.</p>
            <p>3. Upload the completed file using the area above.</p>
            <p>4. Review the preview before confirming the import.</p>
            <Button variant="outline" size="sm" className="rounded-sm mt-2 gap-1">
              <Download className="h-4 w-4" /> Download Template
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BulkUpload;

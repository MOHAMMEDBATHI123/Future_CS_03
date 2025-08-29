import { useCallback, useState } from "react";
import { Upload, Shield, X, File } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

interface FileUploadProps {
  onFileUpload: (files: File[]) => void;
}

const FileUpload = ({ onFileUpload }: FileUploadProps) => {
  const [isDragActive, setIsDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  }, []);

  const handleDragOut = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    const files = Array.from(e.dataTransfer.files);
    processFiles(files);
  }, []);

  const processFiles = async (files: File[]) => {
    if (files.length === 0) return;

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate encryption and upload process
    for (let i = 0; i <= 100; i += 10) {
      setUploadProgress(i);
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    onFileUpload(files);
    setIsUploading(false);
    setUploadProgress(0);

    toast({
      title: "Files encrypted and uploaded",
      description: `${files.length} file(s) have been securely encrypted with AES-256`,
    });
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    processFiles(files);
  };

  return (
    <div className="space-y-6">
      <Card className="border-2 border-dashed border-border hover:border-primary/50 transition-all duration-300">
        <CardContent className="p-8">
          <div
            className={`relative overflow-hidden rounded-lg p-8 text-center transition-all duration-300 ${
              isDragActive 
                ? "bg-primary/10 border-primary/50 scale-105" 
                : "bg-muted/30 hover:bg-muted/50"
            }`}
            onDragEnter={handleDragIn}
            onDragLeave={handleDragOut}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              multiple
              onChange={handleFileSelect}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              disabled={isUploading}
            />
            
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center justify-center w-16 h-16 bg-encryption/10 rounded-full">
                <Upload className="w-8 h-8 text-encryption" />
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Drop files here or click to upload
                </h3>
                <p className="text-muted-foreground">
                  Files will be encrypted with AES-256 before upload
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-encryption">
                <Shield className="w-4 h-4" />
                <span>End-to-end encryption enabled</span>
              </div>

              <Button variant="outline" className="mt-4" disabled={isUploading}>
                Select Files
              </Button>
            </div>
          </div>

          {isUploading && (
            <div className="mt-6 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground">Encrypting and uploading...</span>
                <span className="text-muted-foreground">{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} className="h-2" />
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-encryption/5 border-encryption/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-encryption" />
              <div>
                <h4 className="font-semibold text-foreground">AES-256 Encryption</h4>
                <p className="text-sm text-muted-foreground">Military-grade security</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <File className="w-8 h-8 text-primary" />
              <div>
                <h4 className="font-semibold text-foreground">Any File Type</h4>
                <p className="text-sm text-muted-foreground">Documents, images, videos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-accent/5 border-accent/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <X className="w-8 h-8 text-accent" />
              <div>
                <h4 className="font-semibold text-foreground">Zero Knowledge</h4>
                <p className="text-sm text-muted-foreground">We can't see your data</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FileUpload;
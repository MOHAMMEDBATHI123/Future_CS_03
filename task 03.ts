import { useState } from "react";
import { FileText, Image, Video, Download, Trash2, Shield, Eye, MoreHorizontal } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { formatDistanceToNow } from "date-fns";

interface FileItem {
  id: string;
  name: string;
  size: number;
  type: string;
  encrypted: boolean;
  uploadDate: Date;
}

interface FileListProps {
  files: FileItem[];
}

const FileList = ({ files }: FileListProps) => {
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return <Image className="w-5 h-5" />;
    if (type.startsWith('video/')) return <Video className="w-5 h-5" />;
    return <FileText className="w-5 h-5" />;
  };

  const getFileTypeColor = (type: string) => {
    if (type.startsWith('image/')) return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    if (type.startsWith('video/')) return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
    if (type.includes('pdf')) return 'bg-red-500/10 text-red-500 border-red-500/20';
    return 'bg-muted text-muted-foreground border-border';
  };

  if (files.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No files uploaded yet</h3>
          <p className="text-muted-foreground">Upload your first file to get started with secure storage</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-foreground">Your Files</h3>
          <p className="text-muted-foreground">{files.length} file(s) securely stored</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-encryption/10 text-encryption border-encryption/20">
            <Shield className="w-3 h-3 mr-1" />
            All Encrypted
          </Badge>
        </div>
      </div>

      <div className="grid gap-4">
        {files.map((file) => (
          <Card key={file.id} className="transition-all duration-200 hover:shadow-lg border-l-4 border-l-encryption/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-lg">
                    {getFileIcon(file.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-foreground truncate">{file.name}</h4>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                      <span>{formatFileSize(file.size)}</span>
                      <span>•</span>
                      <span>{formatDistanceToNow(file.uploadDate, { addSuffix: true })}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge className={`text-xs ${getFileTypeColor(file.type)}`}>
                      {file.type.split('/')[1]?.toUpperCase() || 'FILE'}
                    </Badge>
                    {file.encrypted && (
                      <Badge className="bg-encryption/10 text-encryption border-encryption/20">
                        <Shield className="w-3 h-3 mr-1" />
                        Encrypted
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 ml-4">
                  <Button variant="ghost" size="sm">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default FileList;
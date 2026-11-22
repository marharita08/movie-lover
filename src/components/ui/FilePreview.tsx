import { FileCheckIcon, Trash2Icon } from "lucide-react";

import { formatFileSize } from "@/utils";

import { Button } from "./Button";

interface FilePreviewProps {
  file: File;
  onDelete?: () => void;
}

export const FilePreview: React.FC<FilePreviewProps> = ({ file, onDelete }) => {
  return (
    <div className="bg-card flex items-center justify-between rounded-md border border-neutral-300 p-4">
      <div className="flex flex-1 gap-2">
        <div>
          <div className="rounded-full border border-neutral-300 p-2">
            <FileCheckIcon className="h-5 w-5" />
          </div>
        </div>
        <div className="flex-1">
          <p className="font-medium" data-testid="file-preview-name">
            {file.name}
          </p>
          <div className="text-muted-foreground text-sm">
            {formatFileSize(file.size)}
          </div>
        </div>
      </div>
      {onDelete && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onDelete}
          className="hover:text-error"
          data-testid="file-preview-delete"
        >
          <Trash2Icon className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
};

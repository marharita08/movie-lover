import { FileInput, FilePreview } from "../../ui";

interface FileUploaderProps {
  validTypes: string[];
  file: File | null;
  onChange: (file: File | null) => void;
}

export const FileUploader: React.FC<FileUploaderProps> = ({
  validTypes,
  file,
  onChange,
}) => {
  return file ? (
    <FilePreview file={file} onDelete={() => onChange(null)} />
  ) : (
    <FileInput validTypes={validTypes} onChange={onChange} />
  );
};

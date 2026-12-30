import { ArrowLeftIcon, ListIcon, SaveIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { ZodType } from "zod";

import {
  Button,
  CreateListLoading,
  FileUploader,
  Input,
  InputError,
  Label,
  Sphere,
} from "@/components";
import { TranslationKey } from "@/const";
import { useAppForm, useTranslation } from "@/hooks";

import {
  type EditListValidationSchemaType,
  LIST_FILE_EXTENSION,
} from "../validation";

interface ListFormProps {
  idPrefix: string;
  title: string;
  submitLabel: string;
  schema: ZodType<EditListValidationSchemaType>;
  defaultName?: string;
  fileHint?: string;
  requireChanges?: boolean;
  isSaving?: boolean;
  isProcessing: boolean;
  onSubmit: (data: EditListValidationSchemaType) => void;
}

export const ListForm: React.FC<ListFormProps> = ({
  idPrefix,
  title,
  submitLabel,
  schema,
  defaultName = "",
  fileHint,
  requireChanges = false,
  isSaving = false,
  isProcessing,
  onSubmit,
}) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const form = useAppForm<EditListValidationSchemaType>({
    schema,
    defaultValues: {
      name: defaultName,
    },
  });

  const file = form.watch("file");
  const hasChanges = !!file || form.watch("name") !== defaultName;
  const isSubmitDisabled = isSaving || (requireChanges && !hasChanges);

  const handleBack = () => {
    navigate(-1);
  };

  const handleFileChange = (file: File | null) => {
    if (file) {
      form.setValue("file", file, { shouldValidate: true });
    } else {
      form.resetField("file");
    }
  };

  if (isProcessing) {
    return <CreateListLoading />;
  }

  return (
    <div className="relative h-[calc(100vh-var(--header-height))]">
      <Sphere className="absolute bottom-40 left-50 h-10 w-10" />
      <Sphere className="absolute top-20 left-30 h-15 w-15" />
      <Sphere className="absolute top-28 right-30 h-13 w-13" />
      <Sphere className="absolute right-40 bottom-20 h-20 w-20" />
      <div className="bg-card h-full w-full p-6 shadow-md md:absolute md:top-2/5 md:left-1/2 md:h-fit md:w-125 md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-xl">
        <h1
          className="text-center text-xl font-bold"
          data-testid={`${idPrefix}-title`}
        >
          {title}
        </h1>
        <form
          className="mt-8 flex flex-col gap-4"
          aria-label={`${idPrefix}-form`}
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <div>
            <Input
              {...form.register("name")}
              label={t(TranslationKey.CREATE_LIST_NAME)}
              error={!!form.formState.errors.name?.message}
              placeholder={t(TranslationKey.CREATE_LIST_NAME_PLACEHOLDER)}
              startIcon={<ListIcon className="h-4 w-4" />}
            />
            <InputError error={form.formState.errors.name?.message} />
          </div>

          <div>
            <Label className="mb-2 block text-sm font-medium">
              {t(TranslationKey.CREATE_LIST_UPLOAD_LABEL)}
            </Label>
            <FileUploader
              validTypes={[LIST_FILE_EXTENSION]}
              file={file ?? null}
              onChange={handleFileChange}
            />
            <InputError error={form.formState.errors.file?.message} />
            {fileHint && (
              <p className="text-muted-foreground mt-2 text-sm">{fileHint}</p>
            )}
          </div>

          <div className="mt-4 flex justify-end gap-2">
            <div className="flex gap-4">
              <Button
                data-testid={`${idPrefix}-back`}
                className="min-w-30"
                type="button"
                variant="outline"
                onClick={handleBack}
              >
                <ArrowLeftIcon className="h-4 w-4" />
                {t(TranslationKey.AUTH_BACK)}
              </Button>
              <Button
                data-testid={`${idPrefix}-submit`}
                className="min-w-30"
                type="submit"
                disabled={isSubmitDisabled}
              >
                <SaveIcon className="h-4 w-4" />
                {submitLabel}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { ErrorState, LoadingOverlay } from "@/components";
import { RouterKey, TranslationKey } from "@/const";
import {
  useList,
  useListPolling,
  useTranslation,
  useUpdateList,
} from "@/hooks";

import { ListForm } from "../create-list/components";
import {
  EditListValidationSchema,
  type EditListValidationSchemaType,
} from "../create-list/validation";

export const EditList = () => {
  const { id = "" } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [processingListId, setProcessingListId] = useState<string | null>(null);

  const { data: list, isLoading, error, refetch } = useList(id);
  useListPolling(processingListId, setProcessingListId);
  const {
    mutate: updateList,
    isPending,
    variables: submitted,
  } = useUpdateList();

  const handleSubmit = ({ name, file }: EditListValidationSchemaType) => {
    updateList(
      { id, name, file },
      {
        onSuccess: () => {
          if (file) {
            setProcessingListId(id);
          } else {
            navigate(RouterKey.LISTS);
          }
        },
      },
    );
  };

  if (isLoading) {
    return <LoadingOverlay />;
  }

  if (!list) {
    return (
      <ErrorState
        title={t(TranslationKey.EDIT_LIST_LOAD_FAILED)}
        error={error}
        onRetry={() => refetch()}
        type="server"
      />
    );
  }

  return (
    <ListForm
      idPrefix="edit-list"
      title={t(TranslationKey.EDIT_LIST_TITLE)}
      submitLabel={t(TranslationKey.EDIT_LIST_SUBMIT)}
      schema={EditListValidationSchema}
      defaultName={list.name}
      fileHint={t(TranslationKey.EDIT_LIST_FILE_HINT)}
      requireChanges
      isSaving={isPending}
      isProcessing={(isPending && !!submitted?.file) || !!processingListId}
      onSubmit={handleSubmit}
    />
  );
};

import { useState } from "react";

import { TranslationKey } from "@/const";
import { useCreateList, useListPolling, useTranslation } from "@/hooks";

import { ListForm } from "./components";
import {
  CreateListValidationSchema,
  type EditListValidationSchemaType,
} from "./validation";

export const CreateList = () => {
  const { t } = useTranslation();
  const [processingListId, setProcessingListId] = useState<string | null>(null);

  const { isProcessing } = useListPolling(
    processingListId,
    setProcessingListId,
  );

  const createListMutation = useCreateList();

  const handleSubmit = ({ name, file }: EditListValidationSchemaType) => {
    if (!file) {
      return;
    }

    createListMutation.mutate(
      { name, file },
      {
        onSuccess: (list) => {
          setProcessingListId(list.id);
        },
      },
    );
  };

  return (
    <ListForm
      idPrefix="create-list"
      title={t(TranslationKey.CREATE_LIST_TITLE)}
      submitLabel={t(TranslationKey.CREATE_LIST_SUBMIT)}
      schema={CreateListValidationSchema}
      isProcessing={
        createListMutation.isPending || isProcessing || !!processingListId
      }
      onSubmit={handleSubmit}
    />
  );
};

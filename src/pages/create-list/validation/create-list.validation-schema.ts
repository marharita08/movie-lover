import { z } from "zod";

import { TranslationKey } from "@/const";

export const LIST_FILE_EXTENSION = "csv";
export const MAX_LIST_FILE_SIZE_BYTES = 5 * 1024 * 1024;

export const CreateListValidationSchema = z.object({
  name: z
    .string()
    .min(1, { message: TranslationKey.VALIDATION_NAME_REQUIRED })
    .max(255, {
      message: TranslationKey.VALIDATION_NAME_MAX,
    }),
  file: z
    .instanceof(File, { message: TranslationKey.VALIDATION_FILE_REQUIRED })
    .refine(
      (file) => file.name.toLowerCase().endsWith(`.${LIST_FILE_EXTENSION}`),
      { message: TranslationKey.VALIDATION_FILE_INVALID_TYPE },
    )
    .refine((file) => file.size <= MAX_LIST_FILE_SIZE_BYTES, {
      message: TranslationKey.VALIDATION_FILE_TOO_LARGE,
    }),
});

export const EditListValidationSchema = CreateListValidationSchema.partial({
  file: true,
});

export type EditListValidationSchemaType = z.infer<
  typeof EditListValidationSchema
>;

export type CreateListValidationSchemaType = z.infer<
  typeof CreateListValidationSchema
>;

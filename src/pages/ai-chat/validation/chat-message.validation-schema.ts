import z from "zod";

import { TranslationKey } from "@/const";

export const MAX_CHAT_MESSAGE_LENGTH = 1000;

export const chatMessageValidationSchema = z.object({
  message: z
    .string()
    .min(1, { message: TranslationKey.VALIDATION_MESSAGE_REQUIRED })
    .max(MAX_CHAT_MESSAGE_LENGTH, {
      message: TranslationKey.VALIDATION_MESSAGE_MAX,
    }),
});

export type ChatMessageValidationSchema = z.infer<
  typeof chatMessageValidationSchema
>;

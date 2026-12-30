import { QueryKey } from "@/const";
import { listService } from "@/services";

import { useAppQuery } from "../../use-app-query/useAppQuery";

export const useList = (listId: string) => {
  return useAppQuery({
    queryKey: [QueryKey.LISTS, listId],
    queryFn: () => listService.getById(listId),
    enabled: !!listId,
  });
};

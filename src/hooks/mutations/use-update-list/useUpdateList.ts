import { useQueryClient } from "@tanstack/react-query";

import { MutationKey, QueryKey } from "@/const";
import { listService } from "@/services";
import type { HttpException, ListResponse, UpdateListRequest } from "@/types";

import { useAppMutation } from "../../use-app-mutation/useAppMutation";

export const useUpdateList = () => {
  const queryClient = useQueryClient();

  return useAppMutation<ListResponse, HttpException, UpdateListRequest>(
    [MutationKey.UPDATE_LIST],
    {
      mutationFn: (request) => listService.update(request),
      onSuccess: (list, { file }) => {
        queryClient.setQueryData([QueryKey.LISTS, list.id], list);

        if (file) {
          queryClient.removeQueries({
            predicate: ({ queryKey }) =>
              queryKey[0] !== QueryKey.LISTS && queryKey[1] === list.id,
          });
        }

        queryClient.refetchQueries({ queryKey: [QueryKey.LISTS] });
      },
    },
  );
};

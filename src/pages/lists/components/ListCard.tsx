import { AlertTriangleIcon, CircleXIcon, PencilIcon } from "lucide-react";
import { generatePath, Link } from "react-router-dom";

import { Button } from "@/components";
import { RouterKey, TranslationKey } from "@/const";
import { ListStatus } from "@/const/list-status";
import { useTranslation } from "@/hooks";
import type { ListResponse } from "@/types";

import { DeleteListDialog } from "./DeleteListDialog";

interface ListCardProps {
  list: ListResponse;
}

export const ListCard: React.FC<ListCardProps> = ({ list }) => {
  const { t } = useTranslation();

  return (
    <div className="bg-card flex h-fit flex-col gap-2 rounded-md border border-neutral-300 px-4 py-3 shadow-md">
      <div className="flex items-center justify-between gap-2">
        <p className="min-w-0 text-lg">
          <span className="font-bold">{list.name}</span>
          <span
            className="text-muted-foreground ml-2 text-sm"
            data-testid="list-total-items"
          >
            {list.totalItems}
          </span>
        </p>
        <div className="flex shrink-0 items-center">
          {list.status === ListStatus.PROCESSING ? (
            <Button
              variant="ghost"
              size="icon"
              disabled
              aria-label={t(TranslationKey.EDIT_LIST_TITLE)}
            >
              <PencilIcon className="h-4 w-4" />
            </Button>
          ) : (
            <Button variant="ghost" size="icon" asChild>
              <Link
                to={generatePath(RouterKey.EDIT_LIST, { id: list.id })}
                aria-label={t(TranslationKey.EDIT_LIST_TITLE)}
              >
                <PencilIcon className="h-4 w-4" />
              </Link>
            </Button>
          )}
          <DeleteListDialog listName={list.name} listId={list.id} />
        </div>
      </div>
      <div>
        {list.status === ListStatus.COMPLETED && list.errorMessage && (
          <div
            className="bg-warning/10 mb-2 flex items-center gap-2 rounded-md p-3 text-sm"
            data-testid="list-partial-import"
          >
            <AlertTriangleIcon className="h-4 w-4 shrink-0" />
            {t(TranslationKey.LISTS_PARTIAL_IMPORT)}
          </div>
        )}
        {list.status === ListStatus.COMPLETED && (
          <Button variant="ghost" asChild>
            <Link to={generatePath(RouterKey.LIST, { id: list.id })}>
              {t(TranslationKey.LISTS_VIEW_DETAILS)}
            </Link>
          </Button>
        )}
        {list.status === ListStatus.PROCESSING && (
          <div className="text-muted-foreground">
            {t(TranslationKey.LISTS_PROCESSING)}
          </div>
        )}
        {list.status === ListStatus.FAILED && (
          <div className="bg-error/10 flex items-start gap-4 rounded-md p-4">
            <div
              className={
                "bg-error text-error-foreground mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
              }
            >
              <CircleXIcon className="h-5 w-5" />
            </div>
            <div className="flex flex-col gap-1">
              <div className="font-medium">
                {t(TranslationKey.LISTS_ERROR_TITLE)}
              </div>
              {list.errorMessage && (
                <div className="text-muted-foreground text-xs">
                  {list.errorMessage}
                </div>
              )}
              <div className="text-sm">
                {t(TranslationKey.LISTS_ERROR_RETRY)}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

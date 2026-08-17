import { useMemo } from "react";
import { useConfig } from "@/features/configurator/ConfigContext";
import {
  buildReviewSummary,
  type ReviewSummary,
} from "@/features/review/reviewSummary";

/**
 * The review read model, recomputed only when the configuration changes.
 *
 * `getComponentSelection` is rebuilt with the context value, so it is a faithful
 * dependency for the configuration's identity — no second source of truth and no
 * copy of the selections to keep in sync.
 */
export function useReviewSummary(): ReviewSummary {
  const { getComponentSelection } = useConfig();

  return useMemo(
    () => buildReviewSummary(getComponentSelection),
    [getComponentSelection],
  );
}

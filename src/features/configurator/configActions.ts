import type { StepId } from "@/features/configurator/steps";
import type {
  ClientInfo,
  ConfigState,
  GlobalPreferences,
  GlobalSettingGroup,
  VariantChoice,
} from "@/features/configurator/configTypes";

/**
 * Every `{ group, key, value }` triple that is actually valid, built from
 * `GlobalPreferences` itself. Writing `SET_GLOBAL_SETTING` with a key that does
 * not belong to the group — or a value of the wrong type — is a compile error,
 * so one generic action replaces a per-field action list without losing safety.
 */
type GroupSettingUpdate<G extends GlobalSettingGroup> = {
  [K in keyof GlobalPreferences[G]]: {
    group: G;
    key: K;
    value: GlobalPreferences[G][K];
  };
}[keyof GlobalPreferences[G]];

export type GlobalSettingUpdate = {
  [G in GlobalSettingGroup]: GroupSettingUpdate<G>;
}[GlobalSettingGroup];

export type ConfigAction =
  /** Patch: forms can send one field at a time without re-sending the rest. */
  | { type: "SET_CLIENT"; client: Partial<ClientInfo> }
  | { type: "SELECT_COMPONENT"; componentId: string }
  | { type: "DESELECT_COMPONENT"; componentId: string }
  /** Toggles acceptability — the same action removes a variant already chosen. */
  | { type: "SELECT_VARIANT"; componentId: string; variantId: string }
  /** `null` clears the preference without touching the acceptable set. */
  | {
      type: "SET_PREFERRED_VARIANT";
      componentId: string;
      variantId: string | null;
    }
  /**
   * Assigns one variant's verdict outright. Unlike `SELECT_VARIANT` this does not
   * toggle, which is what a Preferred / Acceptable / Reject control needs: the
   * same choice can be re-sent without flipping the answer.
   */
  | {
      type: "SET_VARIANT_CHOICE";
      componentId: string;
      variantId: string;
      choice: VariantChoice;
    }
  | { type: "SET_COMMENT"; scope: "component"; componentId: string; comment: string }
  | { type: "SET_COMMENT"; scope: "step"; stepId: StepId; comment: string }
  | ({ type: "SET_GLOBAL_SETTING" } & GlobalSettingUpdate)
  | { type: "NEXT_STEP" }
  | { type: "PREVIOUS_STEP" }
  | { type: "LOAD_CONFIG"; config: ConfigState }
  | { type: "RESET_CONFIG" };

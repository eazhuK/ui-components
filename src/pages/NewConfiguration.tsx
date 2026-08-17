import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { useConfig } from "@/features/configurator/ConfigContext";
import { useConfigurator } from "@/features/configurator/ConfiguratorContext";
import { createInitialConfigState } from "@/features/configurator/configTypes";
import { FIRST_STEP_ID } from "@/features/configurator/steps";
import {
  EMPTY_META,
  PLATFORMS,
  PROJECT_TYPES,
  type ConfigurationMeta,
  type Platform,
} from "@/features/configurator/types";

const inputClasses =
  "border-line focus:border-brand-500 mt-1.5 block w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400";

export default function NewConfiguration() {
  const navigate = useNavigate();
  const { draft, createDraft } = useConfigurator();
  const { loadConfig } = useConfig();

  const [meta, setMeta] = useState<ConfigurationMeta>(EMPTY_META);
  const [error, setError] = useState<string | null>(null);

  function togglePlatform(platform: Platform) {
    setMeta((current) => ({
      ...current,
      platforms: current.platforms.includes(platform)
        ? current.platforms.filter((entry) => entry !== platform)
        : [...current.platforms, platform],
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!meta.name.trim()) {
      setError("Give the configuration a name so you can find it later.");
      return;
    }

    if (meta.platforms.length === 0) {
      setError("Select at least one target platform.");
      return;
    }

    setError(null);

    const normalizedMeta = { ...meta, name: meta.name.trim() };
    const initialConfig = createInitialConfigState();
    const nextConfig = {
      ...initialConfig,
      client: {
        ...initialConfig.client,
        projectName: normalizedMeta.name,
        notes: normalizedMeta.description,
      },
    };

    loadConfig(nextConfig);
    createDraft(normalizedMeta, nextConfig);
    navigate(ROUTES.wizardStep(FIRST_STEP_ID));
  }

  return (
    <PageContainer width="narrow">
      <PageHeader
        eyebrow="Configure"
        title="New configuration"
        description="Describe the project first. The wizard then walks through each design preference area."
      />

      {draft ? (
        <Card className="border-amber-200 bg-amber-50">
          <p className="text-sm text-amber-900">
            <span className="font-medium">
              “{draft.meta.name || "Untitled configuration"}”
            </span>{" "}
            is already in progress. Creating a new configuration replaces it.
          </p>
          <Link
            to={ROUTES.wizardStep(FIRST_STEP_ID)}
            className={buttonClasses("secondary", "sm", "mt-3")}
          >
            Continue existing draft
          </Link>
        </Card>
      ) : null}

      <form onSubmit={handleSubmit} noValidate>
        <Card className="space-y-6">
          <CardHeader
            title="Project details"
            description="Used to label the configuration and its final report."
          />

          <div>
            <label htmlFor="name" className="text-sm font-medium text-slate-700">
              Configuration name
            </label>
            <input
              id="name"
              name="name"
              value={meta.name}
              onChange={(event) =>
                setMeta((current) => ({ ...current, name: event.target.value }))
              }
              placeholder="Acme admin console"
              className={inputClasses}
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="text-sm font-medium text-slate-700"
            >
              Description{" "}
              <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              value={meta.description}
              onChange={(event) =>
                setMeta((current) => ({
                  ...current,
                  description: event.target.value,
                }))
              }
              placeholder="What is being designed, and for whom?"
              className={inputClasses}
            />
          </div>

          <div>
            <label
              htmlFor="projectType"
              className="text-sm font-medium text-slate-700"
            >
              Project type
            </label>
            <select
              id="projectType"
              name="projectType"
              value={meta.projectType}
              onChange={(event) =>
                setMeta((current) => ({
                  ...current,
                  projectType: event.target
                    .value as ConfigurationMeta["projectType"],
                }))
              }
              className={inputClasses}
            >
              {PROJECT_TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          <fieldset>
            <legend className="text-sm font-medium text-slate-700">
              Target platforms
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {PLATFORMS.map((platform) => {
                const checked = meta.platforms.includes(platform.value);

                return (
                  <label
                    key={platform.value}
                    className={
                      checked
                        ? "border-brand-500 bg-brand-50 text-brand-700 flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium"
                        : "border-line flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                    }
                  >
                    <input
                      type="checkbox"
                      name="platforms"
                      value={platform.value}
                      checked={checked}
                      onChange={() => togglePlatform(platform.value)}
                      className="accent-brand-600 size-4"
                    />
                    {platform.label}
                  </label>
                );
              })}
            </div>
          </fieldset>

          {error ? (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          ) : null}

          <div className="border-line flex items-center justify-end gap-2 border-t pt-5">
            <Link
              to={ROUTES.dashboard}
              className={buttonClasses("ghost", "md")}
            >
              Cancel
            </Link>
            <Button type="submit">Start design wizard</Button>
          </div>
        </Card>
      </form>
    </PageContainer>
  );
}

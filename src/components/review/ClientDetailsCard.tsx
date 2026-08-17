import { Card, CardHeader } from "@/components/ui/Card";
import { CommentBox } from "@/components/variants/CommentBox";
import { useConfig } from "@/features/configurator/ConfigContext";
import type { ClientInfo } from "@/features/configurator/configTypes";

const inputClasses =
  "border-line focus:border-brand-500 mt-1.5 block w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none";

const FIELDS: Array<{
  key: keyof Omit<ClientInfo, "notes">;
  label: string;
  placeholder: string;
  type?: string;
  required?: boolean;
}> = [
  {
    key: "clientName",
    label: "Client name",
    placeholder: "Acme Health",
    required: true,
  },
  {
    key: "projectName",
    label: "Project name",
    placeholder: "Patient portal redesign",
    required: true,
  },
  { key: "industry", label: "Industry", placeholder: "Healthcare" },
  { key: "contactName", label: "Contact", placeholder: "Priya Raman" },
  {
    key: "contactEmail",
    label: "Contact email",
    placeholder: "priya@acmehealth.com",
    type: "email",
  },
];

/**
 * Who the specification is for. Sits on the review page rather than earlier in
 * the flow because it is a property of the deliverable, not of any design
 * decision — and because the client and project names are what the printed
 * report is headed with, so this is the last chance to get them right.
 */
export function ClientDetailsCard() {
  const { config, setClient } = useConfig();
  const { client } = config;

  return (
    <Card className="space-y-5">
      <CardHeader
        title="Report details"
        description="Printed at the head of the specification. Client and project name are what the document is filed under."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((field) => (
          <div key={field.key} className={field.key === "industry" ? "sm:col-span-2" : undefined}>
            <label
              htmlFor={`client-${field.key}`}
              className="text-sm font-medium text-slate-700"
            >
              {field.label}
              {field.required ? null : (
                <span className="font-normal text-slate-400"> (optional)</span>
              )}
            </label>
            <input
              id={`client-${field.key}`}
              type={field.type ?? "text"}
              value={client[field.key]}
              onChange={(event) => setClient({ [field.key]: event.target.value })}
              placeholder={field.placeholder}
              className={inputClasses}
            />
          </div>
        ))}
      </div>

      <CommentBox
        value={client.notes}
        onChange={(notes) => setClient({ notes })}
        label="Project brief"
        description="The client's own framing of the project. Printed above the design direction in the report."
        placeholder="e.g. the portal is used mostly on tablets by clinical staff between appointments."
        rows={3}
      />
    </Card>
  );
}

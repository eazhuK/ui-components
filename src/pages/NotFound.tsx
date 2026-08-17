import { Link } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { PageContainer } from "@/components/layout/PageContainer";
import { buttonClasses } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

export default function NotFound() {
  return (
    <PageContainer width="narrow">
      <EmptyState
        title="Page not found"
        description="The page you were looking for does not exist in this prototype."
        action={
          <Link to={ROUTES.dashboard} className={buttonClasses("primary", "md")}>
            Back to dashboard
          </Link>
        }
      />
    </PageContainer>
  );
}

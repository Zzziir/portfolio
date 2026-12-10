import { ProjectForm } from "../project-form";
import { PageTransition } from "@/components/page-transition";

export default function NewProjectPage() {
  return (
    <PageTransition>
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-foreground">
        New project
      </h1>
      <ProjectForm />
    </PageTransition>
  );
}

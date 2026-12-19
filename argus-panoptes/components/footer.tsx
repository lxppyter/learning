import { ReportError } from "@/components/report-error";

export function Footer() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="mx-auto max-w-6xl xl:max-w-[92rem] flex flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 xl:px-8 py-8 text-sm text-muted-foreground">
        <p>
          <a href="https://lxppyter.github.io/" className="text-foreground hover:text-salmon underline-offset-4 hover:underline">
            lxppyter
          </a>{" "}
          tarafından yazıldı.
        </p>
        <ReportError />
      </div>
    </footer>
  );
}

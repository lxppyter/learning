export function Footer() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="mx-auto max-w-6xl px-5 py-8 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-sm text-muted-foreground">
        <p>
          <a href="https://lxppyter.github.io/" className="text-foreground hover:text-salmon underline-offset-4 hover:underline">
            lxppyter
          </a>{" "}
          tarafından yazıldı. Kaynak kodu{" "}
          <a href="https://github.com/lxppyter/argus-panoptes" className="text-foreground hover:text-salmon underline-offset-4 hover:underline">
            GitHub&apos;da
          </a>
          .
        </p>
        <p className="font-mono text-xs">Renkler: Sanzo Wada, No. 238</p>
      </div>
    </footer>
  );
}

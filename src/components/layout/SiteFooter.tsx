import { internshipData } from "@/data/internshipData";

export function SiteFooter() {
  const { footer, biodata } = internshipData;

  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          {footer.catatan}
        </p>
        <p className="font-mono text-[10px] tracking-[0.14em] text-muted">
          © {footer.tahun} {biodata.namaLengkap}
        </p>
      </div>
    </footer>
  );
}

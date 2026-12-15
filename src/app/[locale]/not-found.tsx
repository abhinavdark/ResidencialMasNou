import Link from "next/link";

export default function LocaleNotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center space-y-6">
      <p className="text-xs font-medium text-[#A12236] tracking-[0.08em]">404</p>
      <h1 className="font-editorial text-4xl sm:text-5xl text-[#1E2226]">
        Residencial Mas Nou
      </h1>
      <p className="text-base text-[#52575C]">
        The requested page or property listing could not be found.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href="/es"
          className="inline-flex items-center justify-center bg-[#A12236] text-white text-sm font-medium px-6 py-3 rounded-[2px]"
        >
          Inicio
        </Link>
        <Link
          href="/es/properties"
          className="inline-flex items-center justify-center border border-[#1E2226] text-[#1E2226] text-sm font-medium px-6 py-3 rounded-[2px]"
        >
          Ver catálogo
        </Link>
      </div>
    </div>
  );
}

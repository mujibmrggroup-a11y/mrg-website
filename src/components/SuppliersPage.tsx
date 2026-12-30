import { MAIN_SUPPLIERS, OTHER_SUPPLIERS } from '../data/mrgData';
import { SupplierCard } from './SupplierCard';

export function SuppliersPage() {
  return (
    <section
      id="suppliers"
      className="border-b border-[#DCE3DE] bg-gradient-to-b from-[#EFF4F7] via-[#F9FBF9] to-white py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="max-w-3xl border-b border-[#DCE3DE] pb-8">
          <p className="text-xs font-semibold tracking-wide text-[#4B6E13]">
            Materials &amp; Suppliers
          </p>
          <h1 className="mt-2 font-display text-[clamp(1.9rem,3.5vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#111E2B]">
            Materials and systems we use
          </h1>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#334657] sm:text-base">
            MRG Waterproofing &amp; Flooring installs waterproofing, insulation, PU foam,
            membrane, coating, grout, and screed materials from established manufacturers
            and UAE suppliers, selected to match each project specification.
          </p>
        </div>

        {/* Main Suppliers (16) */}
        <div className="mt-10">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="font-display text-xl font-bold text-[#132230]">
              Main suppliers
            </h2>
            <p className="font-mono text-xs text-[#627688] tabular-nums">
              {MAIN_SUPPLIERS.length} manufacturers &amp; suppliers
            </p>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MAIN_SUPPLIERS.map((supplier) => (
              <SupplierCard key={supplier.id} supplier={supplier} />
            ))}
          </div>
        </div>

        {/* Other Suppliers (6) */}
        <div className="mt-14 border-t border-[#DCE3DE] pt-10">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="font-display text-xl font-bold text-[#132230]">
              Other suppliers
            </h2>
            <p className="font-mono text-xs text-[#627688] tabular-nums">
              {OTHER_SUPPLIERS.length} additional suppliers
            </p>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OTHER_SUPPLIERS.map((supplier) => (
              <SupplierCard key={supplier.id} supplier={supplier} />
            ))}
          </div>
        </div>

        <p className="mt-10 border-t border-[#E6ECE7] pt-5 text-xs leading-relaxed text-[#627688]">
          All supplier trademarks belong to their respective owners and are shown solely to
          identify materials specified or installed on MRG Waterproofing &amp; Flooring
          projects.
        </p>
      </div>
    </section>
  );
}

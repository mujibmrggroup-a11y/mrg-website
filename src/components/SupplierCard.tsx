import type { SupplierItem } from '../data/mrgData';
import { ResilientImage } from './ResilientImage';

interface SupplierCardProps {
  supplier: SupplierItem;
}

/**
 * Fixed-height logo slot card.
 * Displays the supplier logo prominently without external website links.
 */
export function SupplierCard({ supplier }: SupplierCardProps) {
  const showLogo = Boolean(supplier.approvedToPublish && supplier.logo);
  const darkBg = Boolean(supplier.darkLogoBg);

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-[#DCE3DE] bg-white p-5 shadow-arch-sm transition-colors hover:border-[#CBD6CE]">
      <div>
        <div
          className={`flex h-24 w-full items-center justify-center rounded-xl border px-4 py-3 text-center ${
            darkBg
              ? 'border-[#132230] bg-[#132230]'
              : 'border-[#EDF1EE] bg-white'
          }`}
        >
          {showLogo && supplier.logo ? (
            <ResilientImage
              src={supplier.logo}
              alt={supplier.alt}
              className={`max-h-full max-w-full object-contain ${
                darkBg ? '' : 'mix-blend-multiply'
              }`}
              containerClassName="flex h-full w-full items-center justify-center"
              fallbackTitle={supplier.displayName}
            />
          ) : (
            <h3 className="font-display text-lg font-bold leading-tight text-[#132230] sm:text-xl">
              {supplier.displayName}
            </h3>
          )}
        </div>

        {showLogo && (
          <h3 className="mt-3.5 font-display text-sm font-bold text-[#132230]">
            {supplier.displayName}
          </h3>
        )}

        <p
          className={`${
            showLogo ? 'mt-1.5' : 'mt-4'
          } text-sm leading-relaxed text-[#4A5E70]`}
        >
          {supplier.materials}
        </p>
      </div>
    </article>
  );
}

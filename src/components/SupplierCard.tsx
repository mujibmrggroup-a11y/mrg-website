import { ExternalLink } from 'lucide-react';
import type { SupplierItem } from '../data/mrgData';
import { ResilientImage } from './ResilientImage';

interface SupplierCardProps {
  supplier: SupplierItem;
}

/**
 * Fixed-height logo slot card.
 * When an approved logo file is added (approvedToPublish = true),
 * the image replaces the large text name in the exact same slot
 * without changing card height or layout.
 */
export function SupplierCard({ supplier }: SupplierCardProps) {
  const showLogo = Boolean(supplier.approvedToPublish && supplier.logo);

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-[#DCE3DE] bg-white p-5 shadow-arch-sm transition-colors hover:border-[#CBD6CE]">
      <div>
        <div className="flex h-20 w-full items-center justify-center rounded-xl border border-[#EDF1EE] bg-[#FAFBFA] px-4 py-3 text-center">
          {showLogo && supplier.logo ? (
            <ResilientImage
              src={supplier.logo}
              alt={supplier.alt}
              className="max-h-full max-w-full object-contain mix-blend-multiply"
              containerClassName="flex h-full w-full items-center justify-center"
              fallbackTitle={supplier.displayName}
            />
          ) : (
            <h3 className="font-display text-lg font-bold leading-tight text-[#132230] sm:text-xl">
              {supplier.displayName}
            </h3>
          )}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#4A5E70]">
          {supplier.materials}
        </p>
      </div>

      <div className="mt-4 border-t border-[#EDF1EE] pt-3">
        {supplier.website ? (
          <a
            href={supplier.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#285C96] hover:text-[#111E2B] hover:underline"
          >
            <span>Official website</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : (
          <span className="text-xs text-[#8091A0]">Website pending confirmation</span>
        )}
      </div>
    </article>
  );
}

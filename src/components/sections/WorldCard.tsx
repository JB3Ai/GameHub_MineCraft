import React, { useState } from 'react';
import type { WorldCatalogueEntry } from '../../data/worldsCatalogue';

export const WorldCard: React.FC<{ world: WorldCatalogueEntry; compact?: boolean }> = ({
  world,
  compact = false,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="rounded-xl overflow-hidden bg-[#20372A] border border-[#2F4F3D] flex flex-col">
      <div className="aspect-[16/9] w-full bg-[#17291F] relative">
        {!imgError ? (
          <img
            src={world.thumbnail}
            alt={world.thumbnailAlt}
            width={640}
            height={360}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#20372A] to-[#111C16] px-4 text-center">
            <span className="text-sm font-semibold text-[#C5D6CB]">{world.title}</span>
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#E7BD70]">
            {world.type} · Planned concept
          </p>
          <h3 className="mt-1.5 text-lg font-bold text-[#F4F8F5]">{world.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#C5D6CB]">{world.description}</p>
        </div>

        {compact ? (
          <p className="pt-3 border-t border-[#2F4F3D] text-xs text-[#C5D6CB]/85">
            {world.persistence}
          </p>
        ) : (
          <dl className="pt-4 border-t border-[#2F4F3D] space-y-1.5 text-xs text-[#C5D6CB]">
            <div className="flex justify-between gap-2">
              <dt className="font-medium text-[#F4F8F5]">Edition:</dt>
              <dd className="text-right">{world.supportedEdition}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="font-medium text-[#F4F8F5]">Game version:</dt>
              <dd className="tabular-nums">{world.requiredVersion}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="font-medium text-[#F4F8F5]">World mode:</dt>
              <dd>{world.persistence}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="font-medium text-[#F4F8F5]">Eligibility:</dt>
              <dd className="text-right">{world.subscriptionEligibility}</dd>
            </div>
            <p className="pt-1 text-[#C5D6CB]/85">{world.attribution}</p>
          </dl>
        )}
      </div>
    </article>
  );
};

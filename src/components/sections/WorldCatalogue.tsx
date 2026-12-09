import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  WORLDS_CATALOGUE,
  filterWorldsByType,
  type WorldType,
} from '../../data/worldsCatalogue';
import { WorldCard } from './WorldCard';

const WORLD_FILTERS: readonly ('All' | WorldType)[] = [
  'All',
  'Survival',
  'Creative',
  'Adventure',
  'Challenge',
];

export const WorldCatalogue: React.FC<{ previewLimit?: number }> = ({ previewLimit }) => {
  const [selectedType, setSelectedType] = useState<'All' | WorldType>('All');
  const filtered = filterWorldsByType(WORLDS_CATALOGUE, selectedType);
  const items = previewLimit ? filtered.slice(0, previewLimit) : filtered;

  return (
    <section className="bg-[#111C16] text-[#F4F8F5] py-14 sm:py-18 lg:py-24 border-b border-[#2F4F3D]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
              Choose Your World · Planned for Beta
            </p>
            <h2 className="mt-2 text-[28px] sm:text-[34px] lg:text-[42px] font-bold tracking-tight leading-tight text-balance">
              Castles, cities, villages. Where will you explore?
            </h2>
            <p className="mt-3 text-base text-[#C5D6CB] leading-relaxed">
              Look forward to an exciting mix of Survival, Creative, Adventure and Challenge worlds,
              or plan to upload compatible Minecraft Java worlds you already own. Worlds shown here
              are planned for beta and are not downloadable or playable yet. Automatic Bedrock
              world imports are not supported.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter planned worlds by gameplay type"
            className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-[#20372A] border border-[#2F4F3D]"
          >
            {WORLD_FILTERS.map((type) => {
              const selected = selectedType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  aria-pressed={selected}
                  className={`min-h-[38px] px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#2DAE6D] text-[#0B1D13]'
                      : 'text-[#C5D6CB] hover:text-[#F4F8F5]'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((world) => (
            <WorldCard key={world.id} world={world} />
          ))}
        </div>

        {previewLimit && (
          <div className="mt-8 flex justify-start">
            <Link
              to="/worlds"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-[#2F4F3D] bg-[#20372A] hover:bg-[#284434] text-sm font-semibold text-[#F4F8F5] transition-colors"
            >
              See All Planned Worlds
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

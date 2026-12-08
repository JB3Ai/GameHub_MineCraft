import React from 'react';
import { CheckCircle2, Clock, FlaskConical, ShieldAlert, Ban } from 'lucide-react';
import type { EngineeringStatusCode, MatrixState } from '../../data/capabilities';

export function CapabilityStatusBadge({
  statusCode,
  label,
  onLightSurface = false,
}: {
  statusCode: EngineeringStatusCode;
  label: string;
  onLightSurface?: boolean;
}) {
  const stylesByCode: Record<EngineeringStatusCode, { dark: string; light: string; Icon: typeof CheckCircle2 }> = {
    verified_local: {
      dark: 'bg-[#20372A] text-[#A8ECC8] border-[#2DAE6D]/50',
      light: 'bg-[#D7EFE1] text-[#114A2B] border-[#2DAE6D]/60',
      Icon: CheckCircle2,
    },
    documented_local: {
      dark: 'bg-[#20372A] text-[#C5D6CB] border-[#2F4F3D]',
      light: 'bg-[#E0ECE4] text-[#20372A] border-[#9BB9A7]',
      Icon: CheckCircle2,
    },
    in_testing: {
      dark: 'bg-[#352C18] text-[#F2D59B] border-[#E7BD70]/50',
      light: 'bg-[#FBF1DA] text-[#6B4A08] border-[#C99B3B]',
      Icon: FlaskConical,
    },
    not_cloud_certified: {
      dark: 'bg-[#2E2517] text-[#E7BD70] border-[#E7BD70]/40',
      light: 'bg-[#FAF0DB] text-[#6B4A08] border-[#C99B3B]',
      Icon: ShieldAlert,
    },
    not_certified: {
      dark: 'bg-[#2B1F20] text-[#F1B4B7] border-[#B45359]/50',
      light: 'bg-[#FCEAEA] text-[#7D1F25] border-[#D6898D]',
      Icon: Ban,
    },
    planned: {
      dark: 'bg-[#18261E] text-[#C5D6CB] border-[#2F4F3D]',
      light: 'bg-[#E5EEE8] text-[#2F4538] border-[#B4CBB9]',
      Icon: Clock,
    },
    unsupported: {
      dark: 'bg-[#2B1F20] text-[#F1B4B7] border-[#B45359]/50',
      light: 'bg-[#FCEAEA] text-[#7D1F25] border-[#D6898D]',
      Icon: Ban,
    },
  };

  const entry = stylesByCode[statusCode];
  const Icon = entry.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border whitespace-nowrap ${
        onLightSurface ? entry.light : entry.dark
      }`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function MatrixStateBadge({
  state,
  onLightSurface = true,
}: {
  state: MatrixState;
  onLightSurface?: boolean;
}) {
  const codeMap: Record<MatrixState, EngineeringStatusCode> = {
    Verified: 'verified_local',
    'In testing': 'in_testing',
    Planned: 'planned',
    Unsupported: 'unsupported',
  };
  return <CapabilityStatusBadge statusCode={codeMap[state]} label={state} onLightSurface={onLightSurface} />;
}

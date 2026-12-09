import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TN_DISTRICTS, TN_MAP_VIEWBOX } from '../../data/tnDistricts';
import { ZONE_BY_ID, ZONES } from '../../data/zones';

const HUB_DISTRICTS = TN_DISTRICTS.filter((d) => d.isHub);

export function TamilNaduMap({ activeZoneId, onSelectZone }) {
  const [hoveredDistrict, setHoveredDistrict] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const activeZone = ZONE_BY_ID[activeZoneId] || ZONES[0];

  const handleSelectDistrict = (district) => {
    const zone = ZONE_BY_ID[district.zoneId];
    if (zone) {
      onSelectZone(zone);
    }
  };

  const handleHubKeyDown = (e, hubDistrict) => {
    const currentZoneIndex = ZONES.findIndex((z) => z.id === hubDistrict.zoneId);
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleSelectDistrict(hubDistrict);
      return;
    }

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      onSelectZone(ZONES[(currentZoneIndex + 1) % ZONES.length]);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      onSelectZone(ZONES[(currentZoneIndex - 1 + ZONES.length) % ZONES.length]);
    }
  };

  const hoveredZone = hoveredDistrict ? ZONE_BY_ID[hoveredDistrict.zoneId] : null;

  return (
    <div className="rounded-xl bg-surface border-2 border-outline p-3.5 sm:p-6 lg:p-7 shadow-brutal-lg flex flex-col items-center max-w-xl mx-auto lg:max-w-none w-full">
      <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-2.5 sm:mb-3">
        <div className="flex flex-col">
          <span className="font-label text-label-sm uppercase text-primary tracking-wider">
            Tamil Nadu 38-District Zone Map
          </span>
          <span className="font-body text-[11.5px] sm:text-xs text-muted">
            5 marked hub districts • Click any district to view zone details
          </span>
        </div>
        <span className="rounded-full bg-secondary border-2 border-outline px-3 py-1 font-label text-xs sm:text-label-sm text-on-secondary shadow-brutal-sm">
          {activeZone.number}. {activeZone.name}
        </span>
      </div>

      <div className="relative w-full flex flex-col items-center">
        <svg
          viewBox={TN_MAP_VIEWBOX}
          className="w-full max-w-[320px] sm:max-w-[390px] lg:max-w-md h-auto select-none"
          role="group"
          aria-label="Tamil Nadu district-wise map showing 38 districts grouped into 5 SSF Onion stock booking zones with 5 marked hub districts"
        >
          <defs>
            <pattern
              id="tn-map-grid"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1" fill="#A9470A" fillOpacity="0.11" />
            </pattern>
          </defs>

          {/* Subtle backdrop grid */}
          <rect x="0" y="0" width="440" height="520" rx="16" fill="url(#tn-map-grid)" />

          {/* Origin Corridor Indicator in Open Top-Left Space */}
          <g transform="translate(16, 18)">
            <rect
              x="0"
              y="0"
              width="162"
              height="32"
              rx="16"
              fill="#FFFFFF"
              stroke="#A9470A"
              strokeWidth="2"
            />
            <circle cx="17" cy="16" r="5" fill="#A9470A" />
            <text
              x="29"
              y="20"
              fontFamily="Montserrat, sans-serif"
              fontSize="10.5"
              fontWeight="700"
              fill="#141414"
            >
              Nashik Origin Corridor
            </text>
            <path
              d="M162 16 C188 16, 206 34, 212 58"
              fill="none"
              stroke="#A9470A"
              strokeWidth="2.2"
              strokeDasharray="5 4"
            />
            <polygon points="206,55 214,66 218,53" fill="#A9470A" />
          </g>

          {/* All 38 Authentic Tamil Nadu Districts */}
          <g>
            {TN_DISTRICTS.map((district) => {
              const zone = ZONE_BY_ID[district.zoneId];
              const isZoneActive = district.zoneId === activeZoneId;
              const isDistrictHovered = hoveredDistrict?.id === district.id;
              const isZoneHovered = hoveredDistrict?.zoneId === district.zoneId;

              let fill = zone?.defaultFill || '#FCF8EC';
              if (isZoneActive) {
                fill = district.isHub ? '#F799A7' : '#FDBAC4';
              } else if (isDistrictHovered) {
                fill = '#FAD0D6';
              } else if (isZoneHovered) {
                fill = '#FDE1E5';
              }

              const strokeWidth = district.isHub && isZoneActive
                ? 2.2
                : isZoneActive
                ? 1.25
                : isDistrictHovered
                ? 1.5
                : 0.9;

              return (
                <path
                  key={district.id}
                  d={district.path}
                  fill={fill}
                  stroke="#A9470A"
                  strokeWidth={strokeWidth}
                  strokeOpacity={isZoneActive || isDistrictHovered ? 1 : 0.72}
                  strokeLinejoin="round"
                  className="zone-region"
                  tabIndex={district.isHub ? 0 : undefined}
                  role={district.isHub ? 'button' : undefined}
                  aria-pressed={district.isHub ? isZoneActive : undefined}
                  aria-label={
                    district.isHub
                      ? `Select ${district.name} marked hub (${zone?.name})`
                      : `${district.name} district in ${zone?.name}`
                  }
                  onMouseEnter={() => setHoveredDistrict(district)}
                  onMouseLeave={() => setHoveredDistrict(null)}
                  onClick={() => handleSelectDistrict(district)}
                  onKeyDown={
                    district.isHub
                      ? (e) => handleHubKeyDown(e, district)
                      : undefined
                  }
                />
              );
            })}
          </g>

          {/* Hub Corridor Spokes connecting central Trichy hub to other 4 marked districts */}
          {HUB_DISTRICTS.filter((d) => d.zoneId !== 'trichy').map((hub) => {
            const trichyHub = HUB_DISTRICTS.find((d) => d.zoneId === 'trichy');
            if (!trichyHub) return null;
            const isConnectedActive =
              hub.zoneId === activeZoneId || activeZoneId === 'trichy';
            return (
              <line
                key={`spoke-${hub.id}`}
                x1={trichyHub.center.x}
                y1={trichyHub.center.y}
                x2={hub.center.x}
                y2={hub.center.y}
                stroke="#A9470A"
                strokeWidth={isConnectedActive ? 1.8 : 1}
                strokeOpacity={isConnectedActive ? 0.55 : 0.25}
                strokeDasharray="4 4"
                pointerEvents="none"
              />
            );
          })}

          {/* 5 Marked Hub District Pins */}
          {HUB_DISTRICTS.map((hub) => {
            const zone = ZONE_BY_ID[hub.zoneId];
            if (!zone) return null;
            const isActive = hub.zoneId === activeZoneId;
            const { dx, dy, width } = zone.labelOffset;

            return (
              <g
                key={`pin-${hub.id}`}
                transform={`translate(${hub.center.x}, ${hub.center.y})`}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredDistrict(hub)}
                onMouseLeave={() => setHoveredDistrict(null)}
                onClick={() => handleSelectDistrict(hub)}
                aria-hidden="true"
              >
                {/* District Anchor Dot */}
                <circle
                  cx="0"
                  cy="0"
                  r={isActive ? 4.2 : 3.2}
                  fill="#141414"
                  stroke="#FCF8EC"
                  strokeWidth="1.5"
                />

                <g className={`zone-pin ${isActive ? 'is-active' : ''}`}>
                  {isActive && !prefersReducedMotion && (
                    <motion.circle
                      cx="0"
                      cy="-25"
                      r="17"
                      fill="#A9470A"
                      initial={{ scale: 0.7, opacity: 0.38 }}
                      animate={{ scale: 1.35, opacity: 0 }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
                    />
                  )}

                  {/* Map Pin */}
                  <path
                    d="M0,0 C-10,-12 -13,-20 -13,-27 C-13,-34 -7,-40 0,-40 C7,-40 13,-34 13,-27 C13,-20 10,-12 0,0 Z"
                    fill={isActive ? '#141414' : '#A9470A'}
                    stroke={isActive ? '#A9470A' : '#141414'}
                    strokeWidth="1.8"
                  />
                  <circle cx="0" cy="-27" r="8.2" fill="#FCF8EC" />
                  <text
                    x="0"
                    y="-22.8"
                    textAnchor="middle"
                    fontFamily="Anton, sans-serif"
                    fontSize="11.5"
                    fill="#A9470A"
                  >
                    {zone.number}
                  </text>
                </g>

                {/* Marked District Label Pill */}
                <g transform={`translate(${dx}, ${dy})`}>
                  <rect
                    x={-width / 2}
                    y="-8"
                    width={width}
                    height="18"
                    rx="9"
                    fill={isActive ? '#A9470A' : '#FFFFFF'}
                    stroke="#A9470A"
                    strokeWidth="1.4"
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fontFamily="Montserrat, sans-serif"
                    fontSize="10"
                    fontWeight="800"
                    fill={isActive ? '#FFFFFF' : '#141414'}
                  >
                    {zone.pinLabel}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>

        {/* Interactive District Status Footer Bar */}
        <div className="w-full mt-2 pt-2.5 border-t border-outline-subtle flex flex-wrap items-center justify-between gap-2 text-xs font-body">
          <span className="text-muted">
            {hoveredDistrict && hoveredZone ? (
              <>
                <strong className="text-on-surface">{hoveredDistrict.name}</strong> District →{' '}
                <strong className="text-primary">{hoveredZone.name}</strong>
                {hoveredDistrict.isHub ? ' (Marked Hub)' : ''}
              </>
            ) : (
              <>
                Marked Hub:{' '}
                <strong className="text-on-surface">{activeZone.hubDistrictName} District</strong>{' '}
                ({activeZone.name})
              </>
            )}
          </span>
          <span className="font-label text-[11px] uppercase text-primary">
            38 Districts Mapped
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ProjectCardVisual({ type }) {
  if (type === 'vlsm') {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-xl border border-sky-400/15 bg-[#040a16] p-3 sm:h-60">
        <div className="tech-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="absolute right-3 top-2.5 rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
          VLSM · Serial WAN · DNS/HTTP/Email/TFTP
        </div>
        <svg viewBox="0 0 460 185" className="relative z-10 h-full w-full" role="img" aria-label="Abstract multi-router VLSM serial WAN and network services topology diagram">
          {/* Serial WAN links between routers */}
          <g stroke="#f87171" strokeWidth="1.6" strokeOpacity="0.72" strokeDasharray="5 3">
            <line x1="120" y1="62" x2="230" y2="46" />
            <line x1="230" y1="46" x2="340" y2="62" />
            <line x1="120" y1="62" x2="340" y2="62" />
          </g>
          {/* LAN & Server links */}
          <g stroke="rgba(56,189,248,0.48)" strokeWidth="1.5">
            <line x1="120" y1="78" x2="72" y2="128" />
            <line x1="120" y1="78" x2="164" y2="128" />
            <line x1="230" y1="62" x2="230" y2="112" />
            <line x1="340" y1="78" x2="300" y2="128" />
            <line x1="340" y1="78" x2="388" y2="128" />
          </g>
          {/* Routers */}
          <rect x="82" y="46" width="76" height="32" rx="8" fill="#0b1f3a" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="120" y="66" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">R-01 SSHv2</text>

          <rect x="192" y="30" width="76" height="32" rx="8" fill="#0b1f3a" stroke="#22d3ee" strokeWidth="1.6" />
          <text x="230" y="50" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontFamily="monospace">R-CORE</text>

          <rect x="302" y="46" width="76" height="32" rx="8" fill="#0b1f3a" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="340" y="66" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">R-02 WAN</text>

          {/* Server Farm */}
          <rect x="182" y="112" width="96" height="54" rx="8" fill="#07152b" stroke="#22d3ee" strokeWidth="1.3" />
          <text x="230" y="130" textAnchor="middle" fill="#67e8f9" fontSize="8.5" fontFamily="monospace">SERVER FARM</text>
          <text x="230" y="144" textAnchor="middle" fill="#cbd5e1" fontSize="7.8" fontFamily="monospace">DNS · HTTP · SMTP</text>
          <text x="230" y="156" textAnchor="middle" fill="#94a3b8" fontSize="7.8" fontFamily="monospace">POP3 · TFTP</text>

          {/* VLSM Subnets */}
          {[
            { x: 72, label: '/25 LAN' },
            { x: 148, label: '/26 LAN' },
            { x: 312, label: '/27 LAN' },
            { x: 388, label: '/30 WAN' },
          ].map((node) => (
            <g key={node.label}>
              <rect x={node.x - 32} y="128" width="64" height="28" rx="6" fill="#071225" stroke="rgba(56,189,248,0.45)" strokeWidth="1.2" />
              <text x={node.x} y="146" textAnchor="middle" fill="#94a3b8" fontSize="8.2" fontFamily="monospace">
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    )
  }

  if (type === 'enterprise') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-sky-400/15 bg-[#040a16] p-3">
        <div className="tech-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="absolute right-3 top-2.5 rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
          OSPF · VLAN · NAT/PAT
        </div>
        <svg viewBox="0 0 420 170" className="relative z-10 h-full w-full" role="img" aria-label="Abstract enterprise routing topology diagram">
          {/* Connections */}
          <g stroke="rgba(56,189,248,0.45)" strokeWidth="1.6">
            <line x1="210" y1="36" x2="105" y2="88" />
            <line x1="210" y1="36" x2="315" y2="88" />
            <line x1="105" y1="88" x2="315" y2="88" strokeDasharray="4 4" stroke="rgba(34,211,238,0.55)" />
            <line x1="105" y1="88" x2="62" y2="140" />
            <line x1="105" y1="88" x2="148" y2="140" />
            <line x1="315" y1="88" x2="272" y2="140" />
            <line x1="315" y1="88" x2="358" y2="140" />
          </g>
          {/* Core ISP / Border Router */}
          <rect x="172" y="18" width="76" height="32" rx="8" fill="#0b1f3a" stroke="#22d3ee" strokeWidth="1.5" />
          <text x="210" y="38" textAnchor="middle" fill="#67e8f9" fontSize="10" fontFamily="monospace">2911 CORE</text>
          {/* Branch Routers */}
          <rect x="66" y="72" width="78" height="30" rx="7" fill="#0c1b33" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="105" y="91" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">R-BRANCH A</text>
          <rect x="276" y="72" width="78" height="30" rx="7" fill="#0c1b33" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="315" y="91" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">R-BRANCH B</text>
          {/* Switches / VLANs */}
          {[
            { x: 62, label: 'VLAN 10' },
            { x: 148, label: 'VLAN 20' },
            { x: 272, label: 'VLAN 30' },
            { x: 358, label: 'ACL/DMZ' },
          ].map((node) => (
            <g key={node.label}>
              <rect x={node.x - 32} y="128" width="64" height="26" rx="6" fill="#071225" stroke="rgba(56,189,248,0.45)" strokeWidth="1.2" />
              <text x={node.x} y="145" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    )
  }

  if (type === 'etherchannel') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-sky-400/15 bg-[#040a16] p-3">
        <div className="tech-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="absolute right-3 top-2.5 rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
          LACP 802.3ad · RPVST+
        </div>
        <svg viewBox="0 0 420 170" className="relative z-10 h-full w-full" role="img" aria-label="Abstract EtherChannel LACP switching redundancy diagram">
          {/* Bundled links */}
          <g stroke="#22d3ee" strokeWidth="1.5" strokeOpacity="0.65">
            <line x1="150" y1="62" x2="270" y2="62" />
            <line x1="150" y1="72" x2="270" y2="72" />
            <line x1="150" y1="126" x2="270" y2="126" />
          </g>
          <g stroke="rgba(56,189,248,0.42)" strokeWidth="1.5">
            <line x1="115" y1="84" x2="115" y2="112" />
            <line x1="305" y1="84" x2="305" y2="112" />
            <line x1="138" y1="82" x2="282" y2="114" strokeDasharray="4 4" />
            <line x1="282" y1="82" x2="138" y2="114" strokeDasharray="4 4" />
          </g>
          {/* Port-Channel ellipse highlight */}
          <ellipse cx="210" cy="67" rx="18" ry="11" fill="none" stroke="#67e8f9" strokeWidth="1.2" />
          <text x="210" y="47" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontFamily="monospace">Po1 · LACP BUNDLE</text>
          {/* Root & Secondary switches */}
          <rect x="74" y="48" width="80" height="36" rx="8" fill="#0b1f3a" stroke="#22d3ee" strokeWidth="1.5" />
          <text x="114" y="65" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">SW-ROOT</text>
          <text x="114" y="77" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="monospace">PRI 4096</text>

          <rect x="266" y="48" width="80" height="36" rx="8" fill="#0b1f3a" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="306" y="65" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">SW-DIST</text>
          <text x="306" y="77" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">PRI 8192</text>

          <rect x="74" y="112" width="80" height="34" rx="8" fill="#071225" stroke="rgba(56,189,248,0.45)" strokeWidth="1.3" />
          <text x="114" y="133" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="monospace">SW-ACC 1</text>

          <rect x="266" y="112" width="80" height="34" rx="8" fill="#071225" stroke="rgba(56,189,248,0.45)" strokeWidth="1.3" />
          <text x="306" y="133" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="monospace">SW-ACC 2</text>
        </svg>
      </div>
    )
  }

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-xl border border-sky-400/15 bg-[#040a16] p-3">
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="absolute right-3 top-2.5 rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
        MERN · Socket.IO · Leaflet
      </div>
      <svg viewBox="0 0 420 170" className="relative z-10 h-full w-full" role="img" aria-label="Abstract full-stack web application architecture diagram">
        <g stroke="rgba(56,189,248,0.45)" strokeWidth="1.5">
          <line x1="115" y1="88" x2="210" y2="88" />
          <line x1="210" y1="88" x2="310" y2="54" />
          <line x1="210" y1="88" x2="310" y2="122" />
        </g>
        <rect x="38" y="64" width="86" height="48" rx="9" fill="#0b1f3a" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="81" y="86" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">React.js</text>
        <text x="81" y="100" textAnchor="middle" fill="#67e8f9" fontSize="8" fontFamily="monospace">Map + UI</text>

        <rect x="166" y="64" width="90" height="48" rx="9" fill="#0c1b33" stroke="#22d3ee" strokeWidth="1.5" />
        <text x="211" y="86" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">Node/Express</text>
        <text x="211" y="100" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="monospace">JWT + REST</text>

        <rect x="296" y="34" width="90" height="38" rx="8" fill="#071225" stroke="rgba(56,189,248,0.45)" strokeWidth="1.3" />
        <text x="341" y="57" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="monospace">MongoDB</text>

        <rect x="296" y="102" width="90" height="38" rx="8" fill="#071225" stroke="rgba(34,211,238,0.45)" strokeWidth="1.3" />
        <text x="341" y="125" textAnchor="middle" fill="#67e8f9" fontSize="9" fontFamily="monospace">Socket.IO</text>
      </svg>
    </div>
  )
}

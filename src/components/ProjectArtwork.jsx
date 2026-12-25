/**
 * Handcrafted 2D editorial project hero artwork for each portfolio project.
 * Every card visually communicates what the software does at a glance while
 * staying cohesive with the black / charcoal / silver / warm-gold theme.
 */
export default function ProjectArtwork({ theme, title }) {
  const label = title ? `Visual preview of ${title}` : 'Project visual preview'

  return (
    <div className={`proj-art proj-art--${theme || 'climate'}`}>
      <svg
        viewBox="0 0 480 270"
        role="img"
        aria-label={label}
        preserveAspectRatio="xMidYMid slice"
        className="proj-art__svg"
      >
        <defs>
          <pattern id={`grid-${theme}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect width="480" height="270" fill="#0c0c10" />
        <rect width="480" height="270" fill={`url(#grid-${theme})`} />

        {theme === 'voice' && (
          <g>
            {/* Route glow */}
            <ellipse cx="148" cy="135" rx="115" ry="95" fill="rgba(214,182,86,0.12)" />
            {/* Map route curve on right */}
            <path
              d="M 255 205 C 295 160, 325 180, 360 130 C 385 95, 415 105, 440 72"
              fill="none"
              stroke="#d6b656"
              strokeWidth="2.5"
              strokeDasharray="6 5"
            />
            {/* Map pins */}
            {[[255, 205, 'DEL'], [360, 130, 'ASR'], [440, 72, 'VNS']].map(([x, y, code]) => (
              <g key={code}>
                <circle cx={x} cy={y} r="9" fill="#18181d" stroke="#d6b656" strokeWidth="2" />
                <circle cx={x} cy={y} r="3.2" fill="#ecd27a" />
                <rect x={x - 20} y={y + 13} width="40" height="16" rx="2" fill="#18181d" stroke="#34343c" />
                <text x={x} y={y + 24} textAnchor="middle" fill="#f5f5f5" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  {code}
                </text>
              </g>
            ))}

            {/* Voice concentric mic rings */}
            <circle cx="142" cy="135" r="76" fill="none" stroke="rgba(214,182,86,0.16)" strokeWidth="1.5" />
            <circle cx="142" cy="135" r="56" fill="none" stroke="rgba(214,182,86,0.28)" strokeWidth="1.5" />
            <circle cx="142" cy="135" r="38" fill="#17171c" stroke="#d6b656" strokeWidth="2" />
            {/* Microphone glyph */}
            <rect x="134" y="116" width="16" height="26" rx="8" fill="#d6b656" />
            <path d="M 126 134 C 126 146, 158 146, 158 134" fill="none" stroke="#f5f5f5" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="142" y1="146" x2="142" y2="155" stroke="#f5f5f5" strokeWidth="2.5" />
            <line x1="133" y1="155" x2="151" y2="155" stroke="#f5f5f5" strokeWidth="2.5" strokeLinecap="round" />

            {/* Sound waveform bars */}
            {[
              [48, 12], [58, 26], [68, 18], [78, 36], [88, 22],
              [196, 22], [206, 38], [216, 18], [226, 28], [236, 14],
            ].map(([x, h], idx) => (
              <rect
                key={idx}
                className="proj-art__wave"
                x={x}
                y={135 - h / 2}
                width="4"
                height={h}
                rx="2"
                fill="#d6b656"
                fillOpacity={0.55 + (idx % 3) * 0.15}
                style={{ animationDelay: `${idx * 90}ms` }}
              />
            ))}

            {/* Floating mini itinerary card */}
            <rect x="274" y="176" width="174" height="66" fill="#141418" stroke="#3c3c46" strokeWidth="1.5" />
            <rect x="274" y="176" width="174" height="4" fill="#d6b656" />
            <text x="288" y="201" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="Poppins, sans-serif">
              Live Voice Itinerary
            </text>
            <text x="288" y="218" fill="#a8aab2" fontSize="9" fontFamily="JetBrains Mono, monospace">
              7 Agent Tools · STT + TTS
            </text>
            <text x="288" y="232" fill="#d6b656" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              ● FASTAPI + REACT 19
            </text>
          </g>
        )}

        {theme === 'climate' && (
          <g>
            <ellipse cx="320" cy="110" rx="150" ry="100" fill="rgba(94,180,224,0.10)" />
            {/* Main dashboard window */}
            <rect x="28" y="28" width="424" height="214" fill="#141418" stroke="#353540" strokeWidth="1.5" />
            <rect x="28" y="28" width="424" height="26" fill="#1b1b21" />
            <circle cx="44" cy="41" r="3.5" fill="#d6b656" />
            <text x="58" y="45" fill="#c6c8d0" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              REGIONAL CLIMATE XAI · 48-CLASS XGBOOST
            </text>
            <text x="436" y="45" textAnchor="end" fill="#6cc7e8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              +1.8°C
            </text>

            {/* 24h Trend Line Chart */}
            <rect x="46" y="70" width="222" height="150" fill="#0d0d11" stroke="#282830" />
            <line x1="60" y1="112" x2="254" y2="112" stroke="#202028" strokeDasharray="3 3" />
            <line x1="60" y1="146" x2="254" y2="146" stroke="#202028" strokeDasharray="3 3" />
            <line x1="60" y1="180" x2="254" y2="180" stroke="#202028" strokeDasharray="3 3" />
            <path
              d="M 60 185 L 92 170 L 124 148 L 156 154 L 188 122 L 220 105 L 252 88 L 252 204 L 60 204 Z"
              fill="rgba(108,199,232,0.14)"
            />
            <polyline
              points="60,185 92,170 124,148 156,154 188,122 220,105 252,88"
              fill="none"
              stroke="#6cc7e8"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {[[60, 185], [124, 148], [188, 122], [252, 88]].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="3.5" fill="#d6b656" stroke="#0d0d11" strokeWidth="1.5" />
            ))}
            <text x="60" y="90" fill="#9a9ca4" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              24H OPEN-METEO TREND
            </text>

            {/* TreeSHAP diverging bars panel */}
            <rect x="284" y="70" width="150" height="150" fill="#0d0d11" stroke="#282830" />
            <text x="296" y="90" fill="#d6b656" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              TREESHAP IMPACT
            </text>
            <line x1="364" y1="100" x2="364" y2="206" stroke="#3a3a44" strokeWidth="1" />
            {[
              ['CO₂', 112, 48, true],
              ['HEAT', 136, 36, true],
              ['WIND', 160, -28, false],
              ['CLOUD', 184, -18, false],
            ].map(([name, y, w, pos]) => (
              <g key={name}>
                <text x="296" y={y + 8} fill="#b8bac2" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  {name}
                </text>
                <rect
                  x={pos ? 364 : 364 + w}
                  y={y}
                  width={Math.abs(w)}
                  height="10"
                  fill={pos ? '#d6b656' : '#6cc7e8'}
                />
              </g>
            ))}
          </g>
        )}

        {theme === 'waste' && (
          <g>
            <ellipse cx="240" cy="120" rx="180" ry="95" fill="rgba(116,204,154,0.09)" />
            {/* 4 classification boxes */}
            {[
              [42, 34, 'E-WASTE', '#d6b656', '⚡'],
              [148, 34, 'METAL', '#aeb4be', '⬢'],
              [254, 34, 'ORGANIC', '#74cc9a', '✿'],
              [360, 34, 'PLASTIC', '#6cc7e8', '◈'],
            ].map(([x, y, labelTxt, color, glyph]) => (
              <g key={labelTxt}>
                <rect x={x} y={y} width="90" height="106" fill="#141418" stroke="#32323c" strokeWidth="1.5" />
                {/* Corner scanner brackets */}
                <path d={`M ${x + 8} ${y + 18} V ${y + 8} H ${x + 18}`} fill="none" stroke={color} strokeWidth="2" />
                <path d={`M ${x + 82} ${y + 18} V ${y + 8} H ${x + 72}`} fill="none" stroke={color} strokeWidth="2" />
                <circle cx={x + 45} cy={y + 52} r="20" fill="#1c1c23" stroke={color} strokeWidth="1.5" />
                <text x={x + 45} y={y + 59} textAnchor="middle" fill={color} fontSize="18" fontFamily="sans-serif">
                  {glyph}
                </text>
                <text x={x + 45} y={y + 92} textAnchor="middle" fill="#f5f5f5" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">
                  {labelTxt}
                </text>
              </g>
            ))}

            {/* Dual model comparison bars */}
            <rect x="42" y="160" width="408" height="78" fill="#141418" stroke="#32323c" strokeWidth="1.5" />
            <text x="60" y="182" fill="#d6b656" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              DUAL-MODEL INFERENCE · 1,473 TEST IMAGES
            </text>
            <text x="60" y="204" fill="#f5f5f5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              ResNet50
            </text>
            <rect x="132" y="195" width="250" height="10" fill="#23232b" />
            <rect x="132" y="195" width="240" height="10" fill="#74cc9a" />
            <text x="432" y="204" textAnchor="end" fill="#74cc9a" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              95.99%
            </text>

            <text x="60" y="226" fill="#f5f5f5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              ViT-B/16
            </text>
            <rect x="132" y="217" width="250" height="10" fill="#23232b" />
            <rect x="132" y="217" width="236" height="10" fill="#d6b656" />
            <text x="432" y="226" textAnchor="end" fill="#d6b656" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              95.18%
            </text>
          </g>
        )}

        {theme === 'quickdesk' && (
          <g>
            <ellipse cx="240" cy="135" rx="190" ry="100" fill="rgba(214,182,86,0.08)" />
            {/* Kanban frame */}
            <rect x="28" y="28" width="424" height="214" fill="#141418" stroke="#353540" strokeWidth="1.5" />
            <rect x="28" y="28" width="424" height="28" fill="#1b1b22" />
            <text x="46" y="46" fill="#f5f5f5" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
              QUICKDESK · ISSUE BOARD
            </text>
            <rect x="378" y="35" width="58" height="14" rx="2" fill="#d6b656" />
            <text x="407" y="45" textAnchor="middle" fill="#000" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              MERN
            </text>

            {[
              [44, 'OPEN', '#e5a84d', 2],
              [178, 'IN PROGRESS', '#6cc7e8', 2],
              [312, 'RESOLVED', '#74cc9a', 1],
            ].map(([x, col, accent, count]) => (
              <g key={col}>
                <rect x={x} y="70" width="122" height="156" fill="#0d0d11" stroke="#26262f" />
                <circle cx={x + 12} cy="85" r="3.5" fill={accent} />
                <text x={x + 22} y="88" fill="#c6c8d0" fontSize="8.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
                  {col}
                </text>
                {Array.from({ length: count }).map((_, i) => (
                  <g key={i}>
                    <rect x={x + 10} y={102 + i * 54} width="102" height="44" fill="#17171d" stroke="#32323c" />
                    <rect x={x + 10} y={102 + i * 54} width="4" height="44" fill={accent} />
                    <rect x={x + 22} y={114 + i * 54} width="64" height="6" rx="1" fill="#e5e6ea" fillOpacity="0.82" />
                    <rect x={x + 22} y={126 + i * 54} width="44" height="5" rx="1" fill="#777a84" />
                    <circle cx={x + 98} cy={132 + i * 54} r="6" fill="#282832" stroke="#52525e" />
                  </g>
                ))}
              </g>
            ))}
          </g>
        )}

        {theme === 'security' && (
          <g>
            <ellipse cx="145" cy="135" rx="125" ry="95" fill="rgba(214,182,86,0.10)" />
            {/* Security Shield */}
            <path
              d="M 140 52 L 208 78 V 136 C 208 178, 178 205, 140 220 C 102 205, 72 178, 72 136 V 78 Z"
              fill="#141418"
              stroke="#d6b656"
              strokeWidth="2.5"
            />
            <path
              d="M 140 68 L 192 88 V 134 C 192 167, 169 188, 140 201 C 111 188, 88 167, 88 134 V 88 Z"
              fill="#0d0d11"
              stroke="#34343f"
              strokeWidth="1"
            />
            <path
              d="M 118 135 L 134 151 L 166 116"
              fill="none"
              stroke="#d6b656"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Header Audit Checklist Card */}
            <rect x="240" y="44" width="212" height="182" fill="#141418" stroke="#353540" strokeWidth="1.5" />
            <text x="256" y="70" fill="#d6b656" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              SECURITY HEADER AUDIT
            </text>
            {[
              ['Strict-Transport-Sec', 'PASS', '#74cc9a', 96],
              ['Content-Security-Pol', 'WARN', '#d6b656', 124],
              ['Cookie HttpOnly/Same', 'PASS', '#74cc9a', 152],
              ['CORS Origin Check', 'PASS', '#74cc9a', 180],
            ].map(([name, status, col, y]) => (
              <g key={name}>
                <text x="256" y={y + 6} fill="#c8cad2" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  {name}
                </text>
                <rect x="394" y={y - 5} width="44" height="16" rx="2" fill="#0d0d11" stroke={col} />
                <text x="416" y={y + 6} textAnchor="middle" fill={col} fontSize="7.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  {status}
                </text>
              </g>
            ))}
            <text x="256" y="212" fill="#8b8e98" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              Pydantic v2 · Injection Shield
            </text>
          </g>
        )}

        {theme === 'collab' && (
          <g>
            <ellipse cx="260" cy="135" rx="180" ry="95" fill="rgba(108,199,232,0.09)" />
            {/* Document window */}
            <rect x="36" y="30" width="408" height="210" fill="#141418" stroke="#353540" strokeWidth="1.5" />
            <rect x="36" y="30" width="408" height="30" fill="#1b1b22" />
            <text x="54" y="49" fill="#f5f5f5" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
              LIVE DOC · YJS CRDT SYNC
            </text>
            {/* Collaborator pills */}
            <circle cx="384" cy="45" r="7" fill="#d6b656" />
            <circle cx="398" cy="45" r="7" fill="#6cc7e8" stroke="#1b1b22" strokeWidth="1.5" />
            <rect x="410" y="38" width="22" height="14" rx="2" fill="#74cc9a" />
            <text x="421" y="48" textAnchor="middle" fill="#000" fontSize="7" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              ON
            </text>

            {/* Editor lines */}
            <rect x="64" y="84" width="180" height="12" rx="1" fill="#f5f5f5" fillOpacity="0.9" />
            <rect x="64" y="110" width="250" height="7" rx="1" fill="#6d707a" />
            <rect x="64" y="126" width="220" height="7" rx="1" fill="#6d707a" />
            <rect x="64" y="142" width="136" height="7" rx="1" fill="rgba(214,182,86,0.45)" />
            <rect x="64" y="168" width="265" height="7" rx="1" fill="#52555f" />
            <rect x="64" y="184" width="196" height="7" rx="1" fill="#52555f" />

            {/* Cursor 1 (gold) */}
            <polygon points="204,136 204,160 212,154 222,154" fill="#d6b656" />
            <rect x="218" y="156" width="44" height="16" rx="2" fill="#d6b656" />
            <text x="240" y="167" textAnchor="middle" fill="#000" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Prince
            </text>

            {/* Cursor 2 (blue) */}
            <polygon points="318,98 318,122 326,116 336,116" fill="#6cc7e8" />
            <rect x="332" y="118" width="42" height="16" rx="2" fill="#6cc7e8" />
            <text x="353" y="129" textAnchor="middle" fill="#000" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Team
            </text>
          </g>
        )}
      </svg>
    </div>
  )
}

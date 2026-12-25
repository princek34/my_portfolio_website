import { useId } from 'react'

/**
 * Clean inline SVG system architecture diagrams grounded in actual repo layouts.
 * Uses React useId() so every SVG instance owns a unique arrow marker ID.
 */
const BASE_PROPS = {
  role: 'img',
  preserveAspectRatio: 'xMidYMid meet',
  style: { width: '100%', height: '100%', display: 'block' },
}

function Node({ x, y, w, h, title, sub, accent = false }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="6"
        fill={accent ? 'rgba(122, 168, 220, 0.10)' : '#14161b'}
        stroke={accent ? 'rgba(122, 168, 220, 0.5)' : 'rgba(255, 255, 255, 0.14)'}
        strokeWidth="1"
      />
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 4 : y + h / 2 + 4}
        textAnchor="middle"
        fill="#f2f3f5"
        fontSize="11.5"
        fontWeight="600"
        fontFamily="Inter, system-ui, sans-serif"
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 12}
          textAnchor="middle"
          fill="#8b92a0"
          fontSize="9.2"
          fontFamily="JetBrains Mono, monospace"
        >
          {sub}
        </text>
      )}
    </g>
  )
}

function Arrow({ markerId, x1, y1, x2, y2, label, lx, ly, dashed = false }) {
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="rgba(176, 182, 194, 0.48)"
        strokeWidth="1.2"
        strokeDasharray={dashed ? '4 3' : undefined}
        markerEnd={`url(#${markerId})`}
      />
      {label && (
        <text
          x={lx ?? (x1 + x2) / 2}
          y={ly ?? (y1 + y2) / 2 - 6}
          textAnchor="middle"
          fill="#7aa8dc"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
        >
          {label}
        </text>
      )}
    </g>
  )
}

export default function ArchitectureDiagram({ diagramKey, title }) {
  const reactId = useId()
  const markerId = `arch-arrow-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const label = title ? `System architecture diagram for ${title}` : 'System architecture diagram'

  return (
    <svg viewBox="0 0 640 220" aria-label={label} {...BASE_PROPS}>
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(176, 182, 194, 0.65)" />
        </marker>
      </defs>

      <rect width="640" height="220" fill="#0f1115" />

      {diagramKey === 'voyager' && (
        <>
          <Node x={24} y={76} w={118} h={64} title="React UI" sub="voice + cards" />
          <Arrow markerId={markerId} x1={142} y1={108} x2={184} y2={108} label="WS / REST" />
          <Node x={186} y={36} w={138} h={58} title="FastAPI v1" sub="endpoints + auth" accent />
          <Node x={186} y={120} w={138} h={58} title="voice_ws.py" sub="stream + turns" accent />
          <Arrow markerId={markerId} x1={324} y1={65} x2={364} y2={88} />
          <Arrow markerId={markerId} x1={324} y1={149} x2={364} y2={122} />
          <Node x={366} y={72} w={120} h={68} title="Orchestrator" sub="services + repos" />
          <Arrow markerId={markerId} x1={486} y1={90} x2={516} y2={58} />
          <Arrow markerId={markerId} x1={486} y1={122} x2={516} y2={156} />
          <Node x={518} y={28} w={100} h={56} title="LLM Factory" sub="gemini|mock" />
          <Node x={518} y={128} w={100} h={56} title="8 Tools" sub="flight|wx|rag" />
          <text x={320} y={202} textAnchor="middle" fill="#6f7684" fontSize="9" fontFamily="JetBrains Mono, monospace">
            verified: 21 pytest files · models/ · schemas/ · repositories/ · Dockerfile
          </text>
        </>
      )}

      {diagramKey === 'roxiler' && (
        <>
          <Node x={22} y={36} w={116} h={42} title="Admin Portal" sub="stats + CRUD" />
          <Node x={22} y={90} w={116} h={42} title="User Portal" sub="rate 1-5 stars" />
          <Node x={22} y={144} w={116} h={42} title="Owner Portal" sub="store ratings" />
          <Arrow markerId={markerId} x1={138} y1={57} x2={182} y2={98} />
          <Arrow markerId={markerId} x1={138} y1={111} x2={182} y2={111} label="JWT" />
          <Arrow markerId={markerId} x1={138} y1={165} x2={182} y2={124} />
          <Node x={184} y={64} w={132} h={94} title="Express API" sub="auth + error mw" accent />
          <Arrow markerId={markerId} x1={316} y1={111} x2={358} y2={111} label="validate" />
          <Node x={360} y={64} w={122} h={94} title="Controllers" sub="4 modules + RBAC" />
          <Arrow markerId={markerId} x1={482} y1={111} x2={516} y2={111} label="ORM" />
          <Node x={518} y={56} w={102} h={110} title="Sequelize" sub="MySQL / PG" />
          <text x={320} y={204} textAnchor="middle" fill="#6f7684" fontSize="9" fontFamily="JetBrains Mono, monospace">
            models: User · Store · Rating · utils/seed.js · utils/testApi.js
          </text>
        </>
      )}

      {diagramKey === 'climate' && (
        <>
          <Node x={24} y={76} w={118} h={64} title="React 18 UI" sub="24h trends + XAI" />
          <Arrow markerId={markerId} x1={142} y1={108} x2={182} y2={108} label="/api/*" />
          <Node x={184} y={68} w={132} h={80} title="Flask API" sub="3 blueprints" accent />
          <Arrow markerId={markerId} x1={316} y1={86} x2={360} y2={58} />
          <Arrow markerId={markerId} x1={316} y1={108} x2={360} y2={108} />
          <Arrow markerId={markerId} x1={316} y1={130} x2={360} y2={158} />
          <Node x={362} y={28} w={132} h={46} title="XGBoost (48-cls)" sub="30 features" />
          <Node x={362} y={85} w={132} h={46} title="Calibration" sub="physics-guided" />
          <Node x={362} y={142} w={132} h={46} title="TreeSHAP" sub="shap_service.py" />
          <Arrow markerId={markerId} x1={494} y1={51} x2={520} y2={88} dashed />
          <Arrow markerId={markerId} x1={494} y1={165} x2={520} y2={128} dashed />
          <Node x={522} y={68} w={98} h={80} title="SQLite" sub="Open-Meteo cache" />
          <text x={320} y={206} textAnchor="middle" fill="#6f7684" fontSize="9" fontFamily="JetBrains Mono, monospace">
            routes/prediction.py · model_info.py · regions.py · region_weather.db
          </text>
        </>
      )}

      {diagramKey === 'waste' && (
        <>
          <Node x={22} y={76} w={118} h={64} title="React 19" sub="upload + Recharts" />
          <Arrow markerId={markerId} x1={140} y1={108} x2={182} y2={108} label="<=5 MB" />
          <Node x={184} y={68} w={134} h={80} title="Express 5 API" sub="Multer + proxy" accent />
          <Arrow markerId={markerId} x1={251} y1={148} x2={251} y2={170} />
          <Node x={184} y={170} w={134} h={34} title="MongoDB Atlas" sub="" />
          <Arrow markerId={markerId} x1={318} y1={108} x2={364} y2={108} label="POST /predict" />
          <Node x={366} y={68} w={122} h={80} title="FastAPI ML" sub="PyTorch :8000" accent />
          <Arrow markerId={markerId} x1={488} y1={90} x2={518} y2={62} />
          <Arrow markerId={markerId} x1={488} y1={126} x2={518} y2={154} />
          <Node x={520} y={32} w={98} h={56} title="ResNet50" sub="95.99% acc" />
          <Node x={520} y={128} w={98} h={56} title="ViT-B/16" sub="95.18% acc" />
        </>
      )}

      {diagramKey === 'aivi' && (
        <>
          <Node x={24} y={38} w={132} h={56} title="Resume / PDF" sub="untrusted input" />
          <Arrow markerId={markerId} x1={156} y1={66} x2={196} y2={66} label="gate" />
          <Node x={198} y={38} w={146} h={56} title="Preprocessor" sub="OCR + inj. scan" accent />
          <Arrow markerId={markerId} x1={344} y1={66} x2={384} y2={66} />
          <Node x={386} y={38} w={122} h={56} title="Matcher API" sub="Gemini|fallback" />
          <Arrow markerId={markerId} x1={508} y1={66} x2={530} y2={66} />
          <Node x={532} y={38} w={86} h={56} title="Pydantic" sub="JSON v2" />

          <Node x={24} y={124} w={132} h={56} title="Target URL" sub="non-destructive" />
          <Arrow markerId={markerId} x1={156} y1={152} x2={196} y2={152} label="probe" />
          <Node x={198} y={124} w={146} h={56} title="HTTP Scanner" sub="CSP|CORS|Cookie" accent />
          <Arrow markerId={markerId} x1={344} y1={152} x2={384} y2={152} />
          <Node x={386} y={124} w={122} h={56} title="AI Analyzer" sub="risk debrief" />
          <Arrow markerId={markerId} x1={508} y1={152} x2={530} y2={152} />
          <Node x={532} y={124} w={86} h={56} title="Reports" sub="MD|JSON" />
          <text x={320} y={204} textAnchor="middle" fill="#6f7684" fontSize="9" fontFamily="JetBrains Mono, monospace">
            tests/test_aivi_campus.py · tests/test_hack_my_website.py · run_suite.py
          </text>
        </>
      )}

      {diagramKey === 'quickdesk' && (
        <>
          <Node x={24} y={76} w={124} h={64} title="React SPA" sub="Admin|Agent|User" />
          <Arrow markerId={markerId} x1={148} y1={108} x2={190} y2={108} label="Axios + JWT" />
          <Node x={192} y={64} w={142} h={88} title="Express Routes" sub="auth + role mw" accent />
          <Arrow markerId={markerId} x1={334} y1={108} x2={376} y2={108} />
          <Node x={378} y={64} w={122} h={88} title="Controllers" sub="ticket + admin" />
          <Arrow markerId={markerId} x1={500} y1={108} x2={528} y2={108} />
          <Node x={530} y={64} w={90} h={88} title="MongoDB" sub="Mongoose" />
          <text x={320} y={200} textAnchor="middle" fill="#6f7684" fontSize="9" fontFamily="JetBrains Mono, monospace">
            queues: AllTickets · MyTickets · UnassignedTickets · PrivateRoute.jsx
          </text>
        </>
      )}
    </svg>
  )
}

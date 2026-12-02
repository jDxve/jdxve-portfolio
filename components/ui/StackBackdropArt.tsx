"use client";

type BackdropVariant = "mobile" | "backend" | "web" | "devops";

interface StackBackdropArtProps {
  variant: BackdropVariant;
}

export default function StackBackdropArt({ variant }: StackBackdropArtProps) {
  if (variant === "mobile") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        {/* Subtle right-side 16px mobile UI layout blueprint grid */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(17,17,17,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.06) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(ellipse 75% 80% at 95% 80%, black 15%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 80% at 95% 80%, black 15%, transparent 75%)",
          }}
        />

        {/* Vertical Swiss margin signature */}
        <span className="hidden sm:block absolute left-3 bottom-24 font-mono text-[8.5px] font-semibold tracking-[0.26em] uppercase text-ink/35 [writing-mode:vertical-rl] rotate-180">
          — MOBILE ARCH
        </span>

        {/* Precision Smartphone Chassis + Exploded UI Component Blueprint */}
        <svg
          viewBox="0 0 260 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute -right-10 -bottom-12 w-[205px] xl:w-[245px] h-auto transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:-translate-x-1"
        >
          {/* Outer blueprint dimension ticks */}
          <line
            x1="44"
            y1="26"
            x2="216"
            y2="26"
            stroke="#111111"
            strokeOpacity="0.14"
            strokeWidth="0.75"
            strokeDasharray="3 3"
          />
          <line
            x1="44"
            y1="21"
            x2="44"
            y2="31"
            stroke="#111111"
            strokeOpacity="0.22"
            strokeWidth="0.75"
          />
          <line
            x1="216"
            y1="21"
            x2="216"
            y2="31"
            stroke="#111111"
            strokeOpacity="0.22"
            strokeWidth="0.75"
          />

          {/* Outer sleek phone body */}
          <rect
            x="44"
            y="40"
            width="172"
            height="312"
            rx="28"
            fill="#111111"
            fillOpacity="0.025"
            stroke="#111111"
            strokeOpacity="0.18"
            strokeWidth="1.25"
          />
          {/* Inner bezel screen boundary */}
          <rect
            x="53"
            y="50"
            width="154"
            height="292"
            rx="20"
            stroke="#111111"
            strokeOpacity="0.1"
            strokeWidth="0.9"
          />
          {/* Dynamic island / speaker pill */}
          <rect
            x="108"
            y="60"
            width="44"
            height="8"
            rx="4"
            fill="#111111"
            fillOpacity="0.14"
          />

          {/* Exploded UI Header Card inside device */}
          <rect
            x="66"
            y="84"
            width="128"
            height="46"
            rx="10"
            fill="#ffffff"
            fillOpacity="0.75"
            stroke="#111111"
            strokeOpacity="0.14"
            strokeWidth="0.9"
          />
          <circle cx="84" cy="107" r="9" fill="#d91e18" fillOpacity="0.14" stroke="#d91e18" strokeOpacity="0.55" strokeWidth="1" />
          <line x1="102" y1="101" x2="176" y2="101" stroke="#111111" strokeOpacity="0.2" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="102" y1="112" x2="152" y2="112" stroke="#111111" strokeOpacity="0.1" strokeWidth="2" strokeLinecap="round" />

          {/* Split Cross-Platform Layer Cards (Flutter / KMP) */}
          <rect
            x="66"
            y="142"
            width="60"
            height="72"
            rx="10"
            fill="#111111"
            fillOpacity="0.03"
            stroke="#111111"
            strokeOpacity="0.14"
            strokeWidth="0.9"
          />
          <rect
            x="134"
            y="142"
            width="60"
            height="72"
            rx="10"
            fill="#d91e18"
            fillOpacity="0.05"
            stroke="#d91e18"
            strokeOpacity="0.3"
            strokeWidth="0.9"
          />
          {/* Touch / gesture concentric ripple on right card */}
          <circle cx="164" cy="178" r="18" stroke="#d91e18" strokeOpacity="0.24" strokeWidth="0.8" strokeDasharray="2 2" />
          <circle cx="164" cy="178" r="10" stroke="#d91e18" strokeOpacity="0.4" strokeWidth="0.9" />
          <circle cx="164" cy="178" r="3" fill="#d91e18" fillOpacity="0.65" />

          {/* Widget tree wireframe nodes on left card */}
          <rect x="78" y="156" width="36" height="8" rx="2" stroke="#111111" strokeOpacity="0.2" strokeWidth="0.85" />
          <line x1="96" y1="164" x2="96" y2="176" stroke="#111111" strokeOpacity="0.16" strokeWidth="0.85" />
          <line x1="82" y1="176" x2="110" y2="176" stroke="#111111" strokeOpacity="0.16" strokeWidth="0.85" />
          <rect x="76" y="182" width="14" height="14" rx="3" stroke="#111111" strokeOpacity="0.18" strokeWidth="0.85" />
          <rect x="102" y="182" width="14" height="14" rx="3" stroke="#111111" strokeOpacity="0.18" strokeWidth="0.85" />

          {/* Bottom Offline SQLite Storage Bar */}
          <rect
            x="66"
            y="226"
            width="128"
            height="34"
            rx="8"
            stroke="#111111"
            strokeOpacity="0.13"
            strokeWidth="0.9"
            strokeDasharray="3 3"
          />
          <line x1="80" y1="243" x2="162" y2="243" stroke="#111111" strokeOpacity="0.16" strokeWidth="2" strokeLinecap="round" />
          <circle cx="178" cy="243" r="3" fill="#111111" fillOpacity="0.22" />

          {/* Home gesture bar */}
          <rect x="104" y="324" width="52" height="3.5" rx="1.75" fill="#111111" fillOpacity="0.2" />

          {/* Registration crosshairs */}
          <path d="M24 140H34M29 135V145" stroke="#d91e18" strokeOpacity="0.45" strokeWidth="1" />
          <path d="M24 260H34M29 255V265" stroke="#111111" strokeOpacity="0.22" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (variant === "backend") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        {/* Subtle depth lighting across crimson panel */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 85% 90%, rgba(255,255,255,0.14) 0%, rgba(217,30,24,0) 55%), linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(0,0,0,0.14) 100%)",
          }}
        />

        {/* Sculptural Isometric Database Cylinders & API Server Stack rising bottom-right */}
        <svg
          viewBox="0 0 280 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute -right-10 -bottom-8 w-[215px] xl:w-[258px] h-auto transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03]"
        >
          {/* Vertical API Pipeline Conduits */}
          <path
            d="M158 34V162M158 76H226V140M116 112H158M158 140H210"
            stroke="#ffffff"
            strokeOpacity="0.28"
            strokeWidth="1.1"
          />
          <path
            d="M192 22V104"
            stroke="#ffffff"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="3 4"
          />

          {/* Top API Route Node Cluster (REST / JWT / NestJS) */}
          <circle cx="158" cy="34" r="6" fill="#ffffff" fillOpacity="0.22" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.2" />
          <circle cx="158" cy="34" r="2" fill="#ffffff" />
          <circle cx="226" cy="76" r="4.5" fill="#ffffff" fillOpacity="0.18" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1" />
          <circle cx="116" cy="112" r="4" fill="#ffffff" fillOpacity="0.18" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1" />

          {/* Isometric API Gateway Prism */}
          <path
            d="M158 122L224 156L158 190L92 156L158 122Z"
            fill="#ffffff"
            fillOpacity="0.16"
            stroke="#ffffff"
            strokeOpacity="0.48"
            strokeWidth="1.2"
          />
          <path
            d="M92 156V182L158 216V190L92 156Z"
            fill="#ffffff"
            fillOpacity="0.08"
            stroke="#ffffff"
            strokeOpacity="0.32"
            strokeWidth="1"
          />
          <path
            d="M224 156V182L158 216V190L224 156Z"
            fill="#ffffff"
            fillOpacity="0.22"
            stroke="#ffffff"
            strokeOpacity="0.42"
            strokeWidth="1"
          />

          {/* Stacked Sculptural Relational Database Vault Cylinders (PostgreSQL / MySQL) */}
          {/* Top Cylinder */}
          <ellipse
            cx="158"
            cy="244"
            rx="78"
            ry="26"
            fill="#ffffff"
            fillOpacity="0.16"
            stroke="#ffffff"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <path
            d="M80 244V286C80 300.36 114.92 312 158 312C201.08 312 236 300.36 236 286V244"
            fill="#ffffff"
            fillOpacity="0.1"
            stroke="#ffffff"
            strokeOpacity="0.38"
            strokeWidth="1.2"
          />
          {/* Inner data-ring accent */}
          <ellipse
            cx="158"
            cy="244"
            rx="46"
            ry="14"
            stroke="#ffffff"
            strokeOpacity="0.28"
            strokeWidth="0.9"
            strokeDasharray="4 3"
          />

          {/* Middle Cylinder */}
          <path
            d="M80 294V336C80 350.36 114.92 362 158 362C201.08 362 236 350.36 236 336V294"
            fill="#ffffff"
            fillOpacity="0.13"
            stroke="#ffffff"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
          <path
            d="M80 315C80 329.36 114.92 341 158 341C201.08 341 236 329.36 236 315"
            stroke="#ffffff"
            strokeOpacity="0.2"
            strokeWidth="0.9"
            strokeDasharray="3 3"
          />

          {/* Bottom Foundation Cylinder */}
          <path
            d="M80 344V392C80 406.36 114.92 418 158 418C201.08 418 236 406.36 236 392V344"
            fill="#ffffff"
            fillOpacity="0.18"
            stroke="#ffffff"
            strokeOpacity="0.32"
            strokeWidth="1.2"
          />

          {/* Architectural Server Status LEDs */}
          <circle cx="104" cy="272" r="2.2" fill="#ffffff" fillOpacity="0.7" />
          <circle cx="114" cy="276" r="2.2" fill="#ffffff" fillOpacity="0.45" />
          <circle cx="104" cy="322" r="2.2" fill="#ffffff" fillOpacity="0.7" />
          <circle cx="114" cy="326" r="2.2" fill="#ffffff" fillOpacity="0.45" />
          <circle cx="104" cy="372" r="2.2" fill="#ffffff" fillOpacity="0.7" />

          {/* Architectural crosshairs */}
          <path d="M52 214H62M57 209V219" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1" />
          <path d="M188 94H198M193 89V99" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (variant === "web") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        {/* Subtle DOM / Web viewport hairline grid fading down the right edge */}
        <div
          className="absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(17,17,17,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.055) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            maskImage:
              "radial-gradient(ellipse 75% 75% at 95% 25%, black 10%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 75% at 95% 25%, black 10%, transparent 72%)",
          }}
        />

        {/* Signature Upper-Right Crimson Circular Portal with Global Network Meridian Globe & Realtime Arcs */}
        <svg
          viewBox="0 0 280 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute -top-20 -right-20 w-[215px] xl:w-[250px] h-[215px] xl:h-[250px] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:rotate-3"
        >
          <defs>
            <clipPath id="web-crimson-portal">
              <circle cx="152" cy="128" r="106" />
            </clipPath>
          </defs>

          {/* Outer subtle orbital ring beyond the crimson circle */}
          <circle
            cx="152"
            cy="128"
            r="122"
            stroke="#111111"
            strokeOpacity="0.12"
            strokeWidth="0.9"
            strokeDasharray="3 5"
          />
          <circle cx="48" cy="192" r="3" fill="#d91e18" fillOpacity="0.6" />

          {/* Bold Crimson Circle Base */}
          <circle cx="152" cy="128" r="106" fill="#d91e18" />

          {/* Clipped Global Network Meridian + WebSocket Arcs + Map Nodes inside Crimson Portal */}
          <g clipPath="url(#web-crimson-portal)">
            {/* Subtle dark inner shading for sculptural depth */}
            <circle cx="182" cy="96" r="110" fill="#000000" fillOpacity="0.14" />

            {/* Latitude parallels */}
            <ellipse cx="152" cy="128" rx="106" ry="30" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1" />
            <ellipse cx="152" cy="128" rx="106" ry="64" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="0.9" />
            <line x1="46" y1="128" x2="258" y2="128" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="0.9" />

            {/* Longitude meridians */}
            <ellipse cx="152" cy="128" rx="34" ry="106" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1" />
            <ellipse cx="152" cy="128" rx="70" ry="106" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="0.9" />
            <line x1="152" y1="22" x2="152" y2="234" stroke="#ffffff" strokeOpacity="0.24" strokeWidth="0.9" />

            {/* Live WebSocket / API Integration Arcs */}
            <path
              d="M78 158C108 112 162 96 218 118"
              stroke="#ffffff"
              strokeOpacity="0.78"
              strokeWidth="1.4"
              strokeDasharray="4 3"
            />
            <path
              d="M104 196C136 164 176 154 226 174"
              stroke="#ffffff"
              strokeOpacity="0.52"
              strokeWidth="1.1"
            />

            {/* Realtime Broadcast & Map Pin Nodes */}
            <circle cx="118" cy="124" r="9" stroke="#ffffff" strokeOpacity="0.42" strokeWidth="0.9" />
            <circle cx="118" cy="124" r="3.5" fill="#ffffff" />
            <circle cx="184" cy="112" r="3" fill="#ffffff" fillOpacity="0.9" />
            <circle cx="148" cy="168" r="2.8" fill="#ffffff" fillOpacity="0.8" />
          </g>
        </svg>

        {/* Minimal Browser Frame Blueprint Anchor at Bottom-Right */}
        <svg
          viewBox="0 0 180 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute -right-6 bottom-12 w-[155px] h-auto opacity-85 transition-transform duration-700 ease-out group-hover:-translate-x-1.5"
        >
          <rect
            x="8"
            y="8"
            width="164"
            height="104"
            rx="6"
            stroke="#111111"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <line x1="8" y1="26" x2="172" y2="26" stroke="#111111" strokeOpacity="0.12" strokeWidth="0.9" />
          <circle cx="20" cy="17" r="2.2" fill="#d91e18" fillOpacity="0.5" />
          <circle cx="29" cy="17" r="2.2" fill="#111111" fillOpacity="0.2" />
          <circle cx="38" cy="17" r="2.2" fill="#111111" fillOpacity="0.2" />
          {/* DOM column wireframe */}
          <rect x="20" y="38" width="52" height="60" rx="3" stroke="#111111" strokeOpacity="0.1" strokeWidth="0.85" />
          <rect x="80" y="38" width="76" height="26" rx="3" fill="#111111" fillOpacity="0.035" stroke="#111111" strokeOpacity="0.11" strokeWidth="0.85" />
          <rect x="80" y="72" width="76" height="26" rx="3" stroke="#111111" strokeOpacity="0.1" strokeWidth="0.85" strokeDasharray="3 3" />
        </svg>
      </div>
    );
  }

  /* variant === "devops" */
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* Dramatic obsidian lighting + monochrome cloud horizon emergence */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 60% at 85% 88%, rgba(255,255,255,0.09) 0%, rgba(13,13,14,0) 65%), linear-gradient(180deg, #131315 0%, #0a0a0b 100%)",
        }}
      />

      {/* Monochrome Isometric Cloud Cluster & CI/CD Pipeline Architecture */}
      <svg
        viewBox="0 0 280 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -right-8 -bottom-6 w-[220px] xl:w-[265px] h-auto transition-transform duration-700 ease-out group-hover:-translate-y-2"
      >
        {/* Dramatic Arched Cloud Horizon Halo (echoing Col 4 inspo) */}
        <path
          d="M28 292C58 214 134 176 266 196"
          stroke="#ffffff"
          strokeOpacity="0.16"
          strokeWidth="1.1"
        />
        <path
          d="M52 308C82 238 148 206 266 222"
          stroke="#ffffff"
          strokeOpacity="0.08"
          strokeWidth="0.9"
          strokeDasharray="3 4"
        />

        {/* CI/CD Pipeline Branching Lines (GitHub Actions -> EC2 / S3 / OTA) */}
        <path
          d="M72 134H132L156 158H218"
          stroke="#ffffff"
          strokeOpacity="0.28"
          strokeWidth="1.1"
        />
        <path
          d="M108 134L132 110H202"
          stroke="#ffffff"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        {/* Live Production Crimson Deploy Beacon */}
        <circle cx="202" cy="110" r="10" fill="#d91e18" fillOpacity="0.22" />
        <circle cx="202" cy="110" r="4" fill="#d91e18" />
        <circle cx="72" cy="134" r="3" fill="#ffffff" fillOpacity="0.55" />
        <circle cx="132" cy="134" r="2.5" fill="#ffffff" fillOpacity="0.45" />

        {/* Isometric Container / AWS Server Cube 1 (Top Center) */}
        <g transform="translate(128, 178)">
          <path
            d="M44 0L88 22L44 44L0 22L44 0Z"
            fill="#ffffff"
            fillOpacity="0.14"
            stroke="#ffffff"
            strokeOpacity="0.45"
            strokeWidth="1.1"
          />
          <path
            d="M0 22V66L44 88V44L0 22Z"
            fill="#ffffff"
            fillOpacity="0.05"
            stroke="#ffffff"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <path
            d="M88 22V66L44 88V44L88 22Z"
            fill="#ffffff"
            fillOpacity="0.1"
            stroke="#ffffff"
            strokeOpacity="0.34"
            strokeWidth="1"
          />
        </g>

        {/* Isometric Container Cube 2 (Lower Left) */}
        <g transform="translate(68, 224)">
          <path
            d="M36 0L72 18L36 36L0 18L36 0Z"
            fill="#ffffff"
            fillOpacity="0.09"
            stroke="#ffffff"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
          <path
            d="M0 18V54L36 72V36L0 18Z"
            fill="#ffffff"
            fillOpacity="0.03"
            stroke="#ffffff"
            strokeOpacity="0.18"
            strokeWidth="0.9"
          />
          <path
            d="M72 18V54L36 72V36L72 18Z"
            fill="#ffffff"
            fillOpacity="0.07"
            stroke="#ffffff"
            strokeOpacity="0.22"
            strokeWidth="0.9"
          />
        </g>

        {/* Isometric Container Cube 3 (Lower Right) */}
        <g transform="translate(168, 232)">
          <path
            d="M38 0L76 19L38 38L0 19L38 0Z"
            fill="#ffffff"
            fillOpacity="0.11"
            stroke="#ffffff"
            strokeOpacity="0.34"
            strokeWidth="1"
          />
          <path
            d="M0 19V58L38 77V38L0 19Z"
            fill="#ffffff"
            fillOpacity="0.04"
            stroke="#ffffff"
            strokeOpacity="0.2"
            strokeWidth="0.9"
          />
          <path
            d="M76 19V58L38 77V38L76 19Z"
            fill="#ffffff"
            fillOpacity="0.08"
            stroke="#ffffff"
            strokeOpacity="0.25"
            strokeWidth="0.9"
          />
        </g>

        {/* Vertical telemetry spine dropping to bottom edge */}
        <line
          x1="172"
          y1="266"
          x2="172"
          y2="340"
          stroke="#ffffff"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <path d="M52 178H62M57 173V183" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1" />
      </svg>
    </div>
  );
}

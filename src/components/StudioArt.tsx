export function Currents() {
  return (
    <svg
      aria-hidden="true"
      className="currents"
      viewBox="0 0 1440 380"
      preserveAspectRatio="none"
    >
      {Array.from({ length: 26 }, (_, i) => (
        <path
          key={i}
          d={`M-40 ${115 + i * 10} C420 ${498 - i * 6} 625 ${142 + i * 9} 936 ${210 + i * 4} S1320 ${65 + i * 10} 1500 ${-25 + i * 8}`}
          fill="none"
          stroke="currentColor"
          strokeWidth=".9"
        />
      ))}
    </svg>
  );
}
export function StudioArt({ film = false }: { film?: boolean }) {
  const id = film ? "glass" : "code";
  return (
    <svg className="studioArt" aria-hidden="true" viewBox="0 0 520 210">
      <defs>
        <linearGradient id={id} x2="1" y2="1">
          <stop stopColor="#efffff" />
          <stop offset=".43" stopColor="#69d6ff" />
          <stop offset="1" stopColor="#0065bd" />
        </linearGradient>
        <linearGradient id={id + "ink"} x2=".25" y2="1">
          <stop stopColor="#3f67b8" />
          <stop offset=".5" stopColor="#121954" />
          <stop offset=".79" stopColor="#162460" />
          <stop offset="1" stopColor="#328cdf" />
        </linearGradient>
        <radialGradient id={id + "iris"} cx=".6" cy=".35" r=".7">
          <stop stopColor="#070e37" />
          <stop offset=".52" stopColor="#151b61" />
          <stop offset=".84" stopColor="#287bd1" />
          <stop offset="1" stopColor="#79edff" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="#55afe3" opacity=".46">
        {[128, 155, 190, 235].map((r) => (
          <ellipse
            key={r}
            cx="260"
            cy="131"
            rx={r}
            ry={r * 0.26}
            transform="rotate(-9 260 131)"
          />
        ))}
      </g>
      <ellipse
        cx="263"
        cy="178"
        rx="108"
        ry="9"
        fill="#1865bb"
        opacity=".32"
        style={{ filter: "blur(8px)" }}
      />
      {film ? (
        <g transform="translate(218 115) rotate(-19) scale(.9)">
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse
              key={i}
              cx={i * 9}
              rx="57"
              ry="74"
              fill="url(#glassink)"
              stroke={i === 3 || i === 9 ? "#76edff" : "#537bc1"}
              strokeWidth={i === 3 ? 5 : 1.2}
            />
          ))}
          <g transform="translate(102 0)">
            <ellipse
              rx="58"
              ry="75"
              fill="url(#glass)"
              stroke="#fff"
              strokeWidth="2"
            />
            <ellipse rx="53" ry="70" fill="url(#glassink)" />
            <ellipse
              rx="47"
              ry="63"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeDasharray="1 5"
            />
            <ellipse rx="42" ry="56" fill="url(#glassiris)" stroke="#78cdfa" />
            <g transform="scale(.74 1)">
              <g className="iris">
                {Array.from({ length: 8 }, (_, i) => (
                  <path
                    key={i}
                    transform={`rotate(${45 * i})`}
                    d="M-15 -14L2 -49Q29 -49 37 -31L12 -16Z"
                    fill="#4596ed"
                    opacity=".55"
                    stroke="#86ecff"
                  />
                ))}
              </g>
            </g>
            <ellipse rx="13" ry="18" fill="#070f36" />
            <ellipse
              cx="-12"
              cy="-28"
              rx="12"
              ry="6"
              fill="white"
              opacity=".65"
            />
          </g>
        </g>
      ) : (
        <g transform="translate(149 46) skewY(-8)">
          <rect
            x="13"
            y="18"
            width="222"
            height="137"
            rx="16"
            fill="url(#code)"
            stroke="#548ccc"
          />
          <rect
            x="4"
            y="6"
            width="222"
            height="137"
            rx="16"
            fill="url(#code)"
            stroke="white"
          />
          <rect
            width="222"
            height="137"
            rx="16"
            fill="url(#codeink)"
            stroke="#fff"
            strokeWidth="2"
          />
          {[17, 28, 39].map((x) => (
            <circle key={x} cx={x} cy="16" r="3" fill="#78deff" />
          ))}
          <path
            stroke="#7cf0ff"
            strokeWidth="5"
            strokeLinecap="round"
            d="M23 39H68M40 55H101M40 71H56M40 87H84M23 103H60"
          />
          <path
            stroke="#e1ffff"
            strokeWidth="5"
            strokeLinecap="round"
            d="M79 39H103M67 71H94M70 103H114"
          />
          <g className="codeTile">
            <rect
              x="133"
              y="54"
              width="108"
              height="90"
              rx="16"
              fill="url(#code)"
              stroke="white"
              strokeWidth="2"
            />
            <path
              d="M166 86L151 99L166 112M207 86L222 99L207 112M193 77L179 121"
              stroke="#0b2058"
              strokeWidth="7"
              strokeLinejoin="round"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>
      )}
    </svg>
  );
}

export default function Panda() {
  return (
    <svg className="panda" viewBox="0 0 110 110" aria-hidden="true">
      <defs>
        <radialGradient id="fur" cx=".37" cy=".22" r=".82">
          <stop stopColor="#ffffff" />
          <stop offset=".52" stopColor="#fafcff" />
          <stop offset=".87" stopColor="#dae3ef" />
          <stop offset="1" stopColor="#a8b6ca" />
        </radialGradient>
        <radialGradient id="blackFur" cx=".33" cy=".18" r=".8">
          <stop stopColor="#434857" />
          <stop offset=".48" stopColor="#1e2130" />
          <stop offset="1" stopColor="#080914" />
        </radialGradient>
        <linearGradient id="visor" x2=".2" y2="1">
          <stop stopColor="#203b68" />
          <stop offset=".56" stopColor="#081735" />
          <stop offset="1" stopColor="#040d24" />
        </linearGradient>
        <pattern id="scan" width="3" height="3" patternUnits="userSpaceOnUse">
          <path
            d="M0 1H3"
            stroke="#8ecaff"
            strokeOpacity=".1"
            strokeWidth=".7"
          />
        </pattern>
        <linearGradient id="led" x2=".18" y2="1">
          <stop stopColor="#adffff" />
          <stop offset=".36" stopColor="#21faff" />
          <stop offset="1" stopColor="#00abff" />
        </linearGradient>
        <g id="pipLed" stroke="none">
          <ellipse
            rx="8"
            ry="10"
            fill="#00d9ff"
            opacity=".55"
            style={{ filter: "blur(2.6px)" }}
          />
          <ellipse rx="7" ry="9" fill="url(#led)" />
          <circle cx="-2.1" cy="-4" r="1.9" fill="white" />
          <circle cx="2.6" cy="4.5" r="1.1" fill="#b5ffff" />
        </g>
        <g id="sole">
          <ellipse rx="14" ry="16" fill="url(#blackFur)" stroke="#0a0e21" />
          <g fill="#f5a9c3" stroke="none">
            <ellipse cy="4" rx="7" ry="6" />
            <circle cx="-7" cy="-5" r="2.4" />
            <circle cy="-8" r="2.7" />
            <circle cx="7" cy="-5" r="2.4" />
          </g>
        </g>
        <path id="love" d="M0 6L-7 -1V-5L-4 -8H-1L1 -5L4 -8H7L10 -5V-1L2 6Z" />
      </defs>
      <g stroke="#0a0e21" strokeWidth="1.6" fill="url(#blackFur)">
        <path
          className="paw one"
          d="M32 83Q29 87 29 96Q24 98 25 103Q26 107 44 105Q49 104 47 87Z"
        />
        <path
          className="paw two"
          d="M78 83Q81 87 81 96Q86 98 85 103Q84 107 66 105Q61 104 63 87Z"
        />
        <path
          className="arm one"
          d="M38 49Q17 51 13 76C11 93 26 92 30 78L39 61Z"
        />
        <path
          className="arm two"
          d="M72 49Q93 51 97 76C99 93 84 92 80 78L71 61Z"
        />
        <path
          d="M34 58H76Q83 67 80 83Q79 94 55 94T30 83Q27 67 34 58Z"
          fill="url(#fur)"
        />
        <path
          d="M44 73L51 78L44 83M57 82H66"
          fill="none"
          stroke="#192746"
          strokeWidth="3.6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <g className="feet">
          <use href="#sole" transform="translate(26 90) rotate(-23)" />
          <use href="#sole" transform="translate(84 90) rotate(23)" />
        </g>
        <PandaHead />
        <g className="helloPaw">
          <path d="M82 75Q96 78 100 48L87 46Q84 55 78 61Z" />
          <use href="#sole" transform="translate(95 43) rotate(9) scale(.88)" />
        </g>
        <g className="sprig">
          <path
            d="M16 92L92 66"
            stroke="#285c30"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M16 91L92 65"
            stroke="#a9de55"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M25 84L28 92M50 76L53 84M78 66L81 74"
            stroke="#437727"
            strokeWidth="3"
          />
          <g fill="#69b734" stroke="#216338" strokeWidth="1">
            <path d="M86 67Q86 50 103 45Q101 58 86 67M87 67Q100 57 109 66Q97 73 87 67M23 89Q12 90 6 77Q18 76 23 89" />
          </g>
          <ellipse cx="38" cy="84" rx="9" ry="8" />
          <ellipse cx="69" cy="74" rx="9" ry="8" />
        </g>
        <g
          className="snore"
          stroke="#fff"
          strokeWidth="3"
          fill="#1761a1"
          style={{ paintOrder: "stroke" }}
          fontSize="17"
          fontWeight="900"
        >
          <text x="82" y="13">
            z
          </text>
          <text x="94" y="2">
            Z
          </text>
        </g>
        <g className="raised">
          <path d="M20 71C3 69 -6 35 5 32Q13 29 16 45L27 57Q30 67 20 71Z" />
          <path d="M90 71C107 69 116 35 105 32Q97 29 94 45L83 57Q80 67 90 71Z" />
          <g stroke="none" fill="#a3b4cf">
            <ellipse cx="10" cy="48" rx="4" ry="5" />
            <ellipse cx="100" cy="48" rx="4" ry="5" />
            <circle cx="6" cy="40" r="1.7" />
            <circle cx="11" cy="39" r="1.7" />
            <circle cx="104" cy="40" r="1.7" />
            <circle cx="99" cy="39" r="1.7" />
          </g>
        </g>
      </g>
    </svg>
  );
}

export function PandaHead() {
  return (
    <g className="pandaHead">
      <circle cx="25" cy="20" r="14" />
      <circle cx="85" cy="20" r="14" />
      <g fill="#686d85" stroke="none">
        <circle cx="25" cy="20" r="7.5" />
        <circle cx="85" cy="20" r="7.5" />
      </g>
      <path
        d="M55 5C79 5 96 19 96 40C96 60 77 70 55 70C33 70 14 60 14 40C14 19 31 5 55 5Z"
        fill="url(#fur)"
        stroke="#26314c"
        strokeWidth="1.4"
      />
      <rect
        x="22"
        y="22"
        width="66"
        height="36"
        rx="18"
        fill="url(#visor)"
        strokeWidth="3"
      />
      <rect
        x="23"
        y="23"
        width="64"
        height="34"
        rx="17"
        fill="url(#scan)"
        stroke="#397fa7"
        strokeWidth="1"
      />
      <path
        d="M28 30Q29 26 36 26H59"
        stroke="#95bbff"
        opacity=".5"
        strokeLinecap="round"
        fill="none"
      />
      <g className="eyes" stroke="none">
        <g className="blink">
          <use href="#pipLed" transform="translate(40 39) rotate(-6)" />
          <use href="#pipLed" transform="translate(70 39) rotate(6)" />
        </g>
        <path
          d="M51 46Q55 51 59 46"
          stroke="#8affff"
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
      <g
        className="expressions"
        stroke="#92ffff"
        strokeWidth="3.8"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g className="ponder">
          <use href="#pipLed" transform="translate(41 35) scale(.8)" />
          <use href="#pipLed" transform="translate(71 34) scale(.66)" />
          <g fill="#a4ffff" stroke="none">
            <circle cx="49" cy="47" r="2.2" />
            <circle cx="55" cy="47" r="2.2" />
            <circle cx="61" cy="47" r="2.2" />
          </g>
        </g>
        <g className="wink">
          <path d="M34 33L44 39 34 45" strokeWidth="4.7" stroke="#61fbff" />
          <use
            className="openLed"
            href="#pipLed"
            transform="translate(70 39) scale(.92)"
          />
          <path className="dashLed" d="M64 43H76" strokeWidth="4.5" />
          <path d="M51 46Q55 51 59 46" strokeWidth="2.6" />
        </g>
        <g className="happy">
          <path d="M33 41L39 34 45 41M65 41L71 34 77 41M50 46Q55 52 60 46" />
          <path stroke="#ff9abb" d="M32 46H37M73 46H78" />
        </g>
        <g className="dream">
          <path d="M32 41Q39 47 46 41M64 41Q71 47 78 41" />
          <ellipse cx="55" cy="48" rx="2.5" ry="2" strokeWidth="2" />
        </g>
        <g className="curious">
          <use href="#pipLed" transform="translate(39 38) scale(.78)" />
          <use href="#pipLed" transform="translate(71 37) scale(.94)" />
          <path strokeWidth="2.6" d="M48 45Q51 50 55 45Q59 50 62 45" />
          <path stroke="#ff9abb" d="M32 47H36M74 47H78" />
        </g>
        <g className="yum">
          <use
            href="#love"
            transform="translate(38 39) scale(.84)"
            fill="#ff99be"
            stroke="none"
          />
          <use
            href="#love"
            transform="translate(69 39) scale(.84)"
            fill="#ff99be"
            stroke="none"
          />
          <path d="M50 46Q55 53 60 46" strokeWidth="2.6" />
        </g>
        <g className="wow">
          <circle cx="39" cy="39" r="6" />
          <circle cx="71" cy="39" r="6" />
          <circle cx="55" cy="48" r="2" strokeWidth="2" />
        </g>
      </g>
    </g>
  );
}

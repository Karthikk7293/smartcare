import type { IconName } from "./icons";

export function ApplianceArt({
  kind,
  className = "",
}: {
  kind: IconName | string;
  className?: string;
}) {
  return (
    <svg
      className={`appliance-art ${className}`}
      viewBox="0 0 240 180"
      fill="none"
      aria-hidden="true"
    >
      <ellipse cx="122" cy="163" rx="66" ry="7" fill="#1b2a3d20" />
      {kind === "washer" && (
        <>
          <rect
            x="69"
            y="28"
            width="105"
            height="132"
            rx="9"
            fill="#f9fbfd"
            stroke="#bcc8d7"
            strokeWidth="2"
          />
          <path d="M70 55h103" stroke="#bccde3" strokeWidth="2" />
          <rect x="80" y="39" width="32" height="7" rx="2" fill="#d0dceb" />
          <circle cx="151" cy="42" r="7" fill="#bdc9d8" stroke="#5f7b9f" />
          <circle cx="122" cy="106" r="38" fill="#bbc7d6" />
          <circle cx="122" cy="106" r="31" fill="#21334b" />
          <circle cx="122" cy="106" r="25" fill="#324053" />
          <path
            d="M101 113c18 12 36 4 44-11"
            stroke="#99abc2"
            strokeWidth="3"
            opacity=".5"
          />
          <path
            d="M103 91a24 24 0 0 1 23-10"
            stroke="#aab9cc"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M76 160v4m91-4v4" stroke="#556d8d" strokeWidth="4" />
        </>
      )}
      {kind === "fridge" && (
        <>
          <rect
            x="80"
            y="13"
            width="87"
            height="150"
            rx="9"
            fill="#e2e9f2"
            stroke="#a4b4c9"
            strokeWidth="2"
          />
          <path d="M81 68h85" stroke="#a4b4c9" strokeWidth="2" />
          <path
            d="M94 37v18m0 28v29"
            stroke="#4a607c"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path d="M151 25v125" stroke="white" strokeWidth="3" opacity=".7" />
          <rect x="115" y="27" width="16" height="3" rx="1.5" fill="#8a9eb9" />
        </>
      )}
      {kind === "ac" && (
        <>
          <rect
            x="31"
            y="45"
            width="181"
            height="73"
            rx="14"
            fill="#f9fbfd"
            stroke="#bec9d8"
            strokeWidth="2"
          />
          <path d="M40 92h163v13H40z" fill="#c2d1e5" />
          <path d="M44 97h155m-150 5h145" stroke="#738bab" strokeWidth="2" />
          <path
            d="M47 60h103"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="187" cy="78" r="2" fill="#1155aa" />
          <path
            d="M82 126c-8 12 8 16 0 27m39-27c-8 12 8 16 0 27m39-27c-8 12 8 16 0 27"
            stroke="#8197b3"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      )}
      {kind === "tv" && (
        <>
          <rect x="27" y="30" width="185" height="114" rx="7" fill="#23354d" />
          <rect x="33" y="36" width="173" height="99" rx="3" fill="#6f88a9" />
          <path d="m33 114 49-52 48 60 27-35 49 48H33z" fill="#9eafc5" />
          <path d="m58 135 74-80 74 80" fill="#43566f" />
          <circle cx="171" cy="59" r="13" fill="#c1d1e5" />
          <path
            d="m80 144-11 17m94-17 11 17"
            stroke="#23354d"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </>
      )}
      {kind === "oven" && (
        <>
          <rect
            x="37"
            y="52"
            width="171"
            height="104"
            rx="9"
            fill="#e6edf6"
            stroke="#b0bed0"
            strokeWidth="2"
          />
          <rect x="47" y="62" width="115" height="81" rx="3" fill="#23354d" />
          <rect x="54" y="69" width="91" height="66" rx="2" fill="#3a4b61" />
          <path
            d="M64 119h71m-71-7h71m-71-7h71"
            stroke="#5e7a9e"
            strokeWidth="2"
          />
          <path
            d="M152 79v42"
            stroke="#bacbe1"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect x="176" y="67" width="20" height="12" rx="2" fill="#3f526a" />
          <circle cx="186" cy="98" r="7" fill="#b7c4d4" stroke="#8096b3" />
          <circle cx="186" cy="124" r="7" fill="#b7c4d4" stroke="#8096b3" />
          <path d="M52 157v6m139-6v6" stroke="#577091" strokeWidth="4" />
        </>
      )}
      {kind === "purifier" && (
        <>
          <rect
            x="79"
            y="24"
            width="91"
            height="130"
            rx="20"
            fill="#f4f7fb"
            stroke="#b0bdcf"
            strokeWidth="2"
          />
          <path
            d="M80 94h89v34a25 25 0 0 1-25 25h-39a25 25 0 0 1-25-25V94Z"
            fill="#d2ddeb"
          />
          <rect x="110" y="50" width="29" height="7" rx="3" fill="#aebcce" />
          <path
            d="M123 87v20h10v9"
            stroke="#506684"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path d="M115 123h24l-3 27h-18z" fill="#b0bdcf" stroke="#788fae" />
          <path
            d="M127 69h1"
            stroke="#8096b3"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

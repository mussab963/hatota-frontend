const ribbonPath = `
  M 371 128
  C 349 133, 335 151, 354 161
  C 372 169, 388 147, 407 133
  C 430 115, 457 123, 483 133
  C 510 144, 535 158, 559 151
  C 581 145, 588 132, 583 119
  C 580 109, 573 119, 569 127
  C 565 137, 575 139, 581 128
  C 594 111, 607 103, 624 85
`;

const layers = [
    {
        length: 24,
        width: 10,
        color: "#FF9D38",
        opacity: 0.18,
    },
    {
        length: 18,
        width: 5,
        color: "#FFCC66",
        opacity: 0.45,
    },
    {
        length: 10,
        width: 2.5,
        color: "#FFE7A0",
        opacity: 0.85,
    },
    {
        length: 3,
        width: 1.5,
        color: "#FFF9E5",
        opacity: 1,
    },
];

export default function MagicRibbon() {
    return (
        <svg
            viewBox="0 0 720 512"
            aria-hidden="true"
            focusable="false"
            className="pointer-events-none absolute inset-0 h-full w-full motion-reduce:hidden"
        >
            {/* Layered golden light trail */}
            <g
                fill="none"
                strokeLinecap="round"
                style={{
                    filter:
                        "drop-shadow(0 0 3px #FFD36A) drop-shadow(0 0 6px #FF9D38)",
                }}
            >
                {layers.map((layer) => (
                    <path
                        key={layer.length}
                        d={ribbonPath}
                        pathLength={100}
                        stroke={layer.color}
                        strokeWidth={layer.width}
                        opacity={layer.opacity}
                        strokeDasharray={`${layer.length} 200`}
                        strokeDashoffset={layer.length}
                    >
                        <animate
                            attributeName="stroke-dashoffset"
                            values={`${layer.length};${layer.length - 100};-100`}
                            keyTimes="0;0.81;1"
                            dur="7s"
                            repeatCount="indefinite"
                            calcMode="linear"
                        />
                    </path>
                ))}
            </g>

            {/* Traveling magical light */}
            <g opacity="0">
                <animateMotion
                    path={ribbonPath}
                    dur="7s"
                    keyPoints="0;1;1"
                    keyTimes="0;0.81;1"
                    calcMode="linear"
                    repeatCount="indefinite"
                />

                <animate
                    attributeName="opacity"
                    values="0;1;1;0;0"
                    keyTimes="0;0.08;0.72;0.81;1"
                    dur="7s"
                    repeatCount="indefinite"
                />

                <circle r="9" fill="#FFB347" opacity="0.15" />

                <circle r="5" fill="#FFD36A" opacity="0.4" />

                <circle r="2.5" fill="#FFF9DF" />

                {/* Sparkling star */}
                <path
                    d="M 0 -8 Q 1 -1 8 0 Q 1 1 0 8 Q -1 1 -8 0 Q -1 -1 0 -8 Z"
                    fill="#FFF4C2"
                    opacity="0.8"
                >
                    <animate
                        attributeName="opacity"
                        values="0.4;1;0.4"
                        dur="1.3s"
                        repeatCount="indefinite"
                    />
                </path>
            </g>
        </svg>
    );
}

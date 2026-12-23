import React, { useId } from "react";

// Reuse the exact approved photograph. The silhouette restores the worker and
// dolly above the separate truck without placing a rectangle of scenery over it.
export default function ApplianceForeground({
  src = "/assets/appliance-scene-embroidered-white-uniform.png",
  offsetX = 0,
  offsetY = 0,
  inset = 0,
}) {
  const id = useId();
  return (
    <div className="appliance-artwork appliance-foreground" aria-hidden="true">
      <svg viewBox="0 0 2048 683" preserveAspectRatio="none" focusable="false">
        <defs>
          <mask
            id={id}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="2048"
            height="683"
          >
            <g
              transform={`translate(${1400 + offsetX} ${200 + offsetY}) scale(.5)`}
            >
              {/* Contours follow the original photo, including the open gap at the elbow. */}
              <path
                stroke={inset ? "black" : "none"}
                strokeWidth={inset}
                fill="white"
                d="M270 -140 L380 -140 462 148 Q455 201 452 218 L418 247 427 278 430 310 466 426 470 482 490 553 510 632 526 698 526 721 537 753 535 784 501 786 468 781 463 763 466 738 448 689 426 632 401 575 382 532 355 480 339 443 333 459 350 514 359 568 374 632 385 669 378 705 391 737 398 770 377 774 343 771 319 757 315 733 301 701 287 654 275 602 261 553 244 501 Q234 473 234 445 L237 423 244 389 235 351 232 322 239 291 227 289 222 297 Q200 307 179 299 L169 290 166 277 169 261 178 248 Q171 234 172 218 Q171 203 179 180 L184 164 Q186 120 195 78 L202 50Z"
              />
              <path
                fill="black"
                d="M231 177 Q226 196 223 213 L222 233 215 245 224 255 230 267 235 267 237 246 241 223 244 204Z"
              />
              {/* Tubes are masked individually so the truck remains visible between them. */}
              <path
                fill="none"
                stroke="white"
                strokeWidth="12"
                strokeLinecap="round"
                d="M98 744 L151 343 Q156 302 172 293 M219 275 L269 275"
              />
              <path
                fill="none"
                stroke="white"
                strokeWidth="16"
                strokeLinecap="round"
                d="M311 293 Q301 300 295 328 L234 761"
              />
              <path
                fill="none"
                stroke="white"
                strokeWidth="12"
                d="M146 430 L277 431 M123 579 L255 584 M104 710 L239 715 M261 631 L273 672"
              />
              <ellipse fill="white" cx="89" cy="704" rx="48" ry="50" />
              <ellipse fill="white" cx="294" cy="727" rx="49" ry="64" />
              <path
                fill="white"
                d="M0 750 L59 756 161 762 233 761 239 773 230 786 214 790 127 783 62 779 52 770 0 759Z"
              />
            </g>
          </mask>
        </defs>
        <image
          href={src}
          width="2048"
          height="683"
          preserveAspectRatio="none"
          mask={`url(#${id})`}
        />
      </svg>
    </div>
  );
}

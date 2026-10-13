"use client";

import { useState, type KeyboardEvent } from "react";

/**
 * ZLockMark: the Zeshin Z assembling itself. ONE colour only (#FF5A1F).
 *
 * The mark is two matching halves (the left "7" and the right "2"). They start
 * apart on opposite diagonals, slide together, and lock with one small press.
 * Then it is completely still.
 *
 * - Pure CSS animation (no animation library). The finished Z is what the
 *   server renders; the CSS plays the assembly on first paint, so there is no
 *   flash of the finished mark and no hydration jump.
 * - prefers-reduced-motion: shows the finished Z, no motion.
 * - replayOnClick: click / Enter / Space plays it again.
 * - Timing: change --zlm-t (total length) and --zlm-d (start delay) below.
 */

export const Z_ORANGE = "#FF5A1F";

const CSS = `.zlm{display:block;width:100%;height:100%;overflow:visible}
.zlm .whole{transform-origin:308px 333px}
.zlm .half{opacity:0}
.zlm .a{animation:zlm-a var(--zlm-t,2.6s) linear var(--zlm-d,0s) both}
.zlm .b{animation:zlm-b var(--zlm-t,2.6s) linear var(--zlm-d,0s) both}
.zlm .whole{animation:zlm-lock var(--zlm-t,2.6s) linear var(--zlm-d,0s) both}
@keyframes zlm-a{0%{opacity:0;transform:translate(-190px,-74px)}10%{opacity:1;transform:translate(-190px,-74px);animation-timing-function:cubic-bezier(.76,0,.24,1)}56%,100%{opacity:1;transform:translate(0,0)}}
@keyframes zlm-b{0%{opacity:0;transform:translate(190px,74px)}10%{opacity:1;transform:translate(190px,74px);animation-timing-function:cubic-bezier(.76,0,.24,1)}56%,100%{opacity:1;transform:translate(0,0)}}
@keyframes zlm-lock{0%,56%{transform:scale(1)}61%{transform:scale(.962)}69%{transform:scale(1.012)}78%,100%{transform:scale(1)}}
@media (prefers-reduced-motion:reduce){.zlm .half{animation:none!important;opacity:1;transform:none}.zlm .whole{animation:none!important}}`;

type Props = {
  /** CSS width of the mark, e.g. "clamp(210px, 26vw, 330px)". Height follows. */
  width?: string | number;
  className?: string;
  /** Seconds before the halves start moving. */
  delay?: number;
  /** Total animation length in seconds. */
  duration?: number;
  /** Click / Enter / Space replays the animation. */
  replayOnClick?: boolean;
  /** Accessible name of the mark. */
  label?: string;
};

export default function ZLockMark({
  width = 330,
  className,
  delay = 0.2,
  duration = 2.6,
  replayOnClick = false,
  label = "Zeshin interlocking Z mark",
}: Props) {
  const [run, setRun] = useState(0); // changing the key restarts the CSS animation

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setRun((n) => n + 1);
    }
  };

  const wrap = {
    width,
    aspectRatio: "616 / 667",
    ["--zlm-t" as string]: `${duration}s`,
    ["--zlm-d" as string]: `${delay}s`,
  } as React.CSSProperties;

  const interactive = replayOnClick
    ? {
        role: "button" as const,
        tabIndex: 0,
        onClick: () => setRun((n) => n + 1),
        onKeyDown: onKey,
        "aria-label": `${label}. Replay animation`,
        style: { ...wrap, cursor: "pointer" },
      }
    : { role: "img" as const, "aria-label": label, style: wrap };

  return (
    <div className={className} {...interactive}>
      <style>{CSS}</style>
      <svg key={run} className="zlm" viewBox="0 0 616 667" aria-hidden="true" focusable="false">
        <g className="whole" fill={Z_ORANGE} fillRule="evenodd">
          <g className="half a">
            <path d="M32.5,235.5 L33.0,236.0 L38.5,225.5 L50.0,208.0 L60.0,195.5 L72.5,182.5 L87.0,170.0 L103.5,158.5 L115.5,151.5 L125.5,146.5 L133.5,143.5 L134.5,142.5 L136.0,142.5 L142.5,139.5 L144.0,139.5 L154.5,135.5 L156.5,135.5 L166.5,132.5 L193.0,128.5 L202.0,128.5 L202.5,128.0 L409.0,128.0 L409.5,127.5 L409.5,116.0 L408.5,112.5 L407.5,103.0 L400.5,81.5 L390.0,64.0 L384.5,57.5 L374.5,48.0 L366.0,42.0 L356.5,37.0 L349.0,34.0 L337.0,31.0 L332.0,30.5 L33.5,30.5 L33.0,31.0 L33.0,233.0Z"/><path d="M379.0,205.5 L378.0,206.0 L376.5,205.5 L248.0,205.5 L245.0,208.0 L209.0,250.5 L204.0,255.5 L203.0,257.5 L190.5,271.5 L189.5,273.5 L151.5,318.5 L133.0,342.0 L115.0,366.5 L91.0,402.5 L79.0,423.0 L79.0,424.0 L76.0,428.5 L67.0,446.0 L63.0,456.0 L59.0,463.5 L51.0,483.5 L51.0,485.0 L49.0,489.0 L40.0,518.0 L35.0,540.0 L34.0,549.5 L33.0,552.0 L33.0,556.5 L32.0,559.0 L32.0,565.5 L31.0,569.5 L31.0,578.5 L30.5,579.0 L30.5,590.0 L30.0,590.5 L30.0,619.5 L30.5,620.0 L30.5,635.0 L31.0,635.5 L169.5,635.5 L170.0,635.0 L163.5,620.0 L157.5,598.5 L154.5,577.5 L154.0,553.0 L154.5,552.5 L154.5,541.5 L155.5,539.0 L155.5,533.5 L156.5,531.0 L156.5,527.5 L157.5,525.5 L157.5,522.0 L158.5,520.0 L159.5,513.0 L160.5,511.5 L160.5,509.5 L161.5,508.0 L161.5,506.0 L162.5,504.5 L162.5,502.5 L163.5,501.0 L165.5,493.5 L173.5,474.5 L179.5,462.5 L188.0,448.5 L202.5,427.0 L214.5,411.0 L333.5,261.5 L379.5,206.0Z"/>
          </g>
          <g className="half b">
            <path d="M584.0,30.5 L455.0,30.5 L454.5,31.0 L459.0,41.0 L459.0,42.5 L462.0,50.0 L466.0,67.5 L466.0,72.0 L467.0,76.0 L467.0,83.0 L467.5,83.5 L467.0,115.0 L466.0,119.5 L466.0,123.5 L465.0,126.0 L465.0,129.5 L462.0,143.0 L460.0,148.5 L460.0,150.5 L459.0,152.0 L455.0,165.5 L449.0,180.5 L441.0,197.0 L431.5,213.5 L418.0,234.0 L399.0,259.5 L367.0,300.0 L363.5,303.5 L337.0,336.5 L336.0,338.5 L324.0,352.5 L323.0,354.5 L234.0,462.0 L234.5,462.5 L364.5,462.5 L367.0,460.0 L374.0,450.5 L432.5,378.0 L433.0,376.5 L450.0,356.0 L484.5,311.5 L514.5,269.0 L528.5,246.5 L541.5,223.0 L553.5,198.0 L565.5,167.5 L565.5,166.0 L568.5,158.5 L568.5,156.5 L571.5,149.0 L571.5,146.5 L574.5,138.0 L575.5,131.0 L576.5,129.5 L576.5,127.0 L578.5,120.5 L578.5,117.5 L579.5,115.0 L579.5,112.0 L581.5,103.0 L584.5,73.5 L585.0,45.5 L584.5,45.0 L584.5,31.5Z"/><path d="M582.5,418.5 L582.0,418.0 L581.0,419.0 L578.0,426.0 L568.0,442.0 L558.5,454.5 L543.0,472.0 L530.0,484.0 L518.0,493.5 L502.0,504.0 L479.0,516.0 L456.5,525.0 L449.5,527.0 L447.5,527.0 L442.0,529.0 L440.0,529.0 L434.0,531.0 L431.5,531.0 L429.5,532.0 L408.5,535.0 L381.5,535.5 L381.0,536.0 L203.0,536.0 L202.5,537.0 L203.0,537.5 L203.0,547.5 L204.0,550.5 L204.0,554.0 L206.0,561.0 L206.0,563.5 L207.0,565.0 L207.0,567.0 L208.0,568.5 L211.0,578.5 L217.0,591.0 L221.0,597.5 L228.0,606.5 L239.5,617.5 L248.5,623.5 L260.5,629.5 L262.0,629.5 L269.5,632.5 L278.5,634.5 L282.5,634.5 L285.0,635.5 L581.5,635.5 L582.0,635.0 L582.0,419.0Z"/>
          </g>
        </g>
      </svg>
    </div>
  );
}

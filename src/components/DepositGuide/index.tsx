import React, {useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {usePluginData} from '@docusaurus/useGlobalData';
import {DammMark} from '@site/src/components/Obsidian';
import styles from '@site/src/components/Obsidian/styles.module.css';

/**
 * Deposit walkthrough pieces. Only the unpublished docs/deposit pages import
 * this module, so it is not part of the client bundle.
 */
export function DepositVideo({
  name,
  title,
}: {
  /** Base file name inside static/video, e.g. "dammstable-deposit". */
  name: string;
  title: string;
}) {
  let files: string[] = [];
  try {
    const data = usePluginData('damm-static-videos') as {files?: string[]} | undefined;
    files = data?.files ?? [];
  } catch {
    files = [];
  }
  const hasMp4 = files.includes(`${name}.mp4`);
  const hasWebm = files.includes(`${name}.webm`);
  const hasPoster = files.includes(`${name}-poster.jpg`);
  const mp4 = useBaseUrl(`/video/${name}.mp4`);
  const webm = useBaseUrl(`/video/${name}.webm`);
  const poster = useBaseUrl(`/video/${name}-poster.jpg`);
  const [failed, setFailed] = useState(false);

  const available = (hasMp4 || hasWebm) && !failed;

  return (
    <figure className={styles.video}>
      <div className={styles.videoChrome}>
        <span className={styles.pixel} aria-hidden="true" />
        <span className={styles.pixel} aria-hidden="true" />
        <span className={styles.videoLabel}>{title}</span>
      </div>
      {available ? (
        <video
          className={styles.videoEl}
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
          poster={hasPoster ? poster : undefined}
          aria-label={title}
          onError={() => setFailed(true)}>
          {hasWebm ? <source src={webm} type="video/webm" /> : null}
          {hasMp4 ? (
            <source src={mp4} type="video/mp4" onError={() => setFailed(true)} />
          ) : null}
          The video could not be played in this browser. Follow the written steps below.
        </video>
      ) : (
        <div className={styles.videoFallback}>
          <DammMark size={40} className={styles.videoMark} />
          <p>
            The video walkthrough is not available yet. The written steps below cover the full
            flow.
          </p>
        </div>
      )}
    </figure>
  );
}

export function SettlementCycle() {
  const steps = [
    {
      n: '01',
      t: 'Request',
      d: 'You send assets with a deposit request. They wait in the vault’s pending area. No shares yet, no yield yet. You can still cancel.',
    },
    {
      n: '02',
      t: 'Settlement',
      d: 'The vault NAV is updated at settlement. Every pending request is processed together at that same price.',
    },
    {
      n: '03',
      t: 'Claim',
      d: 'Your shares are ready. Claim them, or leave them in the vault.',
    },
  ];
  return (
    <figure className={styles.cycle} aria-label="How a deposit moves through the vault">
      <svg
        className={styles.cycleSvg}
        viewBox="0 0 720 150"
        role="img"
        aria-labelledby="cycle-title">
        <title id="cycle-title">
          Deposit request, then NAV settlement, then shares ready to claim
        </title>
        <line x1="80" y1="75" x2="296" y2="75" className={styles.cyLine} />
        <line x1="424" y1="75" x2="640" y2="75" className={styles.cyLine} />
        <line x1="80" y1="75" x2="296" y2="75" className={styles.cyFlow} />
        <line x1="424" y1="75" x2="640" y2="75" className={styles.cyFlow} />
        <g transform="translate(60 75)">
          <rect x="-14" y="-14" width="28" height="28" className={styles.cyPixel} />
          <rect x="-7" y="-7" width="14" height="14" className={styles.cyPixelOn} />
        </g>
        <g transform="translate(360 75)">
          <path d="M -17.6 -51.1 A 54 54 0 0 1 51.1 17.6" className={styles.cyRing} />
          <path d="M 17.6 51.1 A 54 54 0 0 1 -51.1 -17.6" className={styles.cyRing} />
          <rect x="-44" y="-44" width="14.6" height="14.6" className={styles.cyPixel} />
          <rect x="29.4" y="29.4" width="14.6" height="14.6" className={styles.cyPixelOn} />
          <text x="0" y="6" textAnchor="middle" className={styles.cyMath}>
            NAV
          </text>
        </g>
        <g transform="translate(660 75)">
          <rect x="-14" y="-14" width="28" height="28" className={styles.cyPixel} />
          <rect x="-24" y="-24" width="10" height="10" className={styles.cyPixelOn} />
          <rect x="14" y="14" width="10" height="10" className={styles.cyPixelOn} />
          <rect x="-7" y="-7" width="14" height="14" className={styles.cyPixelOn} />
        </g>
        <text x="60" y="130" textAnchor="middle" className={styles.cyLab}>
          01 · REQUEST
        </text>
        <text x="360" y="145" textAnchor="middle" className={styles.cyLab}>
          02 · SETTLEMENT
        </text>
        <text x="660" y="130" textAnchor="middle" className={styles.cyLab}>
          03 · CLAIM
        </text>
        <text x="210" y="62" textAnchor="middle" className={styles.cyNote}>
          pending
        </text>
        <text x="510" y="62" textAnchor="middle" className={styles.cyNote}>
          claimable
        </text>
      </svg>
      <ol className={styles.cycleSteps}>
        {steps.map((s) => (
          <li key={s.n}>
            <span className={styles.cycleN}>{s.n}</span>
            <strong>{s.t}</strong>
            <span>{s.d}</span>
          </li>
        ))}
      </ol>
      <figcaption className={styles.caption}>
        Redemptions follow the same three steps in reverse: request with your shares, wait for
        settlement, claim your assets. On DAMMstable and DAMMeth, a redemption request cannot
        be cancelled.
      </figcaption>
    </figure>
  );
}

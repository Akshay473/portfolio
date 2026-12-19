import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import portrait from './photos/portrait.jpg';

/* ------------------------------- sha-256 ------------------------------- */

const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

const rotr = (x: number, n: number) => ((x >>> n) | (x << (32 - n))) >>> 0;

function sha256(input: string): string {
    const bytes = new TextEncoder().encode(input);
    const len = bytes.length;
    const bitLen = len * 8;
    const total = (((len + 9) >> 6) + 1) << 6;
    const buf = new Uint8Array(total);
    buf.set(bytes);
    buf[len] = 0x80;
    const dv = new DataView(buf.buffer);
    dv.setUint32(total - 8, Math.floor(bitLen / 4294967296));
    dv.setUint32(total - 4, bitLen >>> 0);
    let H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const w = new Uint32Array(64);
    for (let i = 0; i < total; i += 64) {
        for (let j = 0; j < 16; j++) w[j] = dv.getUint32(i + j * 4);
        for (let j = 16; j < 64; j++) {
            const s0 = (rotr(w[j - 15], 7) ^ rotr(w[j - 15], 18) ^ (w[j - 15] >>> 3)) >>> 0;
            const s1 = (rotr(w[j - 2], 17) ^ rotr(w[j - 2], 19) ^ (w[j - 2] >>> 10)) >>> 0;
            w[j] = (w[j - 16] + s0 + w[j - 7] + s1) >>> 0;
        }
        let a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
        for (let j = 0; j < 64; j++) {
            const S1 = (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) >>> 0;
            const ch = ((e & f) ^ (~e & g)) >>> 0;
            const t1 = (h + S1 + ch + K[j] + w[j]) >>> 0;
            const S0 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) >>> 0;
            const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
            const t2 = (S0 + maj) >>> 0;
            h = g; g = f; f = e; e = (d + t1) >>> 0;
            d = c; c = b; b = a; a = (t1 + t2) >>> 0;
        }
        H = [
            (H[0] + a) >>> 0, (H[1] + b) >>> 0, (H[2] + c) >>> 0, (H[3] + d) >>> 0,
            (H[4] + e) >>> 0, (H[5] + f) >>> 0, (H[6] + g) >>> 0, (H[7] + h) >>> 0,
        ];
    }
    return H.map((x) => x.toString(16).padStart(8, '0')).join('');
}

/* ------------------------------- content ------------------------------- */

const caseNo = 'AKS-2027-01';
const subjectHash = sha256('Akshay Shibu|Cybersecurity & Forensics|Sandip University');

type Exhibit = {
    id: string;
    num: string;
    name: string;
    tag: string;
    title: string;
    lines: string[];
    meta: string[];
    limit: string;
    links: { label: string; href: string }[];
};

const exhibits: Exhibit[] = [
    {
        id: 'ex-01',
        num: '01',
        name: 'custody-log',
        tag: 'Public repository',
        title: 'A chain of custody log that can prove it has not been edited',
        lines: [
            'Each exhibit is hashed with SHA-256, every handover is written down, and each entry is chained to the one before it.',
            'Edit a single line and the chain breaks, so the report shows exactly where it broke.',
            'Switchable lab formats, PDF export, case grouping, signed entries, import from an Excel or CSV register.',
            '118 automated tests, CI green on Linux, macOS and Windows. MIT licence.',
        ],
        meta: ['Python', 'SHA-256', '118 tests', 'MIT'],
        limit: 'It detects tampering, it does not prevent it, and an unsigned entry does not prove who wrote it.',
        links: [
            { label: 'Sample report (PDF)', href: 'https://github.com/Akshay473/portfolio/blob/main/samples/custody-log-report.pdf' },
            { label: 'github.com/Akshay473/custody-log', href: 'https://github.com/Akshay473/custody-log' },
        ],
    },
    {
        id: 'ex-02',
        num: '02',
        name: 'mail-evidence-checker',
        tag: 'Public repository',
        title: 'A one-page triage report for a suspicious email, built offline',
        lines: [
            'Give it a saved .eml and it writes the headers, every link in the message, SHA-256 hashes of every attachment, and why the mail looks suspicious.',
            'It never opens a link and never fetches anything, so it is safe to run on a live phish.',
            'Reuses the hashing from custody-log, so an exhibit hash means the same thing in both tools.',
            '13 automated tests, CI on three platforms, MIT licence.',
        ],
        meta: ['Python', 'Email headers', '13 tests', 'MIT'],
        limit: 'It reports signals, not verdicts. The judgement of whether a mail is malicious stays with the analyst.',
        links: [
            { label: 'Sample report', href: 'https://github.com/Akshay473/portfolio/blob/main/samples/mail-evidence-report.md' },
            { label: 'github.com/Akshay473/mail-evidence-checker', href: 'https://github.com/Akshay473/mail-evidence-checker' },
        ],
    },
    {
        id: 'ex-03',
        num: '03',
        name: 'Blockchain Evidence',
        tag: 'Team project',
        title: 'Digital evidence management with a blockchain audit trail',
        lines: [
            'Evidence is hashed with SHA-256, files are stored on IPFS, and the hash is anchored on the Polygon blockchain, so the audit trail can be checked without trusting the server.',
            'My part was the analyst tools: around 55 tools across hash and integrity checks, media and metadata inspection, and blockchain verification, plus the AI testing of those tools.',
            'The wider platform, dashboard and infrastructure are my teammates\' work. The repository is the team\'s, not mine alone.',
            'Co-author on the team\'s research paper on hash anchoring and custody-log integrity.',
        ],
        meta: ['Blockchain', 'IPFS', 'Team of four'],
        limit: 'I did not build this platform alone, and the page does not claim I did.',
        links: [
            { label: 'blockchain-evidence.onrender.com', href: 'https://blockchain-evidence.onrender.com' },
            { label: 'github.com/Gooichand/blockchain-evidence', href: 'https://github.com/Gooichand/blockchain-evidence' },
        ],
    },
    {
        id: 'ex-04',
        num: '04',
        name: 'GRC Pilot',
        tag: 'Private · runs locally',
        title: 'A workspace that puts a GRC analyst\'s registers in one place',
        lines: [
            'Risk register, policy and evidence tracking, an ISO 27001 and NIST CSF 2.0 control library, statement of applicability, incident log, DPDPA 2023 checklist, vendor and asset registers.',
            'A mail sorter tags every message safe, suspicious or phishing before sorting it.',
            '518 automated tests. Desktop only, and it runs on my machine rather than on a server.',
            'Career Mode inside it is a training game: you work an analyst\'s first days on a simulated work computer.',
        ],
        meta: ['GRC', 'ISO 27001', '518 tests', 'Private'],
        limit: 'The code stays private and the app is not hosted, so there is no repository link. The walkthrough is a recording of the app running on its own made-up sample data.',
        links: [
            { label: 'Walkthrough (recording)', href: 'https://github.com/Akshay473/portfolio/blob/main/media/grc-pilot-walkthrough.gif' },
        ],
    },
];

const toolGroups = [
    { label: 'I can work with', items: ['Chain of custody and evidence handling', 'SHA-256 hashing and integrity checks', 'Nmap', 'Wireshark', 'Autopsy', 'Python (basic)', 'Evidence and incident reports'] },
    { label: 'Learning now', items: ['SIEM alert triage (KQL basics)', 'Linux command line', 'Incident response playbooks', 'MITRE ATT&CK'] },
];

const timeline = [
    { when: 'Jan 2027', what: 'DFIR internship', where: 'RJ Forsec, Mumbai · five months, on site' },
    { when: '2023 – 2027', what: 'B.Tech, Cybersecurity & Forensics', where: 'Sandip University, Nashik' },
    { when: 'Aug 2026', what: 'Cyber Security Intern', where: 'CodeOrbit Tech · virtual' },
    { when: 'Aug 2025', what: 'Cyber Security Intern', where: 'ShadowFox Cyber Security' },
];

const certificates = [
    { name: 'DPDP Act 2023 crash course', by: 'Digital Privacy India · scored 90%' },
    { name: 'Cybersecurity Fundamentals', by: 'IBM' },
    { name: 'Introduction to Cybersecurity', by: 'Cisco' },
    { name: 'LFEL1004', by: 'The Linux Foundation' },
];

const links = {
    github: 'https://github.com/Akshay473',
    linkedin: 'https://linkedin.com/in/akshay-shibu-b3b904281',
};

/* ------------------------------- helpers ------------------------------- */

function useReducedMotion() {
    const [reduced, setReduced] = useState(false);
    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReduced(mq.matches);
        const onChange = () => setReduced(mq.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);
    return reduced;
}

/**
 * Drives --p (0 to 1) for a scene from how far the page has scrolled through it.
 * In a frame that cannot scroll, every scene sits at its final state instead.
 */
function useSceneProgress(active: boolean) {
    const ref = useRef<HTMLElement | null>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (!active) {
            el.style.setProperty('--p', '1');
            el.classList.add('is-seen');
            return;
        }
        let raf = 0;
        const update = () => {
            raf = 0;
            const rect = el.getBoundingClientRect();
            const vh = window.innerHeight;
            const span = Math.max(1, el.offsetHeight - vh);
            const p = Math.min(1, Math.max(0, -rect.top / span));
            el.style.setProperty('--p', p.toFixed(3));
            if (p > 0.04 || rect.top < vh * 0.7) el.classList.add('is-seen');
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (raf) cancelAnimationFrame(raf);
        };
    }, [active]);

    return ref;
}

function Scene({ id, className = '', children }: { id: string; className?: string; children: React.ReactNode }) {
    const flat = React.useContext(FlatContext);
    const ref = useSceneProgress(!flat);
    return (
        <section ref={ref} id={id} className={`cf-scene ${className}`}>
            <div className="cf-stage">{children}</div>
        </section>
    );
}

/** Thin rail on the right that tracks how far through the file you are. */
function ProgressRail() {
    const [p, setP] = useState(0);
    useEffect(() => {
        let raf = 0;
        const update = () => {
            raf = 0;
            const doc = document.documentElement;
            const max = doc.scrollHeight - window.innerHeight;
            const v = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 1;
            setP(v);
            doc.style.setProperty('--gp', v.toFixed(3));
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);
    return (
        <div className="cf-rail" aria-hidden="true">
            <span className="cf-rail-track" />
            <span className="cf-rail-fill" style={{ transform: `scaleY(${p})` }} />
            <span className="cf-rail-head" style={{ top: `${(p * 100).toFixed(2)}%` }} />
            <span className="cf-rail-num">{String(Math.round(p * 100)).padStart(2, '0')}</span>
        </div>
    );
}

/** A heading that assembles word by word once its scene is on screen. */
function Words({ text }: { text: string }) {
    const parts = text.split(' ');
    return (
        <>
            {parts.map((w, i) => (
                <span className="cf-word" key={w + i} style={{ ['--i' as never]: i }}>
                    <span>{w}</span>
                </span>
            ))}
        </>
    );
}

/** A hash or case number that ticks through random hex before settling on the real value. */
function Ticker({ text, className }: { text: string; className?: string }) {
    const ref = useRef<HTMLElement | null>(null);
    const flat = React.useContext(FlatContext);
    const [shown, setShown] = useState(text);

    useEffect(() => {
        if (flat) { setShown(text); return; }
        const el = ref.current;
        if (!el) return;
        let raf = 0;
        let done = false;
        const hex = '0123456789abcdef';
        const io = new IntersectionObserver((entries) => {
            if (!entries[0]?.isIntersecting || done) return;
            done = true;
            const t0 = performance.now();
            const step = (t: number) => {
                const k = Math.min(1, (t - t0) / 850);
                if (k >= 1) { setShown(text); return; }
                const cut = Math.floor(text.length * k);
                let tail = '';
                for (let i = cut; i < text.length; i += 1) tail += hex[Math.floor(Math.random() * 16)];
                setShown(text.slice(0, cut) + tail);
                raf = requestAnimationFrame(step);
            };
            raf = requestAnimationFrame(step);
        }, { threshold: 0.35 });
        io.observe(el);
        return () => { io.disconnect(); if (raf) cancelAnimationFrame(raf); };
    }, [text, flat]);

    return <code ref={ref as never} className={className}>{shown}</code>;
}

/** Subtle tilt that follows the pointer. Off on touch and in the flat / reduced state. */
function useTilt(max = 6) {
    const ref = useRef<HTMLDivElement | null>(null);
    const flat = React.useContext(FlatContext);
    useEffect(() => {
        const el = ref.current;
        if (!el || flat) return;
        let raf = 0;
        let px = 0;
        let py = 0;
        const apply = () => {
            raf = 0;
            el.style.setProperty('--rx', `${(-py * max).toFixed(2)}deg`);
            el.style.setProperty('--ry', `${(px * max).toFixed(2)}deg`);
        };
        const move = (e: PointerEvent) => {
            if (e.pointerType === 'touch') return;
            const r = el.getBoundingClientRect();
            px = (e.clientX - r.left) / r.width - 0.5;
            py = (e.clientY - r.top) / r.height - 0.5;
            if (!raf) raf = requestAnimationFrame(apply);
        };
        const leave = () => {
            px = 0; py = 0;
            if (!raf) raf = requestAnimationFrame(apply);
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        return () => {
            el.removeEventListener('pointermove', move);
            el.removeEventListener('pointerleave', leave);
            if (raf) cancelAnimationFrame(raf);
        };
    }, [flat, max]);
    return ref;
}

function Tilt({ children, className = '', max }: { children: React.ReactNode; className?: string; max?: number }) {
    const ref = useTilt(max);
    return <div ref={ref} className={`cf-tilt ${className}`}>{children}</div>;
}

const FlatContext = React.createContext(true);

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
    const ref = useRef<HTMLDivElement | null>(null);
    const [seen, setSeen] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (typeof IntersectionObserver === 'undefined') {
            setSeen(true);
            return;
        }
        const io = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                setSeen(true);
                io.disconnect();
            }
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <div ref={ref} className={`cf-reveal${seen ? ' is-in' : ''}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
            {children}
        </div>
    );
}

/* ----------------------------- the chain ----------------------------- */

const SEED = 'custody-log-demo|E-01';
const seedTexts = [
    'Exhibit E-01 sealed · Officer K. Menon',
    'Handover to lab · Analyst R. Iyer',
    'Hash verified in the lab · Analyst R. Iyer',
];

type Row = { text: string; hash: string };

function buildChain(texts: string[]): Row[] {
    let prev = SEED;
    return texts.map((text) => {
        const hash = sha256(prev + '|' + text);
        prev = hash;
        return { text, hash };
    });
}

function ChainDemo() {
    const [rows, setRows] = useState<Row[]>(() => buildChain(seedTexts));
    const [draft, setDraft] = useState('');
    const [edited, setEdited] = useState(false);

    const status = useMemo(() => {
        let prev = SEED;
        const raw = rows.map((row) => {
            const ok = sha256(prev + '|' + row.text) === row.hash;
            prev = row.hash;
            return ok;
        });
        const firstBad = raw.findIndex((ok) => !ok);
        return firstBad === -1 ? raw : raw.map((_, i) => i < firstBad);
    }, [rows]);

    const broken = status.some((ok) => !ok);

    const tamper = useCallback(() => {
        setRows((current) => {
            const next = current.map((row) => ({ ...row }));
            next[0] = { text: 'Exhibit E-01 sealed · Officer K. Menon ', hash: next[0].hash };
            next[0].hash = sha256(SEED + '|' + next[0].text);
            return next;
        });
        setEdited(true);
    }, []);

    const reset = useCallback(() => {
        setRows(buildChain(seedTexts));
        setEdited(false);
        setDraft('');
    }, []);

    const addEntry = useCallback(() => {
        const text = draft.trim();
        if (!text) return;
        setRows((current) => {
            const last = current.length ? current[current.length - 1].hash : SEED;
            return [...current, { text, hash: sha256(last + '|' + text) }];
        });
        setDraft('');
    }, [draft]);

    return (
        <div className="cf-demo">
            <div className="cf-demo-head">
                <p className="cf-demo-title">Run the log yourself</p>
                <p className="cf-demo-copy">Real SHA-256, running here. Every entry carries the hash of the entry before it.</p>
            </div>
            <ol className="cf-chain">
                {rows.map((row, i) => {
                    const ok = status[i];
                    return (
                        <li key={`${i}-${row.text}`} className={`cf-block${ok ? '' : ' is-broken'}`}>
                            <div className="cf-block-top">
                                <span className="cf-block-index">Entry {i + 1}</span>
                                <span className={`cf-block-state${ok ? '' : ' is-broken'}`}>{ok ? 'verified' : 'hash mismatch'}</span>
                            </div>
                            <p className="cf-block-text">{row.text.trim()}</p>
                            <code className="cf-block-hash">{row.hash.slice(0, 18)}…</code>
                        </li>
                    );
                })}
            </ol>
            <p className={`cf-demo-status${broken ? ' is-broken' : ''}`} role="status">
                {broken
                    ? `Chain broken at entry ${status.findIndex((ok) => !ok) + 1}: an entry was edited after it was written.`
                    : `Chain verified: ${rows.length} ${rows.length === 1 ? 'entry' : 'entries'} intact.`}
            </p>
            <div className="cf-demo-controls">
                <label className="cf-field">
                    <span>Add an entry</span>
                    <input
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') addEntry(); }}
                        placeholder="Exhibit E-01 returned to the vault"
                        maxLength={80}
                    />
                </label>
                <div className="cf-demo-buttons">
                    <button type="button" className="cf-btn cf-btn-primary" onClick={addEntry} disabled={!draft.trim()}>Add entry</button>
                    <button type="button" className="cf-btn" onClick={tamper} disabled={edited}>Edit entry 1 quietly</button>
                    <button type="button" className="cf-btn cf-btn-ghost" onClick={reset}>Reset log</button>
                </div>
            </div>
        </div>
    );
}

/* ------------------------------ the page ------------------------------ */

function Subject() {
    return (
        <Scene id="subject" className="cf-subject-scene">
            <div className="cf-subject">
                <div className="cf-photo">
                    <img src={portrait} alt="Akshay Shibu, portrait" />
                    <span className="cf-scan" aria-hidden="true" />
                    <span className="cf-tick cf-tick-tl" aria-hidden="true" />
                    <span className="cf-tick cf-tick-tr" aria-hidden="true" />
                    <span className="cf-tick cf-tick-bl" aria-hidden="true" />
                    <span className="cf-tick cf-tick-br" aria-hidden="true" />
                    <span className="cf-photo-tag">Subject · front view · 2026</span>
                </div>
                <div className="cf-subject-data">
                    <p className="cf-kicker">Case file · {caseNo}</p>
                    <h1 className="cf-name"><Words text="Akshay Shibu" /></h1>
                    <dl className="cf-fields">
                        <div className="cf-field-row" style={{ ['--d' as never]: 0.05 }}>
                            <dt>Subject</dt>
                            <dd>Cybersecurity &amp; Forensics student, final year</dd>
                        </div>
                        <div className="cf-field-row" style={{ ['--d' as never]: 0.12 }}>
                            <dt>Institute</dt>
                            <dd>Sandip University, Nashik · B.Tech, 2027</dd>
                        </div>
                        <div className="cf-field-row" style={{ ['--d' as never]: 0.19 }}>
                            <dt>Next posting</dt>
                            <dd>DFIR internship, RJ Forsec, Mumbai · Jan 2027</dd>
                        </div>
                        <div className="cf-field-row" style={{ ['--d' as never]: 0.26 }}>
                            <dt>Status</dt>
                            <dd className="cf-live">Open to DFIR and SOC roles</dd>
                        </div>
                    </dl>
                    <p className="cf-hashline"><span>SHA-256</span><Ticker text={subjectHash} /></p>
                    <p className="cf-scroll-hint">Scroll to turn the file <span aria-hidden="true">↓</span></p>
                </div>
            </div>
        </Scene>
    );
}

function Finding() {
    return (
        <Scene id="finding" className="cf-finding-scene">
            <div className="cf-finding">
                <p className="cf-kicker">Summary of findings</p>
                <p className="cf-finding-line" style={{ ['--d' as never]: 0.02 }}>
                    Chain of custody is the part of digital forensics I care about most: an investigation is only as good as the record of who touched what, and that record has to survive people who want it changed.
                </p>
                <p className="cf-finding-line" style={{ ['--d' as never]: 0.16 }}>
                    I build with AI assistance and I test what I ship. Each exhibit below says what it does, what it does not do, and how it is tested. A tool that quietly fails is worse than no tool at all.
                </p>
                <Tilt className="cf-counters" max={5}>
                    <div className="cf-counter"><span className="cf-counter-num">04</span><span>exhibits in this file</span></div>
                    <div className="cf-counter"><span className="cf-counter-num">649</span><span>automated tests in the three I wrote</span></div>
                    <div className="cf-counter"><span className="cf-counter-num">03</span><span>public repos you can read</span></div>
                </Tilt>
            </div>
        </Scene>
    );
}

function ExhibitScene({ exhibit }: { exhibit: Exhibit }) {
    return (
        <Scene id={exhibit.id} className="cf-exhibit-scene">
            <article className="cf-exhibit">
                <header className="cf-ex-head">
                    <span className="cf-ex-num">Exhibit {exhibit.num}</span>
                    <span className="cf-ex-tag">{exhibit.tag}</span>
                </header>
                <h2 className="cf-ex-name"><Words text={exhibit.name} /></h2>
                <p className="cf-ex-title">{exhibit.title}</p>
                <ul className="cf-ex-lines">
                    {exhibit.lines.map((line, i) => (
                        <li key={line} className="cf-ex-line" style={{ ['--d' as never]: 0.1 + i * 0.11 }}>
                            <span>{line}</span>
                            <span className="cf-redact" aria-hidden="true" />
                        </li>
                    ))}
                </ul>
                <div className="cf-ex-foot">
                    <div className="cf-ex-meta">
                        {exhibit.meta.map((m) => <span key={m}>{m}</span>)}
                    </div>
                    <p className="cf-ex-limit" style={{ ['--d' as never]: 0.62 }}>
                        <span>What it does not do</span>{exhibit.limit}
                    </p>
                    {exhibit.links.length > 0 ? (
                        <Tilt className="cf-ex-links" max={7}>
                            {exhibit.links.map((link) => (
                                <a key={link.href} className="cf-ex-link" href={link.href} target="_blank" rel="noreferrer noopener">
                                    {link.label}<span aria-hidden="true"> ↗</span>
                                </a>
                            ))}
                        </Tilt>
                    ) : (
                        <p className="cf-ex-links cf-ex-private" style={{ ['--d' as never]: 0.7 }}>No public link · walkthrough on request</p>
                    )}
                </div>
            </article>
        </Scene>
    );
}

function BreakScene() {
    const rows = buildChain(seedTexts);
    const brokenRow = 'Exhibit E-01 sealed · Officer K. Menon ';
    const tamperedHash = sha256(SEED + '|' + brokenRow);

    return (
        <Scene id="break" className="cf-break-scene">
            <div className="cf-break">
                <p className="cf-kicker">Closing beat</p>
                <h2 className="cf-break-title"><Words text="The chain breaks at entry 2" /></h2>
                <span className="cf-stamp" aria-hidden="true">Chain broken</span>
                <ol className="cf-chain cf-chain-scrub">
                    {rows.map((row, i) => {
                        const isBroken = i > 0;
                        return (
                            <li
                                key={row.hash}
                                className={`cf-block cf-block-scrub${isBroken ? ' is-broken' : ''}`}
                                style={{ ['--d' as never]: 0.1 + i * 0.16 }}
                            >
                                <div className="cf-block-top">
                                    <span className="cf-block-index">Entry {i + 1}</span>
                                    <span className={`cf-block-state${isBroken ? ' is-broken' : ''}`}>{isBroken ? 'hash mismatch' : 'verified'}</span>
                                </div>
                                <p className="cf-block-text">{i === 0 ? brokenRow.trim() : row.text}</p>
                                <code className="cf-block-hash">{i === 0 ? tamperedHash.slice(0, 18) : row.hash.slice(0, 18)}…</code>
                            </li>
                        );
                    })}
                </ol>
                <p className="cf-break-verdict">
                    Entry 1 was edited and its own hash fixed up. Every entry after it no longer matches, so the file cannot be trusted from there on.
                </p>
            </div>
        </Scene>
    );
}

export function App() {
    const [flat, setFlat] = useState(true);
    const reduced = useReducedMotion();

    useEffect(() => {
        const check = () => {
            const doc = document.documentElement;
            setFlat(doc.scrollHeight <= window.innerHeight + 80);
        };
        check();
        const t1 = window.setTimeout(check, 250);
        const t2 = window.setTimeout(check, 1200);
        window.addEventListener('resize', check);
        window.addEventListener('load', check);
        return () => {
            window.clearTimeout(t1);
            window.clearTimeout(t2);
            window.removeEventListener('resize', check);
            window.removeEventListener('load', check);
        };
    }, []);

    return (
        <FlatContext.Provider value={flat || reduced}>
            <div className={`cf${flat ? ' is-flat' : ''}${reduced ? ' is-still' : ''}`}>
                <div className="cf-aura" aria-hidden="true" />
                <ProgressRail />
                <div className="cf-topbar">
                    <span className="cf-topbar-case">Case file · {caseNo}</span>
                    <span className="cf-topbar-status">Status: active</span>
                </div>

                <Subject />
                <Finding />

                {exhibits.map((exhibit) => <ExhibitScene key={exhibit.id} exhibit={exhibit} />)}

                <BreakScene />

                <section className="cf-plain">
                    <Reveal>
                        <p className="cf-kicker">Exhibit 05</p>
                        <h2 className="cf-h2">Run the log yourself</h2>
                        <p className="cf-note">The demo that goes with exhibit 01, live on this page.</p>
                    </Reveal>
                    <Reveal delay={80}><ChainDemo /></Reveal>
                </section>

                <section className="cf-plain">
                    <Reveal>
                        <p className="cf-kicker">Subject record</p>
                        <h2 className="cf-h2">Where the subject has been</h2>
                    </Reveal>
                    <ol className="cf-timeline">
                        {timeline.map((item, i) => (
                            <Reveal key={item.what + item.when} delay={i * 70}>
                                <li>
                                    <span className="cf-time-when">{item.when}</span>
                                    <span className="cf-time-what">{item.what}</span>
                                    <span className="cf-time-where">{item.where}</span>
                                </li>
                            </Reveal>
                        ))}
                    </ol>
                </section>

                <section className="cf-plain">
                    <Reveal>
                        <p className="cf-kicker">Capability</p>
                        <h2 className="cf-h2">Toolbox</h2>
                        <p className="cf-note">Listed at the level I can actually defend in an interview.</p>
                    </Reveal>
                    <div className="cf-tools">
                        {toolGroups.map((group, i) => (
                            <Reveal key={group.label} delay={i * 80}>
                                <p className="cf-tool-label">{group.label}</p>
                                <ul className="cf-tool-list">
                                    {group.items.map((item) => <li key={item}>{item}</li>)}
                                </ul>
                            </Reveal>
                        ))}
                    </div>
                </section>

                <section className="cf-plain">
                    <Reveal>
                        <p className="cf-kicker">Certificates</p>
                        <h2 className="cf-h2">On record</h2>
                    </Reveal>
                    <ul className="cf-certs">
                        {certificates.map((cert, i) => (
                            <Reveal key={cert.name} delay={i * 60}>
                                <li>
                                    <span className="cf-cert-name">{cert.name}</span>
                                    <span className="cf-cert-by">{cert.by}</span>
                                </li>
                            </Reveal>
                        ))}
                    </ul>
                </section>

                <section className="cf-plain cf-closing">
                    <Reveal>
                        <p className="cf-kicker">End of file</p>
                        <h2 className="cf-h2">Get in touch</h2>
                        <p className="cf-note">The quickest way to reach me is LinkedIn. Code is on GitHub.</p>
                        <div className="cf-actions">
                            <a className="cf-btn cf-btn-primary" href={links.linkedin} target="_blank" rel="noreferrer noopener">LinkedIn<span aria-hidden="true"> ↗</span></a>
                            <a className="cf-btn" href={links.github} target="_blank" rel="noreferrer noopener">GitHub<span aria-hidden="true"> ↗</span></a>
                        </div>
                        <p className="cf-fineprint">This preview hides my email address and phone number. They go on the version I send to employers.</p>
                    </Reveal>
                </section>

                <footer className="cf-foot">
                    <span>{caseNo}</span>
                    <span>Akshay Shibu · December 2026</span>
                </footer>
            </div>
        </FlatContext.Provider>
    );
}

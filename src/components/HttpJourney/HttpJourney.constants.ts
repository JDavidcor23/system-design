export const COLORS = {
  GREEN: "#00FF41",
  GREEN_BG: "rgba(0,255,65,0.07)",
  GREEN_GLOW: "rgba(0,255,65,0.12)",
  GREEN_DARK: "#1e2a1e",
  GREEN_DIM: "rgba(0,255,65,0.35)",
  TEXT_DARK: "#0d0e0f",
  TEXT_DIM: "rgba(13,14,15,0.5)",
  TEXT_MUTED: "rgba(0,255,65,0.28)",
  BOTTLE_GREEN: "#0d100d",
  BLACK_FADE: "rgba(13,14,15,0.55)",
};

export interface Step {
  id: number;
  label: string;
  sublabel: string;
  color: string;
  bg: string;
  code?: string;
  desc: string;
  packets?: Array<{ num: number; content: string }>;
  binary?: boolean;
  reorder?: boolean;
}

export interface Node {
  id: string;
  label: string;
  x: number;
}

export const STEPS = [
  {
    id: 0, label: "Your JS code", sublabel: "Frontend",
    color: COLORS.GREEN, bg: COLORS.GREEN_BG,
    code: `fetch('/api/messages', {\n  method: 'POST',\n  body: JSON.stringify({\n    msg: 'Hello'\n  })\n});`,
    desc: "You call fetch() in your app. The browser receives this and starts building a request. Nothing has left your device yet."
  },
  {
    id: 1, label: "HTTP wraps it", sublabel: "The envelope",
    color: COLORS.GREEN, bg: COLORS.GREEN_BG,
    code: `POST /api/messages HTTP/1.1\nHost: myserver.com\nContent-Type: application/json\nContent-Length: 16\n\n{"msg": "Hello"}`,
    desc: "HTTP is just a text format. The browser wraps your data: Method + Path on top, Headers below, then a blank line, then your Body."
  },
  {
    id: 2, label: "TCP splits it", sublabel: "Numbered packets",
    color: COLORS.GREEN, bg: COLORS.GREEN_BG,
    packets: [
      { num: 1, content: "POST /api... + Headers" },
      { num: 2, content: '{"msg":' },
      { num: 3, content: '"Hello"}' }
    ],
    desc: "TCP breaks the HTTP text into numbered packets. Each gets a sequence number so they can be reassembled in order even if they arrive scrambled."
  },
  {
    id: 3, label: "Bits on the wire", sublabel: "Binary",
    color: COLORS.GREEN, bg: COLORS.GREEN_BG,
    binary: true,
    desc: "Packets become electrical signals (cable) or radio waves (Wi-Fi). To the wire it's just 1s and 0s — HTTP is what tells us how to read them."
  },
  {
    id: 4, label: "Server reassembles", sublabel: "TCP on server",
    color: COLORS.GREEN, bg: COLORS.GREEN_BG,
    packets: [
      { num: 3, content: '"Hello"}' },
      { num: 1, content: "POST /api... + Headers" },
      { num: 2, content: '{"msg":' }
    ],
    reorder: true,
    desc: "The server OS collects packets, detects they're out of order by their numbers, sorts them, and rebuilds the full HTTP text block."
  },
  {
    id: 5, label: "Server reads it", sublabel: "Your backend code",
    color: COLORS.GREEN, bg: COLORS.GREEN_BG,
    code: `// Server parses the HTTP block:\nMethod:  POST\nPath:    /api/messages\nType:    application/json\n\n// req.body →\n{ msg: "Hello" }`,
    desc: "Your Node.js / Python code reads the HTTP format: finds the Method, the Path, checks the Content-Type, extracts the JSON. Done."
  },
];

export const NODES: Node[] = [
  { id: "browser", label: "Browser", x: 30 },
  { id: "http", label: "HTTP", x: 150 },
  { id: "tcp", label: "TCP", x: 250 },
  { id: "wire", label: "Wire", x: 340 },
  { id: "tcpR", label: "TCP", x: 430 },
  { id: "server", label: "Server", x: 560 },
];

export const NODE_STEP = { browser: 0, http: 1, tcp: 2, wire: 3, tcpR: 4, server: 5 };

export const TABS = ["Journey", "Why HTTP?", "Why TCP?"];

export const HTTP_WHY_POINTS = [
  { icon: "", title: "Common language", body: "Without HTTP, every browser would invent its own format. A Chrome request and a Firefox request would look completely different." },
  { icon: "", title: "Separation of concerns", body: "HTTP only defines the message format. It does not care how the message travels — that is TCP's job." },
  { icon: "", title: "Human readable", body: 'HTTP is just plain text. You can literally read a raw request: "POST /api HTTP/1.1".' },
  { icon: "", title: "Stateless by design", body: "Each request is independent. The server does not need to remember the previous one. This makes it extremely scalable." },
];

export const TCP_ACK_STEPS = [
  { from: "left", pkt: "PKT 1", ack: null, note: "Browser sends the first packet to the server." },
  { from: "right", pkt: null, ack: "ACK 1", note: "Server confirms: 'Got packet 1, send next.'" },
  { from: "left", pkt: "PKT 2", ack: null, note: "Browser sends the second packet." },
  { from: "lost", pkt: "PKT 3", ack: null, note: "Packet 3 gets lost somewhere on the internet." },
  { from: "right", pkt: null, ack: "NACK 3 resend!", note: "Server notices PKT 3 never arrived and asks for it again." },
  { from: "left", pkt: "PKT 3", ack: null, note: "Browser resends only that packet. Delivery guaranteed." },
];

export const TCP_PROBLEMS = [
  { problem: "Packets arrive out of order", solution: "TCP numbers every packet. Receiver sorts them before handing to HTTP.", color: COLORS.GREEN },
  { problem: "A packet gets lost", solution: "Receiver notices the gap in sequence numbers and asks for a resend.", color: COLORS.GREEN },
  { problem: "Packet arrives duplicated", solution: "Receiver sees the same sequence number twice and discards the copy.", color: COLORS.GREEN },
];

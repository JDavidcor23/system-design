/* ═══════════════════════════════════════════════════════════════════════════
   CHAPTER DATA — Central source of truth for all notes
   ═══════════════════════════════════════════════════════════════════════════ */

export const chapters = [
  {
    id: 'ch1',
    number: 1,
    title: 'Scale from Zero to Millions of Users',
    icon: '',
    color: '#7C6AFF',
    sections: [
      {
        id: 'ch1-databases',
        title: 'Why We Use a Database',
        icon: '',
        type: 'note',
        content: {
          summary: 'We use databases so we do not overload the server. We must separate the logic (application) from the data (information like JSON, hashes, etc.).',
          keyPoints: [
            'Separates data storage from application logic',
            'Prevents server overload by offloading data operations',
            'Allows independent scaling of the web tier and the data tier',
            'Structured storage for JSON, hashes, and other data formats',
          ],
          insight: 'Think of it like a restaurant: the chef (server) focuses on cooking, while the pantry (database) stores all ingredients separately. If everyone went to the pantry directly, it would be chaos.',
        },
      },
      {
        id: 'ch1-dns',
        title: 'Why DNS Is Important',
        icon: '',
        type: 'note',
        content: {
          summary: 'DNS helps people find websites because it is too difficult to memorize IP addresses. DNS translates human-friendly domain names into IP addresses.',
          keyPoints: [
            'DNS = Domain Name System, the phonebook of the internet',
            'Translates human-readable names (google.com) → IP addresses (142.250.80.46)',
            'Nobody memorizes IP addresses — DNS solves this',
            'It works hierarchically: Root → TLD (.com) → Authoritative server',
          ],
          insight: 'Imagine having to remember 142.250.80.46 instead of google.com. Now imagine doing that for every website. DNS is the contact list that saves us.',
        },
      },
      {
        id: 'ch1-www-http',
        title: 'WWW, HTTP & HTTPS',
        icon: '',
        type: 'note',
        content: {
          summary: 'Each part of a URL has a specific purpose: www distinguishes the web service, HTTP defines how data is formatted and transmitted, and HTTPS adds encryption.',
          details: [
            {
              term: 'www',
              definition: 'Used to distinguish the website service from other services on the same server (like email or FTP files). It\'s a subdomain convention.',
              color: '#00FF41',
            },
            {
              term: 'HTTP',
              definition: 'The protocol that tells the world how to understand the data. It defines the format: headers, methods, message structure. TCP breaks HTTP messages into packets, the wire carries them as 0s and 1s, then TCP on the other end reassembles and the server interprets: method, headers, protocol, body.',
              color: '#00FF41',
            },
            {
              term: 'HTTPS',
              definition: 'HTTP + TLS encryption. Same protocol, but the data is encrypted before TCP splits it into packets. This prevents anyone in the middle from reading the data.',
              color: '#00FF41',
            },
          ],
        },
      },
      {
        id: 'ch1-http-journey',
        title: 'HTTP Journey — Interactive',
        icon: '',
        type: 'interactive',
      },
      {
        id: 'ch1-ip-address',
        title: 'Why IP Addresses Have Those Numbers',
        icon: '',
        type: 'note',
        content: {
          summary: 'An IP address is just a numerical label assigned to every device on a network. The numbers follow specific rules based on the protocol version (IPv4 or IPv6).',
          keyPoints: [
            'IPv4: 4 groups of numbers (0–255), separated by dots → 192.168.1.1',
            'Each group is 8 bits (1 byte), so 4 groups = 32 bits total',
            '32 bits = ~4.3 billion unique addresses (running out!)',
            'IPv6: 128 bits, written in hexadecimal → 2001:0db8:85a3::8a2e:0370:7334',
            'The number ranges aren\'t random — they\'re constrained by binary math',
          ],
          insight: 'Each number (0–255) is one byte. One byte = 8 bits = 2⁸ = 256 possible values. That\'s why you never see 192.168.1.300 — it exceeds what 8 bits can hold.',
        },
      },
      {
        id: 'ch1-other-pages',
        title: 'Other Types of Web Pages & Languages',
        icon: '',
        type: 'note',
        content: {
          summary: 'HTML is the standard for web pages, but there are other types of content served over the web, and alternative technologies for building interfaces.',
          keyPoints: [
            'HTML is the only language browsers natively render for web pages — everything else compiles to it',
            'SPAs (Single Page Applications) use JavaScript to dynamically change what you see without reloading',
            'WebAssembly (WASM) lets you run C, Rust, or Go code at near-native speed in the browser',
            'XML, JSON, and Markdown are other data formats served over the web, but they aren\'t "page" formats',
            'Frameworks like React, Vue, and Svelte write in JSX/templates but ultimately produce HTML + JS',
          ],
          insight: 'No language has replaced HTML because the entire browser ecosystem is built around it. Instead, we build tools that generate HTML more efficiently. HTML is the output, not the input.',
        },
      },
    ],
  },
];

export function getChapter(id) {
  return chapters.find(c => c.id === id);
}

export function getSection(chapterId, sectionId) {
  const ch = getChapter(chapterId);
  return ch?.sections.find(s => s.id === sectionId);
}

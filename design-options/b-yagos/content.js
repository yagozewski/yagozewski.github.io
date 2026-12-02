/* Shared content for all three design options.
   Facts come from content/index.md, content/setup.md and content/projects/index.md.
   Anything marked draft:true or example:true is placeholder copy to be replaced. */
window.SITE = {
  name: "Yago Tomaszewski",
  handle: "yagozewski",
  role: "data scientist & systems architect",
  city: { label: "Lisbon, PT", map: "https://maps.google.com/?q=Lisbon,Portugal" },
  thesis: "If you model the problem precisely enough, reality has no choice but to follow.",
  about: [
    "I build things that work at scale: optimisation models, computer vision pipelines, and the API layers that carry real transaction volume. Right now that means train inspection scheduling and workshop allocation.",
    "Lately the work has pulled me toward hardware. A Proxmox box in the corner, a 24 GB GPU for local models, and a habit of asking what the next upgrade unlocks.",
    "Off the screen: jiu jitsu, kali eskrima, bouldering, walking very long distances. History and philosophy as operating systems."
  ],
  links: [
    { k: "github", label: "github/yagozewski", href: "https://github.com/yagozewski" },
    { k: "linkedin", label: "linkedin/yago-tomaszewski", href: "https://linkedin.com/in/yago-tomaszewski" },
    { k: "cv", label: "CV.pdf", href: "https://drive.google.com/file/d/1bUIuLJ0cL53P5sW2d32xDOMdl5BjsZja/view" },
    { k: "email", label: "yagozewski@gmail.com", href: "mailto:yagozewski@gmail.com" }
  ],

  posts: [
    {
      slug: "workshop-assignment",
      title: "Allocating trains to workshops is an assignment problem, until it isn't",
      short: "Trains to workshops",
      date: "2026-12-08",
      tags: ["optimisation", "rail", "history"],
      minutes: 7,
      status: "boarding",
      dek: "The textbook version is solvable in polynomial time. Add one capacity constraint and you are in NP-hard territory. Where the line sits, and why it matters to the people who sign off on the plan.",
      full: true
    },
    {
      slug: "what-fits-in-24gb",
      title: "What actually fits in 24 GB of VRAM",
      short: "What fits in 24 GB",
      date: "2026-12-19",
      tags: ["llm", "hardware", "rtx-3090"],
      minutes: 9,
      status: "on time",
      dek: "Parameters times bits over eight, plus the KV cache you forgot about. A worked budget for running local models on one RTX 3090, and the case for a second one.",
      draft: true
    },
    {
      slug: "proxmox-on-a-laptop",
      title: "A Proxmox homelab on a laptop nobody wanted",
      short: "Proxmox on a laptop",
      date: "2027-01-09",
      tags: ["homelab", "proxmox", "self-hosting"],
      minutes: 6,
      status: "on time",
      dek: "An old Dell Inspiron with 32 GB of RAM became the first node. What runs on it, what broke, and what changes when the GPU box joins the cluster.",
      draft: true
    },
    {
      slug: "camino-surface-go",
      title: "Walking the Camino with a Surface Go 2",
      short: "Camino, Surface Go 2",
      date: "2027-01-23",
      tags: ["travel", "linux", "hyprland"],
      minutes: 5,
      status: "delayed",
      dek: "Arch, Hyprland and a 10 inch screen as the only computer for the walk to Santiago. Battery math, what I wrote, and what I should have left at home.",
      draft: true
    },
    {
      slug: "back-to-windows",
      title: "A GTX 1060, a kernel panic, and a retreat to Windows",
      short: "Kernel panic retreat",
      date: "2027-02-06",
      tags: ["linux", "debugging", "hardware"],
      minutes: 4,
      status: "delayed",
      dek: "EndeavourOS on the daily driver lasted until sustained load took the machine down. A post mortem, and the honest reason I stopped digging.",
      draft: true
    }
  ],

  projects: [
    {
      id: "rail-opt",
      name: "Train inspection & workshop allocation",
      state: "running",
      year: "2026",
      tags: ["MILP", "scheduling", "python"],
      text: "My day job, written up in public only at the level of method. Inspection intervals behave like deadlines, workshops behave like knapsacks, and managers want one number they can trust. Write ups will use synthetic data.",
      metric: { k: "problem class", v: "generalised assignment + time windows" }
    },
    {
      id: "llm-node",
      name: "Local LLM node",
      state: "building",
      year: "2026",
      tags: ["RTX 3090", "24 GB", "inference"],
      text: "A dedicated Linux machine for local inference and fine tuning, built around an RTX 3090. Next step: join it to the Proxmox cluster as a second node and decide whether NVLink and a second card are worth it.",
      metric: { k: "VRAM", v: "24 GB, 48 GB if NVLinked" }
    },
    {
      id: "homelab",
      name: "Proxmox homelab",
      state: "running",
      year: "2025",
      tags: ["proxmox", "self-hosting"],
      text: "The old Dell Inspiron (i7, 32 GB) runs Proxmox and a growing list of self hosted services. Becomes node one of a two node cluster when the GPU machine lands.",
      metric: { k: "nodes", v: "1 running, 1 planned" }
    },
    {
      id: "ixalan",
      name: "Explorers of Ixalan digital board",
      state: "shipped",
      year: "2021",
      tags: ["LOVE2D", "Lua", "MtG"],
      text: "A digital board for the Explorers of Ixalan Magic: The Gathering board game. Player markers, a few rules enforced, custom tiles and a bigger island.",
      metric: { k: "engine", v: "LOVE2D" }
    },
    {
      id: "ddr",
      name: "DDR pad from scratch",
      state: "planning",
      year: "2027",
      tags: ["arduino", "sensors", "fabrication"],
      text: "A dance pad for my girlfriend, built from raw materials except the Arduino and the wires. Open questions: pressure sensing, debounce, and how to make it survive actual dancing.",
      metric: { k: "budget", v: "one Arduino, a lot of plywood" }
    },
    {
      id: "remarkable",
      name: "reMarkable local sync",
      state: "running",
      year: "2025",
      tags: ["self-hosting", "reMarkable 2"],
      text: "A Surface Pro 4 bought cheap now runs reMarkable local applications and sync, so notes never need to leave the house.",
      metric: { k: "host", v: "Surface Pro 4, 8 GB" }
    }
  ],

  lab: {
    nodes: [
      { id: "pve-01", name: "Dell Inspiron", role: "Proxmox node 1", cpu: "Intel Core i7", ram: "32 GB", gpu: "integrated", os: "Proxmox VE", state: "up", note: "Old work horse. Hosts the self hosted services." },
      { id: "gpu-01", name: "Compute box", role: "LLM / training node", cpu: "TBD", ram: "TBD", gpu: "NVIDIA RTX 3090 24 GB", os: "Linux", state: "building", note: "Planned second Proxmox node. NVLink pair under consideration." },
      { id: "desk-01", name: "Daily driver", role: "Desktop, 4 monitors", cpu: "Intel Core i5-4590", ram: "24 GB", gpu: "GTX 1060 6 GB", os: "Windows 11", state: "up", note: "Ran EndeavourOS until a kernel panic under load. Fujitsu D3220-A1, B85 chipset." },
      { id: "sync-01", name: "Surface Pro 4", role: "reMarkable sync", cpu: "Intel Core i5", ram: "8 GB", gpu: "integrated", os: "Linux", state: "up", note: "Local reMarkable apps and sync." }
    ],
    carry: [
      { name: "Surface Laptop 3 15\"", spec: "i5, 16 GB", os: "Omarchy", note: "The 3:2 screen is the best thing ever made for reading code." },
      { name: "Surface Go 2", spec: "8 GB", os: "Arch + Hyprland", note: "Main machine for the whole Camino de Santiago." },
      { name: "Galaxy Z Fold7", spec: "phone", os: "Android", note: "Previous Fold's inner screen died. Back on the fold anyway." },
      { name: "Galaxy Watch6 Classic", spec: "watch", os: "Wear OS", note: "Heart rate data from training sessions, eventually a dataset." },
      { name: "reMarkable 2", spec: "e-ink", os: "Codex", note: "Excellent for PDFs and annotation. Wants more integrations." }
    ]
  },

  ideas: [
    { title: "A Marey diagram of a Lisbon train line", why: "Étienne-Jules Marey's 1880s time distance train chart is still the best schedule visualisation ever drawn. Rebuild it from public timetable data.", heat: 5 },
    { title: "Bouldering grades as a Bradley-Terry model", why: "Climber versus problem as a pairwise contest. Sends and fails become comparisons, grades become latent difficulty with uncertainty.", heat: 4 },
    { title: "Training load from a Galaxy Watch on the mats", why: "Jiu jitsu rounds are intervals with no fixed rest. Is heart rate recovery between rounds a better fitness signal than any app score?", heat: 4 },
    { title: "Two 3090s and NVLink", why: "48 GB pooled for 70B class models at 4 bit. Price it against renting, including electricity at Portuguese rates.", heat: 3 },
    { title: "The history of the assignment problem", why: "Kuhn named the Hungarian method after König and Egerváry, then it turned out Jacobi had solved it in the 1800s. A post about credit and rediscovery.", heat: 3 },
    { title: "Kali drill timing with a phone camera", why: "Pose estimation on stick drills. Measure cadence and symmetry instead of guessing.", heat: 2 }
  ],

  now: [
    "Writing the first public post: trains, workshops, and NP hardness.",
    "Speccing the RTX 3090 node and deciding if it joins Proxmox.",
    "Planning the DDR pad sensor layout."
  ],

  quote: { text: "One must still have chaos in oneself to be able to give birth to a dancing star.", src: "Nietzsche, Thus Spoke Zarathustra, Prologue 5" }
};

/* Sample post body. Math pre-rendered to MathML by prerender.js (KaTeX 0.16.9). */
window.SITE.postBody = {"workshop-assignment":"\n<p>Every week a fleet of trains needs inspections, and every inspection needs a workshop slot. The naive framing is the one everyone learns first: trains on one side, workshops on the other, a cost on every edge, pick the cheapest matching.</p>\n<p>Let <span class=\"tex\"><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>x</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>∈</mo><mo stretchy=\"false\">{</mo><mn>0</mn><mo separator=\"true\">,</mo><mn>1</mn><mo stretchy=\"false\">}</mo></mrow><annotation encoding=\"application/x-tex\">x_{ij} \\in \\{0,1\\}</annotation></semantics></math></span></span> say whether train <span class=\"tex\"><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi></mrow><annotation encoding=\"application/x-tex\">i</annotation></semantics></math></span></span> goes to workshop <span class=\"tex\"><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>j</mi></mrow><annotation encoding=\"application/x-tex\">j</annotation></semantics></math></span></span>, and <span class=\"tex\"><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>c</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow><annotation encoding=\"application/x-tex\">c_{ij}</annotation></semantics></math></span></span> be the cost: empty running kilometres plus the hours the train is out of service.</p>\n<div class=\"tex\"><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><munder><mrow><mi>min</mi><mo>⁡</mo></mrow><mi>x</mi></munder><munder><mo>∑</mo><mrow><mi>i</mi><mo>∈</mo><mi>I</mi></mrow></munder><munder><mo>∑</mo><mrow><mi>j</mi><mo>∈</mo><mi>J</mi></mrow></munder><msub><mi>c</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mtext> </mtext><msub><mi>x</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mspace width=\"1em\"/><mtext>s.t.</mtext><mspace width=\"1em\"/><munder><mo>∑</mo><mi>j</mi></munder><msub><mi>x</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mn>1</mn><mtext>  </mtext><mtext>  </mtext><mi mathvariant=\"normal\">∀</mi><mi>i</mi></mrow><annotation encoding=\"application/x-tex\">\\min_{x} \\sum_{i \\in I} \\sum_{j \\in J} c_{ij}\\, x_{ij} \\quad \\text{s.t.} \\quad \\sum_{j} x_{ij} = 1 \\;\\; \\forall i</annotation></semantics></math></span></div>\n<p>If each workshop takes exactly one train, this is the classic assignment problem, and the Hungarian method solves it in <span class=\"tex\"><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>O</mi><mo stretchy=\"false\">(</mo><msup><mi>n</mi><mn>3</mn></msup><mo stretchy=\"false\">)</mo></mrow><annotation encoding=\"application/x-tex\">O(n^3)</annotation></semantics></math></span></span>. Fast, exact, boring. Good.</p>\n<h3>One constraint changes the class</h3>\n<p>Workshops do not take one train. They have hours. Train <span class=\"tex\"><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi></mrow><annotation encoding=\"application/x-tex\">i</annotation></semantics></math></span></span> needs <span class=\"tex\"><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>p</mi><mi>i</mi></msub></mrow><annotation encoding=\"application/x-tex\">p_i</annotation></semantics></math></span></span> hours and workshop <span class=\"tex\"><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>j</mi></mrow><annotation encoding=\"application/x-tex\">j</annotation></semantics></math></span></span> has <span class=\"tex\"><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>j</mi></msub></mrow><annotation encoding=\"application/x-tex\">C_j</annotation></semantics></math></span></span> of them:</p>\n<div class=\"tex\"><span class=\"katex\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><munder><mo>∑</mo><mi>i</mi></munder><msub><mi>p</mi><mi>i</mi></msub><mtext> </mtext><msub><mi>x</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>≤</mo><msub><mi>C</mi><mi>j</mi></msub><mspace width=\"1em\"/><mi mathvariant=\"normal\">∀</mi><mi>j</mi></mrow><annotation encoding=\"application/x-tex\">\\sum_{i} p_i\\, x_{ij} \\le C_j \\quad \\forall j</annotation></semantics></math></span></div>\n<p>That single line turns it into the generalised assignment problem, which is NP-hard. Nothing about the data got bigger. The structure changed. This is the part I find hardest to explain to managers and most important to get right: the difficulty of a planning problem lives in its constraints, not in its size.</p>\n<h3>Then the calendar arrives</h3>\n<p>Inspections are due by kilometres or by days, whichever comes first. Now each assignment also has a time window, and a train that is early to the workshop wastes interval while a late one is not allowed to run. The model stops being a matching and becomes a scheduling problem with a matching inside it.</p>\n<blockquote>The Hungarian method is named for Kőnig and Egerváry, whose work Kuhn built on in 1955. In 2006 it emerged that Jacobi had solved the same problem in a paper published posthumously in 1890. The method was Hungarian, then American, then German. The problem did not care.</blockquote>\n<h3>What I actually ship</h3>\n<p>A MILP for the weekly plan, a greedy repair heuristic for the inevitable mid-week breakdown, and one chart that shows planners the cost of every constraint they asked for. The chart does more work than the solver.</p>\n<p class=\"draft-note\">Sample post. Synthetic framing, no client data.</p>\n"};

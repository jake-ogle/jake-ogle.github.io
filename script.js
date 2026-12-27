'use strict';

const form = document.querySelector('#ask-form');
const input = document.querySelector('#command');
const output = document.querySelector('#ask-output');
const chips = document.querySelectorAll('.chip[data-query]');

const history = [];
let historyPosition = 0;

const answers = [
  {
    match: ['ford', 'adas', 'current', 'now', 'job', 'role', 'work'],
    label: 'Current Role',
    text: 'I’m a Senior Machine Learning Engineer at Ford Motor Company (ADAS DataOps, Dearborn, MI). I work on 20+ PB ADAS filesystems, archival pipelines, storage observability, Kubernetes ML tooling, and cloud data workflows.',
    links: [
      { text: 'Experience timeline ↓', href: '#experience' },
      { text: 'Résumé PDF ↗', href: 'assets/Jacob_Ogle_Resume.pdf' }
    ]
  },
  {
    match: ['project', 'open-source', 'open source', 'github', 'repo', 'metal', 'velox', 'slx', 'mpitk', 'kernel', 'inkling'],
    label: 'Featured Open Source',
    text: 'My flagship public projects span inference engines, agents, HPC tooling, and GPU kernels:\n• metal-lm — C++20 / Metal LLM inference engine with custom MSL kernels\n• velox — zero-dependency Rust coding agent harness for Apple Silicon\n• slx — dependency-free Go TUI for Slurm administrators\n• mpitk — MPI-based filesystem toolkit in Rust\n• kernels — side-by-side CUDA C++ and cuTile GPU kernels\n• inkling-2-mini-silicon — specs, converter & verification suite for Inkling-2-Mini',
    links: [
      { text: 'Browse projects ↓', href: '#projects' },
      { text: 'github.com/jake-ogle ↗', href: 'https://github.com/jake-ogle' }
    ]
  },
  {
    match: ['skill', 'stack', 'tech', 'language', 'tool', 'python', 'rust', 'go', 'c++', 'cuda', 'slurm', 'mpi'],
    label: 'Technical Toolkit',
    text: 'Languages: Python, Go, C/C++, Rust, Bash, SQL, TypeScript\nCompute: Linux, Slurm, MPI, Kubernetes, Apptainer, PyTorch, Metal\nData: Airflow, Beam, DuckDB, PostgreSQL, SQL Server, TimescaleDB\nCloud: GCP, Azure, AWS',
    links: [
      { text: 'Capabilities ↓', href: '#work' },
      { text: 'Full toolkit ↓', href: '#about' }
    ]
  },
  {
    match: ['publication', 'paper', 'research', 'nature', 'pediatric', 'neuroimaging'],
    label: 'Coauthored Publications',
    text: '• Nature Medicine (2026) — Health system learning enables generalist neuroimaging models\n• Pediatric Research (2020) — Genotype-phenotype analysis of 523 patients by genetics evaluation and clinical exome sequencing',
    links: [
      { text: 'Nature Medicine ↗', href: 'https://doi.org/10.1038/s41591-026-04497-1' },
      { text: 'Pediatric Research ↗', href: 'https://pubmed.ncbi.nlm.nih.gov/31618753/' }
    ]
  },
  {
    match: ['education', 'degree', 'school', 'ut', 'austin', 'oregon', 'michigan', 'about', 'bio', 'who'],
    label: 'Background & Education',
    text: 'I’m based in Ann Arbor, Michigan, building infrastructure across clinical research, automotive data, and manufacturing systems.\n\n• M.S. Computer Science (in progress) — University of Texas at Austin\n• Postbaccalaureate CS coursework — Oregon State University\n• B.S. Chemistry — University of Michigan',
    links: [
      { text: 'Background ↓', href: '#about' }
    ]
  },
  {
    match: ['experience', 'career', 'history', 'magna', 'bosch', 'medicine', 'mlins'],
    label: 'Career History',
    text: 'Ford Motor Company (ADAS DataOps) → Michigan Medicine (MLiNS Lab) → Magna International → Bosch / Ford internships → Michigan Medicine (Bielas & Martin Labs).',
    links: [
      { text: 'See timeline ↓', href: '#experience' }
    ]
  },
  {
    match: ['blog', 'writing', 'article', 'post', 'note'],
    label: 'Technical Writing',
    text: 'Articles and engineering notes on software engineering, ML infrastructure, and research computing.',
    links: [
      { text: 'Jump to writing ↓', href: '#blog' }
    ]
  },
  {
    match: ['contact', 'email', 'reach', 'hire', 'linkedin', 'connect'],
    label: 'Contact',
    text: 'Email: jakeogle@umich.edu\nGitHub: github.com/jake-ogle\nLinkedIn: linkedin.com/in/jakeogle',
    links: [
      { text: 'Email jakeogle@umich.edu ↗', href: 'mailto:jakeogle@umich.edu' },
      { text: 'LinkedIn ↗', href: 'https://linkedin.com/in/jakeogle' }
    ]
  },
  {
    match: ['resume', 'résumé', 'cv', 'pdf'],
    label: 'Résumé',
    text: 'You can view or download Jacob Ogle’s current résumé as a PDF.',
    links: [
      { text: 'Open Résumé PDF ↗', href: 'assets/Jacob_Ogle_Resume.pdf' }
    ]
  }
];

function findAnswer(query) {
  const q = query.toLowerCase();
  if (q === 'help') {
    return {
      label: 'Quick Guide',
      text: 'Try asking about:\n• Current role at Ford\n• Featured open-source projects\n• Tech stack and languages\n• Publications or education\n• Contact info or résumé PDF',
      links: [
        { text: 'Projects ↓', href: '#projects' },
        { text: 'Experience ↓', href: '#experience' }
      ]
    };
  }
  let best = null;
  let bestScore = 0;
  for (const entry of answers) {
    let score = 0;
    for (const kw of entry.match) {
      if (q.includes(kw)) score += kw.length;
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  return best || {
    label: 'No Direct Match',
    text: 'Try asking about Ford, projects, tech stack, experience, publications, education, contact, or résumé — or use the navigation links above.',
    links: [
      { text: 'Overview ↓', href: '#work' },
      { text: 'Projects ↓', href: '#projects' },
      { text: 'Contact ↓', href: '#contact' }
    ]
  };
}

function renderAnswer(query, entry) {
  output.replaceChildren();

  const header = document.createElement('div');
  header.className = 'answer-header';

  const label = document.createElement('span');
  label.className = 'answer-query';
  label.textContent = entry.label;

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'answer-close';
  close.textContent = 'Close';
  close.addEventListener('click', () => {
    output.hidden = true;
    output.replaceChildren();
    input.focus();
  });

  header.append(label, close);

  const body = document.createElement('p');
  body.className = 'answer-body';
  body.textContent = entry.text;

  output.append(header, body);

  if (entry.links && entry.links.length) {
    const links = document.createElement('div');
    links.className = 'answer-links';
    for (const item of entry.links) {
      const a = document.createElement('a');
      a.className = 'answer-link';
      a.href = item.href;
      a.textContent = item.text;
      links.append(a);
    }
    output.append(links);
  }

  output.hidden = false;
}

function runQuery(raw) {
  const cleaned = raw.trim();
  if (!cleaned) return;
  history.push(cleaned);
  historyPosition = history.length;
  if (cleaned.toLowerCase() === 'clear') {
    output.hidden = true;
    output.replaceChildren();
    input.value = '';
    return;
  }
  renderAnswer(cleaned, findAnswer(cleaned));
}

if (form && input && output) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    runQuery(input.value);
  });

  input.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    historyPosition = Math.max(0, Math.min(history.length, historyPosition + (event.key === 'ArrowUp' ? -1 : 1)));
    input.value = history[historyPosition] || '';
  });

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const q = chip.dataset.query || chip.textContent;
      input.value = q === 'resume' ? 'Open résumé PDF' : q;
      runQuery(q);
    });
  });
}

const yearEl = document.querySelector('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

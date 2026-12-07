export const categories = [
  'All', '21 cm Cosmology', 'Simulations & Pipelines', 'AI & STEM Evaluation',
] as const;

type Category = Exclude<(typeof categories)[number], 'All'>;

export interface Project {
  title: string;
  context: string;
  categories: Category[];
  summary: string;
  abstract: string;
  methods: string;
  link?: { label: string; url: string };
}

export interface Video {
  id: string;
  title: string;
  category: string;
  thumbnail?: string;
  resources?: { label: string; url: string }[];
}

export const profile: {
  name: string;
  headline: string;
  bio: string;
  email: string;
  github: string;
  scholar: string;
  youtube: string;
  banner: string;
  videos: Video[];
} = {
  name: 'Aadarsh Ojha',
  headline: '21 cm cosmology · Astronomy education',
  bio: 'I study how redshifted neutral hydrogen traces the early Universe. I completed my M.Sc. in Physics at IIT Madras and worked there as a Junior Research Fellow on radio-interferometric power spectra. I now work on Gaia-based stellar metallicity mapping at Ahmedabad University and teach, mentor, and moderate astronomy olympiads.',
  email: 'aadarshojha421@gmail.com',
  github: '',
  scholar: '',
  youtube: '',
  banner: '',
  videos: [],
};

const challenge = { label: 'Collaboration preprint · arXiv:2611.25823', url: 'https://arxiv.org/abs/2611.25823' };

export const projects: Project[] = [
  {
    title: 'Tapered Gridded Estimator',
    context: 'IIT Madras · Junior Research Fellowship · 2025–26',
    categories: ['21 cm Cosmology', 'Simulations & Pipelines'],
    summary: 'Estimating the three-dimensional 21 cm power spectrum directly from radio-interferometric visibilities.',
    abstract: 'I developed and validated a visibility-based estimator of redshifted H I brightness-temperature fluctuations, adapting a GMRT implementation for simulated Murchison Widefield Array observations.',
    methods: 'Taper the effective field of view, grid the visibilities, estimate the three-dimensional power spectrum, and use simulations to test calibration and recovery.',
  },
  {
    title: 'Reconstructing reionization with 21cmFAST',
    context: 'IIT Madras · M.Sc. thesis · 2024–25',
    categories: ['21 cm Cosmology', 'Simulations & Pipelines', 'AI & STEM Evaluation'],
    summary: 'Using simulated SKA-Low power spectra to infer the evolution of the neutral hydrogen fraction.',
    abstract: 'My thesis contributed to SKA Science Data Challenge 3b, which used simulated SKA-Low observations to infer reionization history.',
    methods: 'Generate 21 cm brightness-temperature simulations with 21cmFAST and use an emulator-based inference pipeline to estimate the neutral fraction as a function of redshift.',
    link: challenge,
  },
  {
    title: 'From observing band to power spectrum',
    context: 'SKA-Low · LOFAR comparison',
    categories: ['21 cm Cosmology'],
    summary: 'An instrument comparison informed by my SKA-Low challenge work.',
    abstract: 'The SKA challenge used simulated SKA-Low observations. LOFAR provides a reference for how a different low-frequency array samples redshifted 21 cm emission.',
    methods: 'Convert frequency coverage to redshift and compare spectral window, baseline sampling, and foreground considerations before interpreting a power spectrum.',
    link: challenge,
  },
  {
    title: 'Mapping stellar metallicity with Gaia',
    context: 'Ahmedabad University · Research Associate · 2026–present',
    categories: ['Simulations & Pipelines'],
    summary: 'Using Python to visualize red giant branch morphology across the Magellanic Clouds.',
    abstract: 'I am investigating how the slope and curvature of the red giant branch can help trace spatial variations in stellar metallicity.',
    methods: 'Build colour–magnitude and Hess diagrams, spatially bin stars with Voronoi tessellation, fit red giant branch ridgelines, and evaluate calibration against spectroscopic [Fe/H].',
  },
];

export const outreach = [
  { date: '2026', title: 'National Astronomy Olympiad (NAO)', role: 'Academic moderator · Academic committee member since 2020', detail: 'Olympiad academic and moderation work in Nepal.' },
  { date: '2026', title: 'ICARD school astronomy outreach', role: 'Outreach lead · Ahmedabad University', detail: 'Hands-on activities using sundials, lunar crater models, and constellation projections.' },
  { date: '2025', title: 'Kodaikanal Solar Observatory Summer School', role: 'Participant · Indian Institute of Astrophysics', detail: 'Summer school at the Kodaikanal Solar Observatory.' },
  { date: '2024', title: 'International Olympiad on Astronomy and Astrophysics Junior', role: 'Academic committee member · Astronomy outreach', detail: 'Academic work for IOAA Junior.' },
  { date: '', title: 'IOAA and Open World Astronomy Olympiad (OWAO)', role: 'Instructor · Academic moderator', detail: 'Astronomy Olympiad instruction, practical data-analysis mentoring, and academic moderation.' },
  { date: '', title: 'HBCSE Exposure Camp', role: 'Practical data-analysis mentoring', detail: 'Astronomy data analysis with Python notebooks in JupyterLab.' },
];

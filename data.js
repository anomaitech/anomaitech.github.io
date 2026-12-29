/* ------------------------------------------------------------------
   ALL SITE CONTENT LIVES IN THIS FILE.
   Edit the values below, save, and refresh the page.
   Any section whose list is empty ([]) is hidden automatically.
------------------------------------------------------------------- */
window.SITE = {
  profile: {
    name: "Henok Teklu",
    initials: "HT",
    photo: "", // e.g. "assets/photo.jpg" — leave empty to show initials
    // Hero: the small label, the big headline (*word* is shown in the accent color),
    // and the credential line under the buttons.
    kicker: "Civil Engineering · Hydroinformatics · GeoAI",
    tagline: "Engineering *water infrastructure,* advanced with *AI.*",
    credential: {
      title: "PhD Candidate · Civil Engineering (Hydroinformatics) & Applied AI",
      sub: "Brigham Young University · Alma Mater Europaea",
    },
    citeAs: "Teklu, H.", // your name as it appears in author lists (shown in bold)
    affiliations: [
      { short: "BYU", name: "Hydroinformatics Lab, Brigham Young University" },
      { short: "AMEU", name: "Applied Artificial Intelligence, Alma Mater Europaea" },
    ],
    headline: "Civil & Water Resources Engineer · PhD Candidate",
    subline: "Hydroinformatics · Applied AI",
    location: "Provo, Utah, USA",
    summary:
      "I am a civil and water resources engineer with more than ten years of designing dams, irrigation schemes, and water-supply systems. I now bring AI and satellite Earth observation to the same problems: groundwater, streamflow, and infrastructure design.",
    resume: "", // e.g. "assets/resume.pdf" — leave empty to hide the button
    // Headline numbers shown under the introduction.
    stats: [
      { value: "9 yrs", label: "of water engineering practice" },
      { value: "20,000+ ha", label: "of irrigation command area designed" },
      { value: "2", label: "concurrent PhDs, in civil engineering and applied AI" },
      { value: "5", label: "papers and preprints" },
    ],
    links: [
      { label: "GitHub", url: "https://github.com/anomaitech" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/henok-kiflom-teklu-903a12a5" },
      { label: "Hydroinformatics Lab", url: "https://hydroinformatics.byu.edu/" },
      { label: "Google Scholar", url: "" }, // add your Scholar profile URL
      { label: "Email", url: "mailto:anommltech@gmail.com" },
    ],
  },

  about: [
    "I am a civil engineer specializing in water resources, completing two concurrent PhDs: Civil Engineering (Hydroinformatics) at Brigham Young University and Applied Artificial Intelligence at Alma Mater Europaea.",
    "My research applies AI to civil engineering problems: groundwater assessment, streamflow bias correction, irrigation network design, and pedestrian road safety. The methods include machine learning for satellite Earth observation, continuous-time (liquid) and spiking neural networks, and reinforcement learning. Design experience gives me a practical sense of what a model output means for an infrastructure decision, and of how to check whether it is physically wrong before anyone relies on it.",
    "My engineering career began in Ethiopia, where I spent nine years designing dams, irrigation schemes, water-supply systems, and road drainage structures, from feasibility study through construction supervision.",
  ],

  interests: [
    {
      title: "Water infrastructure design",
      text: "Dams, irrigation networks, and water-supply systems, with terrain-aware tools that speed up layout and sizing.",
    },
    {
      title: "GeoAI & Earth observation",
      text: "Machine learning on satellite data: mapping land cover, crops, and floods from Sentinel-1/2 and satellite embeddings, and estimating groundwater storage change from GRACE/GRACE-FO, GLDAS, CHIRPS, and well records.",
    },
    {
      title: "Road safety",
      text: "Pedestrian detection and crossing-intent prediction from event-based (DVS) cameras.",
    },
    {
      title: "Responsible AI for infrastructure",
      text: "Independent validation, physically consistent models, and engineer-in-the-loop tools.",
    },
    {
      title: "Liquid & spiking neural networks",
      text: "Continuous-time (CfC/LTC) models for irregular hydrologic signals, and event-driven networks for real-time perception.",
    },
    {
      title: "Reinforcement learning",
      text: "Optimization and design decision support for water-resources systems.",
    },
  ],

  skills: [
    {
      group: "Civil & water engineering",
      items: ["Hydrologic & hydraulic modeling", "Flood analysis", "Groundwater modeling", "Irrigation, dam & water-supply design"],
    },
    {
      group: "Hydrologic & hydraulic",
      items: ["HEC-HMS", "HEC-RAS", "HEC-ResSim", "MIKE SHE", "MODFLOW", "GMS", "WMS", "SMS", "WEAP", "WaterCAD", "AutoCAD", "Civil 3D"],
    },
    {
      group: "Earth observation & GIS",
      items: ["GRACE/GRACE-FO", "GLDAS", "ERA5", "CHIRPS", "Sentinel-1/2", "EMIT", "Google Earth Engine", "geemap", "xarray", "rasterio", "GeoPandas", "GDAL", "ArcGIS", "QGIS"],
    },
    {
      group: "Artificial intelligence",
      items: ["Deep learning", "GeoAI", "Liquid neural networks (CfC/LTC)", "Spiking neural networks", "Reinforcement learning", "Time-series imputation", "Matrix completion", "Computer vision", "Vision transformers", "Geospatial foundation models", "Physics-informed ML"],
    },
    {
      group: "AI/ML frameworks",
      items: ["PyTorch", "TensorFlow", "snnTorch", "scikit-learn"],
    },
    {
      group: "Data types",
      items: ["Climate & reanalysis data", "Satellite imagery (optical, radar, gravity)", "Terrain (DEM, LiDAR)", "Event-camera (DVS) streams", "Images & video", "Sparse, noisy sensor time series"],
    },
    {
      group: "Programming & data",
      items: ["Python (NumPy, Pandas)", "R", "SQL (PostgreSQL, PostGIS)", "JavaScript", "Django", "Flutter", "Docker", "Git", "SLURM (HPC)", "Tethys Platform"],
    },
  ],

  projects: [
    {
      title: "CanalForge",
      period: "AI-based automatic irrigation network layout",
      description:
        "An AI-based tool for automatic canal layout. Takes DEM, LiDAR, or survey terrain plus a command area, clusters it into zones, and designs main, secondary, and tertiary canals with reservoirs and pumps, including cut/fill volumes. Fully parametric with real-time regeneration. Validated by partially recreating the 60,000 ha Tendaho scheme (~60 km main canal, 98% coverage).",
      tags: ["Irrigation design", "AI", "Automatic layout"],
      link: "",
      repo: "",
    },
    {
      title: "GEOGloWS Runoff Bias Correction",
      period: "Google-funded · Sep 2026 — Present",
      description:
        "Bias correction of GEOGloWS global streamflow forecasts using an LSTM, applied at the runoff level before routing.",
      tags: ["Streamflow forecasting", "LSTM", "Bias correction"],
      link: "",
      repo: "https://github.com/anomaitech/geoglows_grid_runoff_correction",
    },
    {
      title: "Crop Mapping from Satellite Embeddings",
      period: "GeoAI · Google Earth Engine app",
      description:
        "Maps corn, soybeans, winter wheat, alfalfa, and sorghum across Nebraska, field by field, from Google's AlphaEarth satellite embeddings. A random forest trained on the USDA Cropland Data Layer for 2022 agrees with the USDA map on 91% of held-out samples for 2024, a year it never saw.",
      tags: ["GeoAI", "Satellite embeddings", "Crop mapping"],
      link: "https://legeberew.projects.earthengine.app/view/nebraska-crop-types",
      repo: "",
    },
    {
      title: "Flood Mapping with a Vision Transformer",
      period: "GeoAI · Geospatial foundation model",
      description:
        "Fine-tuned Prithvi-EO-2.0, the NASA/IBM vision transformer pretrained on Landsat and Sentinel-2 imagery, to map flood water from Sentinel-1 and Sentinel-2 on the Sen1Floods11 dataset. It matches a tuned spectral-index baseline on the test set (0.80 vs 0.79 IoU) and beats it on a flood event held out of training (0.77 vs 0.71 IoU).",
      tags: ["GeoAI", "Vision transformer", "Flood mapping"],
      link: "",
      repo: "https://github.com/anomaitech/flood-vit",
    },
    {
      title: "GeoAI Earth Engine Apps",
      period: "GeoAI · Public web apps",
      description:
        "A set of public Earth Engine apps and maps: flood mapping from Sentinel-1 radar (Missouri River 2019, Hurricane Harvey 2017), Great Salt Lake surface water since 1984, irrigated land and crop water use in Utah County, and a 10 m land-cover map of Provo, Utah.",
      tags: ["GeoAI", "Sentinel-1/2", "Google Earth Engine"],
      link: "./geoai.html",
      repo: "",
    },
    {
      title: "Great Salt Lake Basin Groundwater Story",
      period: "Interactive presentation",
      description:
        "A browser-based, map-driven presentation of the groundwater storage trends study for the Great Salt Lake Basin, 2002–2024.",
      tags: ["Groundwater", "GRACE", "Visualization"],
      link: "https://anomaitech.github.io/gslb_presentation/",
      repo: "https://github.com/anomaitech/gslb_presentation",
    },
    {
      title: "GWapp",
      period: "Tethys Platform app",
      description:
        "A groundwater well analysis and visualization app: upload well data as CSV, map columns to a schema, organize by basin, and explore well locations and time series on an interactive map.",
      tags: ["Tethys Platform", "Groundwater", "Web GIS"],
      link: "",
      repo: "https://github.com/anomaitech/tethys_gslb",
    },
    {
      title: "TethysDesk",
      period: "No-code app builder for the Tethys Platform",
      description:
        "Lets water scientists assemble Tethys web apps without writing code. Placed 2nd at the Tethys Foundation Hackathon, Chicago (2026). Developer and maintainer.",
      tags: ["Tethys Platform", "No-code", "Web apps"],
      link: "",
      repo: "",
    },
    {
      title: "Physics-Informed Neural Hydrology",
      period: "Exploratory research",
      description:
        "Differentiable parameter learning (dPL) combined with CfC/LTC architectures for continuous-time, variable-time-step hydrologic modeling.",
      tags: ["Physics-informed ML", "Liquid neural networks", "Hydrology"],
      link: "",
      repo: "",
    },
    {
      title: "Unsupervised Spiking Feature Learning",
      period: "Event-based pedestrian crossing detection",
      description:
        "A single layer of spiking neurons trained with local winner-take-all STDP learns features from unlabelled DVS-PedX event frames; only a linear readout is supervised. Reaches 90.3% accuracy and 0.936 AUROC, within 0.007 AUROC of a fully supervised spiking network.",
      tags: ["Spiking neural networks", "STDP", "Event cameras"],
      link: "https://arxiv.org/abs/2609.31671",
      repo: "https://github.com/anomaitech/anomaitech-unsupervised_snn_pedx",
    },
  ],

  experience: [
    {
      role: "Graduate Research Assistant",
      org: "BYU Hydroinformatics Lab, Brigham Young University",
      url: "https://hydroinformatics.byu.edu/",
      period: "Sep 2024 — Present",
      points: [
        "Develop a seasonality-gated matrix-completion and liquid neural network (MC+LNN) framework to impute multi-decadal groundwater time series from sparse, irregular well observations.",
        "Estimate basin-wide groundwater storage change in the Great Salt Lake Basin by integrating GRACE/GRACE-FO, GLDAS, CHIRPS, and in-situ well data; first-author results validated against an independent GPS-based vertical-displacement estimate.",
        "GEOGloWS (Google-funded): LSTM-based bias correction of global streamflow forecasts, applied at the runoff level before routing.",
        "Extended the GRACE Groundwater Subsetting Tool (GGST) with GLDAS integration on the Tethys web platform.",
      ],
    },
    {
      role: "PhD Research",
      org: "Alma Mater Europaea",
      period: "2023 — Present",
      points: [
        "Develop a convolutional spiking neural network (Conv-SNN) that detects pedestrians and predicts crossing intent in real time from event-based (DVS) cameras.",
        "Investigate reinforcement-learning approaches for water-resources optimization and engineering-design decision support.",
      ],
    },
    {
      role: "Senior Water Resources Engineer",
      org: "Tigray Water Works Study, Design & Supervision Enterprise, Ethiopia",
      period: "2012 — 2021",
      points: [
        "Nine years with the regional water design enterprise, working across the full project cycle: site assessment, feasibility studies, detailed design, drawings and bills of quantities, tender documents, and construction supervision. Irrigation designs totalled more than 20,000 ha of command area.",
        "2017–2020 · Design engineer and project coordinator: hydrologic analysis, hydraulic design, and structural design of three IFAD-funded diversion irrigation projects (Ruba Guzumzum, Gereb Fyaye, Misrar Teli). Coordinated projects end to end: planning, monitoring, reporting, training, and staff and budget management.",
        "2016–2017 · Hydrologist: hydrologic analysis and hydraulic design of bridges and culverts for the Mergahaya and Aditeshi road projects.",
        "2015–2016 · Water supply design engineer: Adigrat Water Supply, including a 62 m earthen dam, a 52 m intake tower, the rising main, 500 m³ reservoirs, and the distribution network.",
        "2013–2015 · Irrigation design engineer: Kaza Irrigation (10,000 ha), Tekeze-Shiraro Pressurized Irrigation (6,000 ha), and Azafurgo Irrigation (4,000 ha).",
        "2013 · Construction supervisor: guided the contractor to design and specification, prepared additional drawings and cost estimates, measured and certified works for payment, and reported progress to the client.",
        "2012–2013 · Design engineer: Welkayt main canal, in collaboration with Oromia Water Works Design and Supervision Enterprise.",
      ],
    },
    {
      role: "Co-founder",
      org: "Bitech and EasyMed, Ethiopia",
      period: "",
      points: [
        "Co-founded two startups in Ethiopia: Bitech, an agriculture company focused on irrigation, and EasyMed, in healthcare.",
        "Served as CEO and CTO, and wrote software as a developer.",
      ],
    },
  ],

  education: [
    {
      role: "PhD Candidate, Civil Engineering (Hydroinformatics)",
      org: "Brigham Young University, USA",
      period: "Expected May 2027",
      text: "Groundwater storage estimation, hydrologic time-series imputation, remote sensing, and AI for water resources. GPA 3.95/4.0.",
    },
    {
      role: "PhD Candidate, Applied Artificial Intelligence",
      org: "Alma Mater Europaea, Slovenia",
      period: "Expected Dec 2027",
      text: "Spiking neural networks and reinforcement learning for civil and environmental systems, including road safety. GPA 9.9/10.",
    },
    {
      role: "MSc, Water & Sustainable Development (Hydroinformatics & Digital Innovation)",
      org: "IHE Delft, Netherlands",
      period: "2024",
      text: "Thesis research: a physics-informed machine learning surrogate model of a distributed hydrological model (MIKE SHE) for climate change impact assessment. Grade 7.6/10.",
    },
    {
      role: "MSc, Software Engineering",
      org: "Sheba University, Ethiopia",
      period: "2017",
      text: "Thesis project: a student information management system. GPA 3.7/4.0.",
    },
    {
      role: "BSc, Water Resources & Environmental Engineering",
      org: "Jimma University, Ethiopia",
      period: "2012",
      text: "Final-year project: the Genale Dawa hydropower project.",
    },
  ],

  publications: [
    {
      group: "Journal & conference papers",
      items: [
        {
          authors: "Teklu, H., Jones, N.L., Williams, G.P., Sowby, R.B., & Serago, J.",
          year: "2026",
          title: "Groundwater Storage Trends in the Great Salt Lake Basin, 2002–2024",
          venue: "Journal of the American Water Resources Association, 62(6), e70163",
          link: "https://doi.org/10.1111/1752-1688.70163",
        },
        {
          authors: "Teklu, H., & Sakhai, M.",
          year: "2026",
          title: "Fast Event-Driven Pedestrian Crossing Detection Using Spiking Neural Networks with Adaptive Modulation",
          venue: "Intelligent Systems Conference (IntelliSys), 357–377",
          link: "https://doi.org/10.1007/978-3-032-35078-7_21",
        },
        {
          authors: "Barbosa, S.A., Jones, N.L., Williams, G.P., Teklu, H., Yidana, S.M., Pulla, S.T., et al.",
          year: "2025",
          title: "A multi-source approach to groundwater storage and recharge assessment in the Volta Basin",
          venue: "Science of the Total Environment, 1001, 180421",
          link: "https://doi.org/10.1016/j.scitotenv.2025.180421",
        },
      ],
    },
    {
      group: "Preprints & in preparation",
      items: [
        {
          authors: "Teklu, H., Sakhai, M., Wielgosz, M., & Mertik, M.",
          year: "2026",
          title: "Pedestrian Crossing Intent Classification From Event-Based Vision Using Convolutional Spiking Neural Networks With Temporal Augmentation",
          venue: "arXiv:2609.13328",
          link: "https://arxiv.org/abs/2609.13328",
        },
        {
          authors: "Teklu, H., Sakhai, M., Mertik, M., & Wielgosz, M.",
          year: "2026",
          title: "Unsupervised Spiking Feature Learning for Event-Based Pedestrian Crossing Detection: Approaching Supervised Accuracy Without Labelled Training Data",
          venue: "arXiv:2609.31671",
          link: "https://arxiv.org/abs/2609.31671",
        },
        {
          authors: "Teklu, H., et al.",
          year: "in preparation",
          title: "Seasonality-gated matrix completion and liquid neural network imputation of groundwater time series",
          venue: "",
          link: "",
        },
      ],
    },
    {
      group: "Conference presentations",
      items: [
        {
          authors: "Teklu, H., & Sakhai, M.",
          year: "2026",
          title: "Fast Event-Driven Pedestrian Crossing Detection Using Spiking Neural Networks with Adaptive Modulation",
          venue: "Paper presentation (virtual), Intelligent Systems Conference (IntelliSys) 2026, Amsterdam, 3–4 September 2026",
          link: "",
        },
        {
          authors: "Teklu, H.",
          year: "2026",
          title: "Groundwater research in the Great Salt Lake Basin", // replace with the exact talk title
          venue: "Presentation, APWA Utah Chapter Conference 2026",
          link: "",
        },
        {
          authors: "Teklu, H., Jones, N., Williams, G.P., & Nelson, J.",
          year: "2025",
          title: "Assessing Groundwater Storage Change in the Great Salt Lake Basin Using GRACE Data with Leakage Correction and In-Situ Well Validation",
          venue: "Poster, AGU Fall Meeting 2025, H31N-1251",
          link: "",
        },
        {
          authors: "Teklu, H.",
          year: "2026",
          title: "Liquid Neural Network–Based Imputation of Missing Groundwater Time Series Under Sparse Observations",
          venue: "Poster, CIROH Developers Conference 2026",
          link: "",
        },
      ],
    },
  ],

  awards: [
    { title: "Academicus Plus Merit Scholarship (€104,000)", issuer: "Alma Mater Europaea", date: "" },
    { title: "2nd Place, Tethys Foundation Hackathon", issuer: "Chicago", date: "2026" },
    { title: "3rd Place, Tethys Foundation Hackathon", issuer: "Tampa", date: "2025" },
    { title: "Graduate Research Assistantship", issuer: "Brigham Young University", date: "" },
    { title: "MENA & Horn of Africa Scholarship", issuer: "IHE Delft", date: "" },
    { title: "Top 10 National Innovation Award", issuer: "Ethiopia", date: "" },
  ],

  // Trainings and summer schools attended. Newest first.
  training: [
    { title: "WaterSoftHack 2026", issuer: "Week-long training on cloud, edge, and hybrid computing for heavy computational models", date: "2026", link: "" },
    { title: "Monitoring Groundwater Changes for Water Resources Management", issuer: "NASA ARSET advanced training · GRACE/GRACE-FO, GLDAS 2.2, and OPERA-DISP", date: "Apr 2025", link: "" },
    { title: "Climate Change AI Summer School 2024", issuer: "Climate Change AI · Virtual", date: "2024", link: "" },
  ],

  // Newest first. The first 8 are shown; the rest sit behind a "Show all" toggle.
  certificates: [
    {
      title: "Microsoft Azure AI Fundamentals — 5 learning paths",
      issuer: "Microsoft Learn · 22 modules",
      date: "", // add the year, e.g. "May 2026"
      link: "https://learn.microsoft.com/en-us/users/henokteklu-9986/",
    },
    { title: "Databricks Fundamentals Accreditation", issuer: "Databricks", date: "Jun 2025", link: "" },
    { title: "AWS Learning: Cloud Essentials", issuer: "Amazon Web Services (AWS)", date: "May 2023", link: "https://www.credly.com/badges/83453d9b-408c-489d-b850-08267d09a4a9/public_url" },
    { title: "Google Cloud Certified", issuer: "Google", date: "Mar 2023", link: "http://adscerts.com/scholar/5B93D295139E6DC" },
    { title: "Postgraduate Program in Artificial Intelligence and Machine Learning", issuer: "Purdue University", date: "Jan – Oct 2022", link: "" },
    { title: "Advanced Deep Learning and Computer Vision", issuer: "Simplilearn", date: "Sep 2022", link: "https://certificates.simplicdn.net/share/thumb_3792618.png" },
    { title: "PGP AI – Deep Learning with TensorFlow and Keras", issuer: "Simplilearn", date: "Aug 2022", link: "https://certificates.simplicdn.net/share/thumb_3665446.png" },
    { title: "Enterprise Design Thinking – Team Essentials for AI", issuer: "IBM", date: "Jun 2022", link: "https://www.credly.com/badges/1ddfc809-4217-48ff-945f-b1a3eeb3b04f/public_url" },
    { title: "Quantum Computing", issuer: "IBM", date: "Jun 2022", link: "https://www.credly.com/badges/70bff2a9-3e42-4715-b514-3be56162f9f7/public_url" },
    { title: "Project Management Fundamentals", issuer: "IBM", date: "Jun 2022", link: "https://www.credly.com/badges/23064ea0-7152-407c-a4d6-b7e349de63dc/public_url" },
    { title: "Enterprise Design Thinking Practitioner", issuer: "IBM", date: "Jun 2022", link: "https://www.credly.com/badges/a0e0996b-a98d-4b16-b1fc-81a1461ee777/public_url" },
    { title: "Internet of Things", issuer: "IBM", date: "Jun 2022", link: "https://www.credly.com/badges/ca12c3c9-e6dc-49de-ae32-b702dccb472b/public_url" },
    { title: "PGP AI – Machine Learning", issuer: "Simplilearn", date: "Jun 2022", link: "https://certificates.simplicdn.net/share/thumb_3532256.png" },
    { title: "Introduction to SQL", issuer: "DataCamp", date: "May 2022", link: "https://www.datacamp.com/statement-of-accomplishment/course/72f5a529fc013fd88d2d73c9d3b0a7087462ce76?share=true" },
    { title: "PGP AI – Data Science with Python", issuer: "Simplilearn", date: "Apr 2022", link: "https://certificates.simplicdn.net/share/thumb_3396826.png" },
    { title: "Predict Using IBM Watson Studio", issuer: "IBM", date: "Apr 2022", link: "https://www.credly.com/badges/7c5bff5b-4e24-4054-8f73-6e4bd1cc5651/public_url" },
    { title: "Healthcare Industry", issuer: "IBM", date: "Apr 2022", link: "https://www.credly.com/badges/fd7822eb-a645-491c-8635-cbe53ef88ab8/public_url" },
    { title: "Government Industry", issuer: "IBM", date: "Apr 2022", link: "https://www.credly.com/badges/b0e7ed54-88af-4f89-8748-17203afb57ba/public_url" },
    { title: "Data Analysis with Python", issuer: "freeCodeCamp", date: "Mar 2022", link: "https://freecodecamp.org/certification/henok37/data-analysis-with-python-v7" },
    { title: "Build Your Car Auction Application on Blockchain", issuer: "IBM", date: "Mar 2022", link: "https://www.credly.com/badges/a5d2f8b8-6192-4638-ac86-cdc9e024ebf1/public_url" },
    { title: "Blockchain Intro", issuer: "IBM", date: "Mar 2022", link: "https://www.credly.com/badges/86ac0a59-e07d-4e91-a754-1d22d981e17c/public_url" },
    { title: "Artificial Intelligence V2", issuer: "IBM", date: "Mar 2022", link: "https://www.credly.com/badges/c42c9fa5-e0c5-467a-8b74-16d815b8f4b9/public_url" },
    { title: "Communicating Insights", issuer: "IBM", date: "Mar 2022", link: "https://www.credly.com/badges/b02c5671-8078-4e26-b826-c21af3b80347/public_url" },
    { title: "Data Classification Models", issuer: "IBM", date: "Mar 2022", link: "https://www.credly.com/badges/89ef2fd7-6463-4437-808e-77a988ab25a1/public_url" },
    { title: "Data Understanding and Preparation", issuer: "IBM", date: "Mar 2022", link: "https://www.credly.com/badges/302b850d-ca0a-48e9-82e1-c2844e8d8278/public_url" },
    { title: "DevOps", issuer: "IBM", date: "Mar 2022", link: "https://www.credly.com/badges/023fd2ad-fff5-485e-b564-8d3d377900c2/public_url" },
    { title: "Data Science Fundamentals", issuer: "IBM", date: "Mar 2022", link: "https://www.credly.com/badges/7af0aeea-bf02-44f9-8cf5-f377ab5352c9/public_url" },
    { title: "Artificial Intelligence Intro", issuer: "IBM", date: "Feb 2022", link: "https://www.credly.com/badges/101ed4f2-267b-434d-83ba-41b2cbc2d6cd/public_url" },
    { title: "Data Science and Analytics", issuer: "IBM", date: "Feb 2022", link: "https://www.credly.com/go/416NOqRT" },
    { title: "Tableau Training", issuer: "Simplilearn", date: "Feb 2022", link: "https://simpli.app.link/EDg5sZE6Jnb" },
    { title: "Python for Data Science", issuer: "IBM", date: "Feb 2022", link: "https://courses.skillsnet.simplilearn.com/certificates/91fcde981e7b478aa1ba9c316caf7578" },
    { title: "PGP AI – Python for Data Science", issuer: "Simplilearn", date: "Feb 2022", link: "https://certificates.simplicdn.net/share/thumb_3253638.png" },
  ],

  contact: {
    text: "I am glad to hear about research collaborations and opportunities in civil and water resources engineering, hydroinformatics, GeoAI, and applied AI.",
    email: "anommltech@gmail.com",
  },
};

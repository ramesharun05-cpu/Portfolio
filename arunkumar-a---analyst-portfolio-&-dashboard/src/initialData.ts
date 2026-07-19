/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, BlogPost, AnalyticsData } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'GST Billing Application',
    description: 'A comprehensive web-based billing platform designed to handle complex tax requirements, including dynamic SGST and CGST calculations, billing history, and invoice export features.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'LocalStorage', 'PDF Generator'],
    category: 'Web App',
    link: '#',
    github: 'https://github.com/arunkumar-a/gst-billing-app',
    views: 142,
    clicks: 48,
    date: '2023-04'
  },
  {
    id: '2',
    title: 'NLP Text Annotation & NER Pipeline',
    description: 'An AI-assisted text annotation suite designed to streamline Named Entity Recognition (NER) and Named Entity Normalization (NEN) workflows with custom Python tokenizers.',
    techStack: ['Python', 'AWS SageMaker', 'SpaCy', 'Flask', 'NLTK'],
    category: 'ML / AI',
    link: '#',
    github: 'https://github.com/arunkumar-a/nlp-annotation-pipeline',
    views: 289,
    clicks: 94,
    date: '2024-02'
  },
  {
    id: '3',
    title: 'Computer Vision 2D/3D Polygon annotator',
    description: 'High-performance interactive tool for 2D/3D bounding boxes, polygon image segmentation, and deep data validation optimized for training datasets.',
    techStack: ['React', 'Canvas API', 'FastAPI', 'PyTorch', 'OpenCV'],
    category: 'ML / AI',
    link: '#',
    github: 'https://github.com/arunkumar-a/cv-polygon-annotator',
    views: 310,
    clicks: 115,
    date: '2024-05'
  },
  {
    id: '4',
    title: 'Operational Productivity Dashboard',
    description: 'A state-of-the-art BI dashboard combining multiple corporate pipelines to track operational efficiency, dataset accuracy, and annotation throughput in real-time.',
    techStack: ['Power BI', 'Tableau', 'SQL Server', 'Excel Macro', 'DAX'],
    category: 'Data Analytics',
    link: '#',
    github: 'https://github.com/arunkumar-a/productivity-dashboard',
    views: 195,
    clicks: 64,
    date: '2023-11'
  }
];

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: '1',
    title: 'Demystifying NER & NEN in Natural Language Processing',
    excerpt: 'How Named Entity Recognition and Normalization extract semantic meaning from highly unstructured text corpora with AWS SageMaker and Python.',
    content: `## The Role of NER/NEN in NLP

Named Entity Recognition (NER) is a core subtask of Natural Language Processing (NLP) that aims to locate and classify named entities mentioned in unstructured text into pre-defined categories such as person names, organizations, locations, medical codes, time expressions, quantities, monetary values, percentages, etc.

However, recognizing an entity is only half the battle. **Named Entity Normalization (NEN)** is the process of mapping these extracted text mentions onto unique identifiers in a structured database or ontology (for example, mapping "Big Blue" and "IBM" to the same company ID).

### Workflow for Entity Pipelines

1. **Preprocessing & Tokenization**: Splitting sentences and normalizing character encoding.
2. **Feature Engineering / Embeddings**: Converting text to high-dimensional vectors.
3. **Model Prediction**: Running a BiLSTM-CRF or Transformer model to tag entities.
4. **Normalization Strategy**: Using fuzzy string matching or vector embeddings to resolve the entities to a standard database of entities.

Optimizing these stages can dramatically boost the precision and consistency of training datasets used in downstream AI/ML solutions.`,
    category: 'NLP',
    readTime: '5 min read',
    publishedAt: '2026-05-12',
    views: 342,
    likes: 89
  },
  {
    id: '2',
    title: 'High-Quality 3D Polygon Segmentation for Autonomous Systems',
    excerpt: 'Key strategies for maintaining rigorous annotation standards, optimizing CV model weights, and automating quality control using Encord.',
    content: `## The Evolution of Image Segmentation

Computer Vision (CV) has advanced rapidly from simple 2D bounding boxes to high-precision polygon segmentation, and now to full 3D point cloud annotations. Autonomous systems rely heavily on pixel-level and voxel-level precision to navigate real-world environments safely.

### The Challenge of Quality Control

In deep learning pipelines, the quality of your training data directly determines your model's maximum performance. Garbage in, garbage out. A single misaligned polygon vertex can confuse an autonomous driving model.

To solve this, advanced workflows incorporate **double-blind reviews, automated intersection-over-union (IoU) evaluations, and rigorous anomaly validation filters**. 

### Tools of the Trade

Using modern suites like AWS SageMaker, Encord, or custom Canvas annotation tools allows teams to:
* Track inter-annotator agreement in real-time.
* Flag low-confidence polygons for immediate expert auditing.
* Feed high-priority error cases back into the training loop via active learning.`,
    category: 'Computer Vision',
    readTime: '7 min read',
    publishedAt: '2026-06-03',
    views: 418,
    likes: 124
  },
  {
    id: '3',
    title: 'Bridging Math and Machine Learning: A Practical Approach',
    excerpt: 'Why linear algebra, calculus, and discrete mathematics are essential pillars for designing modern machine learning models and optimizing algorithms.',
    content: `## Math: The Secret Weapon of Data Scientists

Many developers jump straight into importing PyTorch or Scikit-Learn without understanding the underlying mechanics. While libraries make modeling accessible, a deep mathematical foundation is what separates average analysts from elite AI engineers.

### Core Mathematical Pillars

* **Linear Algebra**: Vectors, matrices, eigenvalues, and Singular Value Decomposition (SVD) are the native language of neural networks and dimensionality reduction.
* **Calculus**: Partial derivatives, gradients, and chain rule power backpropagation during model training.
* **Probability & Statistics**: Bayesian inference, standard distributions, and hypothesis testing form the bedrock of data validation and analysis.

Combining a Bachelor's in Mathematics with computer applications creates a powerful analytical toolkit. It allows you to write highly optimized SQL queries, construct advanced Excel/SPSS analytics, and design custom ML loss functions tailored to complex business cases.`,
    category: 'Data Science',
    readTime: '4 min read',
    publishedAt: '2026-07-01',
    views: 295,
    likes: 95
  }
];

export const INITIAL_ANALYTICS: AnalyticsData = {
  pageViews: 1240,
  resumeDownloads: 184,
  projectClicks: 321,
  blogViews: 1055,
  contactSubmissionsCount: 14,
  viewsByDay: [
    { day: 'Mon', views: 110 },
    { day: 'Tue', views: 145 },
    { day: 'Wed', views: 182 },
    { day: 'Thu', views: 135 },
    { day: 'Fri', views: 195 },
    { day: 'Sat', views: 160 },
    { day: 'Sun', views: 210 }
  ],
  skillInterests: [
    { category: 'Machine Learning', value: 45 },
    { category: 'Data Visualization', value: 30 },
    { category: 'SQL & Database', value: 25 },
    { category: 'Natural Language Processing', value: 40 },
    { category: 'Computer Vision', value: 35 }
  ]
};

export const RESUME_DETAILS = {
  name: 'ARUNKUMAR A',
  title: 'Analyst & Data Scientist',
  location: 'Coimbatore, Tamil Nadu, India',
  phone: '+91 6369507276',
  email: 'ramesharun05@gmail.com',
  linkedin: 'linkedin.com/in/arunkumar-a-929ba9252',
  profile: 'I am a highly motivated and results-driven professional with a strong passion for data science. With 2+ years of experience in NLP and CV projects, I have developed a deep understanding of AI/ML, deep learning concepts, and complex datasets. I am skilled in Python, SQL, Power BI, Tableau, and Excel. I pride myself on being a proactive problem solver, and I am committed to delivering exceptional results while collaborating effectively with cross-functional teams.',
  experience: [
    {
      role: 'Analyst',
      company: 'Objectways Technologies',
      period: '08/2023 – Present',
      location: 'Coimbatore',
      highlights: [
        'Experienced Analyst with a strong background in NLP and Computer Vision projects, specializing in annotation, quality control, and model deployment using AWS SageMaker and Encord. Proficient in NER/NEN, image summarization, and model interpretability, ensuring high data accuracy and consistency.',
        'Skilled in 2D/3D object detection, image segmentation, polygon segmentation and maintaining high-quality standards across AI-driven solutions.',
        'Optimized AI/ML model performance by processing and analyzing extensive structured and unstructured datasets.',
        'Enhanced workflow efficiency and maximized model accuracy via deep data validation, quality assessment, and advanced preprocessing.',
        'Engineered reporting solutions and performance dashboards to visualize key metrics and track operational productivity.',
        'Leveraged SQL to query, filter, and extract large-scale operational data for deep business analysis.',
        'Streamlined data workflows and operational processes, significantly reducing manual data handling and boosting team efficiency.',
        'Facilitated core machine learning pipelines through rigorous training dataset preparation, feature analysis, and result validation.',
        'Partnered with technical and operational teams to align project goals, maintain smooth workflows, and meet strict deadlines.'
      ]
    }
  ],
  skills: [
    { name: 'Python', level: 'Expert', category: 'Languages' },
    { name: 'SQL', level: 'Expert', category: 'Languages' },
    { name: 'HTML', level: 'Intermediate', category: 'Languages' },
    { name: 'Machine learning', level: 'Advanced', category: 'AI/ML' },
    { name: 'AI Tool', level: 'Advanced', category: 'AI/ML' },
    { name: 'Power BI', level: 'Expert', category: 'Visualization' },
    { name: 'Tableau', level: 'Advanced', category: 'Visualization' },
    { name: 'Advanced Excel', level: 'Expert', category: 'Visualization' },
    { name: 'Communication & Presentation', level: 'Advanced', category: 'Soft Skills' },
    { name: 'Creativity thinking', level: 'Advanced', category: 'Soft Skills' }
  ],
  education: {
    degree: 'Bachelor of Mathematics with Computer Application',
    score: '81%',
    college: 'Sri Ramakrishna College of Arts and Science',
    period: '2020 – 2023',
    location: 'Coimbatore'
  },
  certificates: [
    'Attended a training session conducted by Tech Mahindra.',
    'Participated in the "TCS iON Career Edge - Young Professional" program sponsored by Tata Consultancy Services (TCS).',
    'Completed job-oriented courses on "Introduction to SQL Programming" and "SPSS & Advanced Excel" with an A+ grade during academic years, along with a value-added course on "Data Analytics using Python."'
  ]
};

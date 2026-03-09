import {createClient} from '@sanity/client'


const client = createClient({
  projectId: 'm2fbgni0',
  dataset: 'production',
  useCdn: false,
  token: 'skTyDphqptbLPs6rVlVd0y5DrcI9EeJDF07iwieIrgetUZ2CAok5nfk6CD5kAGcrE8R1evdDAJxGmpCnBuHwlFgEImYBiQldp7hdavOQ0XHnD2afDQVdZtLVZZOAvbwbDtTZ02yo67mpf4TJCxEyioSILUxIjMpoxM8ljltTS8xaZd4YLCuu',
  apiVersion: '2026-02-12',
})

const heroSlides = [
  {
    _type: 'heroSlide',
    tagline: 'COMPUTATIONAL CHEMISTRY',
    title: 'Advancing Molecular Discovery',
    description: 'Exploring reaction mechanisms and designing catalysts through computational methods',
    link: '/research',
    linkLabel: 'Explore Research',
    order: 1,
  },
  {
    _type: 'heroSlide',
    tagline: 'MACHINE LEARNING',
    title: 'AI-Driven Catalyst Design',
    description: 'Leveraging machine learning for predicting enantioselectivity and reaction outcomes',
    link: '/publications',
    linkLabel: 'View Publications',
    order: 2,
  },
  {
    _type: 'heroSlide',
    tagline: 'COLLABORATIVE RESEARCH',
    title: 'Global Scientific Partnerships',
    description: 'Working with leading research groups worldwide to advance chemical sciences',
    link: '/research#collaborative',
    linkLabel: 'Our Collaborators',
    order: 3,
  },
]

const researchAreas = [
  {
    _type: 'researchArea',
    title: 'Asymmetric Multi-Catalytic Reactions',
    description: 'Asymmetric reactions involving transition metal catalysts and organocatalysts. Origin of enantioselectivity and catalyst design.',
    focusAreas: ['Cooperative dual catalysis', 'Stereodivergent reactions', 'Transition state modeling', 'Enantioselectivity prediction'],
    icon: 'Atom',
    order: 1,
  },
  {
    _type: 'researchArea',
    title: 'Mechanistic Studies on C-H Bond Activation Reaction',
    description: 'Role of additives and solvents. Rational modifications to catalysts and substrates.',
    focusAreas: ['C–H functionalization', 'Cross-coupling mechanisms', 'Hydroformylation of cyclopropenes', 'Organometallic intermediates'],
    icon: 'FlaskConical',
    order: 2,
  },
  {
    _type: 'researchArea',
    title: 'Machine Learning in Catalysis',
    description: 'Prediction of reaction outcome. Artificial intelligence (AI)-enabled catalyst design.',
    focusAreas: ['Molecular descriptors', 'Enantioselectivity prediction', 'Catalyst screening', 'Hybrid DFT + ML workflows'],
    icon: 'BrainCircuit',
    order: 3,
  },
]

const newsItems = [
  {_type: 'newsItem', text: 'Paper on enantioselective hydroformylation of trisubstituted cyclopropenes published in Nature Communications', year: 2024, order: 1},
  {_type: 'newsItem', text: 'Collaborative work with Prof. Xumu Zhang (SUSTech) on chiral quaternary cyclopropanes', year: 2024, order: 2},
  {_type: 'newsItem', text: 'Collaborative study with Prof. Erick Carreira (ETH Zurich) on noncovalent interactions in alcohol desymmetrization', year: 2024, order: 3},
  {_type: 'newsItem', text: 'Prof. Sunoj honoured with the National Teacher Award 2023 by the Hon\'ble President of India at Vigyan Bhawan, New Delhi', year: 2023, order: 1},
  {_type: 'newsItem', text: 'Paper on noncovalent interactions in enantioselective desymmetrization published in J. Am. Chem. Soc.', year: 2023, order: 2},
  {_type: 'newsItem', text: 'New PhD scholars joined the RBS Group', year: 2023, order: 3},
  {_type: 'newsItem', text: 'Unified ML protocol for asymmetric catalysis published in Proc. Natl. Acad. Sci. USA (PNAS)', year: 2020, order: 1},
  {_type: 'newsItem', text: 'Machine learning approach for catalyst design and enantioselectivity prediction receives wide attention', year: 2020, order: 2},
  {_type: 'newsItem', text: 'Insights into cooperativity in proline and cinchona-thiourea dual organocatalysis published in Chemical Science', year: 2018, order: 1},
  {_type: 'newsItem', text: 'Invited talk at Gordon Research Conference', year: 2018, order: 2},
  {_type: 'newsItem', text: 'Collaborative work with Prof. D. Maiti on meta-C–H activation published in Chemical Science', year: 2016, order: 1},
  {_type: 'newsItem', text: 'Intrinsic reactivity of diazo compounds in C–H insertion published in JACS', year: 2016, order: 2},
  {_type: 'newsItem', text: 'Origin of stereodivergence in cooperative asymmetric catalysis published in J. Am. Chem. Soc.', year: 2015, order: 1},
  {_type: 'newsItem', text: 'Prof. Sunoj awarded the Shanti Swarup Bhatnagar Prize in Chemical Sciences', year: 2013, order: 1},
  {_type: 'newsItem', text: 'Transition-state models for chiral induction in asymmetric catalysis published in Acc. Chem. Res.', year: 2012, order: 1},
]

const publications = [
  {_type: 'publication', title: 'Chemo-, regio- and enantioselective hydroformylation of trisubstituted cyclopropenes: access to chiral quaternary cyclopropanes', journal: 'Nature Communications', doi: '10.1038/s41467-024-50689-z', authors: 'Li S, Zhang D, Purushothaman A, Lv H, Shilpa S, Sunoj RB, Li X, Zhang X', year: 2024, featured: true, themes: ['Asymmetric Catalysis', 'Transition Metal Catalysis']},
  {_type: 'publication', title: 'Role of Noncovalent Interactions in Inducing High Enantioselectivity in an Alcohol Desymmetrization Reaction', journal: 'J. Am. Chem. Soc.', doi: '10.1021/jacs.3c06131', authors: 'Ghosh S, Changotra A, Petrone DA, Isomura M, Carreira EM, Sunoj RB', year: 2023, featured: true, themes: ['Noncovalent Interactions', 'Asymmetric Catalysis']},
  {_type: 'publication', title: 'A unified machine-learning protocol for asymmetric catalysis as a proof of concept demonstration using asymmetric hydrogenation', journal: 'Proc. Natl. Acad. Sci. USA', doi: '10.1073/pnas.1916392117', authors: 'Ahneman DT, Estrada JG, Lin S, Dreher SD, Doyle AG', year: 2020, featured: true, themes: ['Machine Learning', 'Asymmetric Catalysis']},
  {_type: 'publication', title: 'Two chiral catalysts in action: insights into cooperativity and stereoselectivity in proline and cinchona-thiourea dual organocatalysis', journal: 'Chemical Science', doi: '10.1039/C8SC03078B', authors: 'Bhaskararao B, Sunoj RB', year: 2018, themes: ['Organocatalysis', 'Asymmetric Catalysis']},
  {_type: 'publication', title: 'Directing group assisted meta-hydroxylation by C–H activation', journal: 'Chemical Science', doi: '10.1039/C5SC04060C', authors: 'Maji A, Bhaskararao B, Singha S, Sunoj RB, Maiti D', year: 2016, themes: ['C-H Activation', 'Transition Metal Catalysis']},
  {_type: 'publication', title: 'What Is the Intrinsic Reactivity of a Diazo Compound in Catalytic Insertion into C–H Bonds?', journal: 'J. Am. Chem. Soc.', doi: '10.1021/jacs.6b05834', authors: 'Changotra A, Sunoj RB', year: 2016, themes: ['C-H Activation', 'Computational Chemistry']},
  {_type: 'publication', title: 'Origin of Stereodivergence in Cooperative Asymmetric Catalysis with Simultaneous Involvement of Two Chiral Catalysts', journal: 'J. Am. Chem. Soc.', doi: '10.1021/jacs.5b05902', authors: 'Bhaskararao B, Sunoj RB', year: 2015, themes: ['Asymmetric Catalysis', 'Organocatalysis']},
  {_type: 'publication', title: 'Transition-State Models for Understanding the Origin of Chiral Induction in Asymmetric Catalysis', journal: 'Acc. Chem. Res.', doi: '10.1021/ar2002906', authors: 'Sunoj RB', year: 2012, themes: ['Computational Chemistry', 'Asymmetric Catalysis']},
  {_type: 'publication', title: 'Organoselenium chemistry: role of intramolecular interactions', journal: 'Chemical Reviews', doi: '10.1021/cr900352j', authors: 'Mukherjee AJ, Zade SS, Singh HB, Sunoj RB', year: 2010, themes: ['Noncovalent Interactions', 'Computational Chemistry']},
]

async function migrate() {
  console.log('Starting migration...')

  try {
    console.log('Migrating hero slides...')
    for (const slide of heroSlides) {
      await client.create(slide)
    }

    console.log('Migrating research areas...')
    for (const area of researchAreas) {
      await client.create(area)
    }

    console.log('Migrating news items...')
    for (const news of newsItems) {
      await client.create(news)
    }

    console.log('Migrating publications...')
    for (const pub of publications) {
      await client.create(pub)
    }

    console.log('Migration completed successfully!')
  } catch (error) {
    console.error('Migration failed:', error)
  }
}

migrate()

export const products = [
  {
    name: 'Witness System',
    category: '01 / Behavioral experiment instruments',
    stage: 'In development',
    summary: 'Witness Engine and Witness Rig: software and hardware for the same experiment.',
    body: 'Witness System connects a software and computational core with a configurable physical research setup.',
    detail: 'Engine handles computation and algorithms. Rig contains the Frame, Arena and Sense layers. Witness Cube is the reference configuration: a 700 mm frame, a 30 cm glass arena and five hardware-triggered cameras.',
    media: {
      type: 'image',
      src: '/assets/products/witness/rig-commercial-web.webp',
      alt: 'Commercial render of the Witness Rig assembly with its anodized frame, central glass arena and synchronized cameras.',
      caption: 'Witness Rig — commercial assembly render.',
    },
  },
  {
    name: 'Witness Engine',
    parent: 'Witness System',
    category: '01.1 / Computation & algorithms',
    stage: 'Research prototype',
    summary: 'The software and algorithmic core of Witness System.',
    body: 'Software for processing experimental recordings, generating a 3D model of the animal with anatomical keypoints and kinematics, and reviewing experiments in 3D.',
    detail: 'Digital-twin reconstruction and replay form part of the software layer. Initial internal demonstrations completed.',
    media: {
      type: 'image',
      src: '/assets/products/witness/engine-workspace-web.webp',
      alt: 'Witness Engine workspace showing 3D trajectory trails, kinematics charts, and anatomical keypoint controls.',
      caption: 'Witness Engine — live 3D trajectory and kinematics interface.',
    },
  },
  {
    name: 'Witness Rig',
    parent: 'Witness System',
    category: '01.2 / Hardware & environment',
    stage: 'Prototype',
    summary: 'The physical setup: Witness Frame, Witness Arena and Witness Sense.',
    body: 'A configurable hardware platform that brings together mechanical structure, the experimental space and data acquisition.',
    detail: 'Frame defines the mechanics and physical reference; Arena defines the experimental space; Sense handles cameras, sensors, synchronization and acquisition.',
    media: {
      type: 'image',
      src: '/assets/products/witness/rig-commercial-web.webp',
      alt: 'Commercial 3D render of the complete Witness Rig, including anodized frame, central arena and camera mounts.',
      caption: 'Witness Rig — commercial assembly render.',
    },
  },
  {
    name: 'Miniscope V4 Evo',
    category: '02 / Neuroimaging instruments',
    stage: 'Bench prototype',
    summary: 'High-frame-rate neural imaging in freely moving animals.',
    body: 'Blux’s high-frame-rate edition based on the open-source Miniscope V4 design from UCLA’s Aharoni Lab. The kit pairs the 2.6 g head unit and MiniDAQ acquisition board with BLUX Miniscope HFR software (120 Hz full-field recording; up to 894 fps at a quarter field in in-house measurements) and mounting accessories.',
    detail: 'For laboratories investigating brain activity and behavior during reward seeking, learning, and spontaneous movement. Initial in-house imaging tests are underway.',
    media: {
      type: 'image',
      src: '/assets/products/miniscope-v4-photo.jpg',
      alt: 'Photograph of the assembled Blux Miniscope V4 Evo headstage prototype.',
      caption: 'Miniscope V4 Evo — assembled hardware photograph.',
    },
  },
  {
    name: 'Blux Research Agent',
    category: '03 / Research workflows',
    stage: 'Prototype',
    summary: 'More attention for the questions that matter.',
    body: 'A research agent for organizing experimental files and metadata, invoking processing tools, and tracking outputs throughout a workflow.',
    detail: 'For researchers working with data-intensive experiments, particularly video-based biology and animal-behavior studies. Currently at prototype stage.',
    media: null,
  },
];

export const topLevelProducts = products.filter(product => !product.parent);
export const productAliases = {
  '/products/miniscope-v4': '/products/miniscope-v4-evo',
  '/products/miniscope-v4evo': '/products/miniscope-v4-evo',
  '/products/multi-cam-witness-system': '/products/witness-rig',
  '/products/experimental-digital-twin': '/products/witness-engine',
};

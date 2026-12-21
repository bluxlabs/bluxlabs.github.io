// Product facts shown on the product pages: specifications, configurations and options.
// Source of record: the Blux product library (product-library/, 2026-11-26). Only values marked
// there as published, user-confirmed, specification-sheet or vendor-nominal belong in this file.
// Internal test figures, simulation results, synchronization accuracy and pricing do not.

const witnessCube = {
  id: 'reference-configuration', chapter: 'Witness Cube',
  eyebrow: 'Reference configuration',
  title: 'Witness Cube.',
  intro: 'The reference configuration. Each system is configured around the experiment; these are the starting values.',
  rows: [
    ['Frame', '2020 aluminium extrusion, 700 × 700 × 700 mm'],
    ['Arena', 'Square glass tank, 30 × 30 × 30 cm outside, 5 mm wall'],
    ['Cameras', 'Five: one top-down, four at the corners facing the arena centre'],
    ['Camera type', 'Basler ace 2 GigE with a 4 mm C-mount lens; the model is selected for each plan'],
    ['Synchronization', 'Hardware trigger, wired for the selected camera model'],
    ['Software', 'Witness Engine: 3D model of the animal, anatomical keypoints and kinematics, with JSON and CSV export'],
  ],
  figures: [{
    src: '/assets/products/witness/cube-v21.webp', width: 1600, height: 1440, tone: 'light',
    alt: 'Model render of the Witness Cube: a black cubic extrusion frame around a glass tank, with one camera above, four cameras at the lower corners and a cable commutator on the roof beam.',
    caption: 'Witness Cube with five cameras and a Miniscope cable commutator · Model render',
  }],
  notes: ['Dimensions are design values. Camera resolution and frame rate follow the selected model.'],
};

const witnessOptions = {
  id: 'options',
  eyebrow: 'Options & customization',
  title: 'Sized and equipped for the task.',
  intro: 'Tell us the recording volume, the functions you need and your target parameters. We assess camera models, dimensions and achievable specifications before the build.',
  groups: [
    ['Witness Frame', [
      'Length, width and height built to the setup and the room',
      'Functional zones laid out to follow the experimental procedure',
      'Insert panels in several colours and materials, including infrared-transmitting black acrylic',
      'Optional robotic arm for positioning a camera or handling objects in the arena; specified per task',
    ]],
    ['Witness Arena', [
      'Cylindrical glass tank, a custom arena, or a fitting designed around your existing arena',
      'Light-tight panels with a programmable light–dark cycle for light-avoidance, jet-lag and circadian studies',
      'Task components, manual or automatic: timed food and water delivery; placing, removing and moving objects',
    ]],
    ['Witness Sense', [
      'Infrared night-vision cameras for recording in the dark',
      'Infrared depth cameras when depth data is required',
      'High-frame-rate, network or USB cameras, selected to the requirement',
    ]],
  ],
};

const witnessDelivery = {
  id: 'delivery',
  eyebrow: 'Customization',
  title: 'Custom-built for your experiment.',
  intro: 'Beyond the reference configuration, Blux designs and builds custom frames, arenas and task devices for a specific experiment. Custom devices can connect to Witness System; the exact functions are defined for each project.',
  steps: [
    ['Describe the experiment', 'A new experiment or an existing one: the animals, the space, what has to be recorded.'],
    ['Review the plan', 'We assess camera models, dimensions and functions, and reply with the specifications we can achieve.'],
    ['Design and build', 'Blux designs and produces the complete system.'],
    ['Delivery', 'The system arrives complete, with software and hardware configured for the same experiment.'],
  ],
};

export const productFacts = {
  'Miniscope V4Evo': [
    {
      id: 'specifications', chapter: 'Specifications',
      eyebrow: 'Specifications',
      title: '2.6 g on the head.\nA millimetre in view.',
      intro: 'A head-mounted single-photon widefield fluorescence microscope. An electrowetting lens focuses electronically, and one thin coaxial cable carries power, control and images.',
      rows: [
        ['Imaging', 'Single-photon widefield fluorescence'],
        ['Mass', '2.6 g'],
        ['Height', '22 mm'],
        ['Field of view', '≥ 1 mm diameter'],
        ['Working distance', 'Approx. 1 mm'],
        ['Electronic focus', '±200 µm, electrowetting lens with no moving parts'],
        ['Optics', 'Achromatic lens set; three lens configurations'],
        ['Image sensor', 'onsemi PYTHON 480, global shutter'],
        ['Image output', '608 × 608 px at up to 30 fps; higher-rate presets with BLUX Miniscope HFR'],
        ['Head orientation', 'Bosch BNO055 9-axis absolute orientation sensor'],
        ['Connection', 'Single coaxial cable (U.FL) for power, control and data; no soldering'],
      ],
      notes: [
        'Design specifications from the Miniscope V4 specification sheet 1.0 (optics and mechanics V4.2, electronics V4.41).',
        'Miniscope V4Evo is Blux’s high-frame-rate edition based on the open-source Miniscope V4 design by the Aharoni Lab, UCLA. Blux adds the BLUX Miniscope HFR acquisition software (120 Hz continuous full-field recording; up to 894 fps at a quarter field in in-house measurements), assembly and delivery.',
      ],
    },
    {
      id: 'acquisition',
      eyebrow: 'Acquisition software',
      title: 'BLUX Miniscope HFR.',
      intro: 'Blux’s acquisition software crops on the sensor, so only the selected region is captured and the frame rate can rise as the region narrows.',
      table: {
        caption: 'High-frame-rate presets',
        head: ['Requested frame rate', 'Capture region'],
        rows: [['30 / 60 / 120 fps', '608 × 608 px'], ['240 fps', '304 × 304 px'], ['480 fps', '256 × 256 px'], ['720 fps', '192 × 192 px'], ['1000 fps', '160 × 160 px']],
      },
      rows: [
        ['Recording', 'Lossless compressed video, verified against the raw frames'],
        ['Playback', 'Images with timestamps, head orientation and diagnostic events'],
        ['Focus scans', 'Z-stack control, with scan events linked to image numbers'],
        ['Frame-rate readout', 'The interface shows the frame rate actually received'],
        ['Platform', 'x86-64 NixOS'],
      ],
      notes: ['Preset values are requested frame rates. The received rate depends on the setup and is shown during acquisition.'],
    },
    {
      id: 'kit',
      eyebrow: 'In the kit',
      title: 'From head unit to recorded file.',
      rows: [
        ['Head unit', 'Excitation, emission and objective modules on a rigid-flex circuit board'],
        ['Objective lenses', 'Achromatic lens set; choose one of three configurations'],
        ['Baseplate', 'Two mounting options, each with a protective cap'],
        ['Stereotaxic holder', 'Straight or rotated'],
        ['Acquisition', 'MiniDAQ acquisition board (USB) and coaxial cable'],
        ['Software', 'BLUX Miniscope HFR'],
        ['Optional', 'GRIN lens, 1.0 mm diameter, 5 mm or 10 mm long'],
      ],
      figures: [
        {src: '/assets/products/miniscope-photo-kit.webp', width: 1600, height: 889, tone: 'light', alt: 'Photograph of the MiniDAQ acquisition board with its coiled coaxial cable beside the Miniscope head unit.', caption: 'Head unit, MiniDAQ board and coaxial cable · Photograph, background replaced; product unaltered'},
      ],
      notes: ['With Witness System, Miniscope records neural activity while Witness records behavior from several views in the same arena. How the two recordings are aligned in time is specified for each experiment.'],
    },
  ],
  'Witness Engine': [
    {
      id: 'outputs', chapter: 'Outputs',
      eyebrow: 'What Engine produces',
      title: 'A 3D model you can\nmeasure and hand on.',
      intro: 'Witness Engine generates a 3D model of the animal, places anatomical keypoints on it and turns their movement into kinematic measures.',
      rows: [
        ['3D model', 'A surface model of the animal for each frame, shown inside the digital scene of the rig. Measured regions and filled-in regions are marked separately.'],
        ['Keypoints', 'Anatomical keypoints aligned with the 3D surface. Low-confidence and occluded points are left out.'],
        ['Kinematics', '2D speed, 3D height, 2D and 3D acceleration and 3D speed, computed from the recorded timestamps. Gaps stay gaps; nothing is interpolated across them.'],
        ['Export', 'JSON and CSV. Each point keeps its confidence value.'],
        ['Project packages', 'A project package carries the frames, per-frame models, keypoints, calibration and original timestamps, with a checksum for every file. It opens on another computer without the original recording.'],
        ['Data location', 'Projects and analysis results are stored on the local computer.'],
        ['Interface', 'Desktop application in English, Chinese and Spanish'],
        ['Subjects', 'Single mouse. Other species are assessed per project.'],
      ],
      figures: [
        {src: '/assets/products/witness/engine-replay.webp', width: 1800, height: 881, tone: 'dark', wide: true, alt: 'Witness Engine screenshot: a recorded top-view frame with coloured keypoints on a rodent, beside the 3D model of the same frame inside the digital rig.', caption: 'Recorded frame with keypoints, and the 3D model of the same frame · Software screenshot'},
        {src: '/assets/products/witness/engine-trajectory.webp', width: 1270, height: 1040, tone: 'dark', alt: 'Witness Engine screenshot: the 3D trajectory of the nose keypoint drawn inside the arena volume.', caption: '3D trajectory of the nose keypoint · Software screenshot'},
        {src: '/assets/products/witness/engine-kinematics.webp', width: 556, height: 508, tone: 'dark', alt: 'Witness Engine screenshot: curves for 2D speed, 3D height, 2D acceleration and 3D speed of the nose keypoint.', caption: 'Kinematic curves for the nose keypoint · Software screenshot'},
      ],
    },
  ],
  'Witness Rig': [witnessCube, witnessOptions],
};

export const witnessSystemFacts = [witnessCube, witnessDelivery];

const chapters = [
  {
    id: "force",
    number: 1,
    title: "Force and Laws of Motion",
    file: "force_laws_of_motion_interactive.html",
    area: "Physics",
    summary: "Forces, inertia, Newton's laws, momentum, conservation, and a complete force sandbox.",
    topics: [
      ["forces", "Balanced and Unbalanced Forces"],
      ["law1", "The Law of Inertia"],
      ["law2", "Force = Mass x Acceleration"],
      ["law3", "Action and Reaction"],
      ["momentum", "Momentum: p = mv"],
      ["conservation", "Conservation of Momentum"],
      ["lab", "Physics Sandbox"],
      ["quiz", "Chapter Quiz"]
    ]
  },
  {
    id: "sound",
    number: 2,
    title: "Sound",
    file: "sound_chapter.html",
    area: "Physics",
    summary: "Production, propagation, wave properties, echo, ultrasound, SONAR, the human ear, and revision.",
    topics: [
      ["sec1", "Production and Propagation"],
      ["sec2", "Characteristics of Sound Waves"],
      ["calcSection", "Formula Calculators"],
      ["sec4", "Reflection, Echo and Reverberation"],
      ["sec5", "Range of Hearing"],
      ["sec6", "Ultrasound and SONAR"],
      ["sec7", "Human Ear"],
      ["sec8", "All Formulas"],
      ["sec9", "Quick Quiz"]
    ]
  },
  {
    id: "gravitation",
    number: 3,
    title: "Universal Gravitation",
    file: "universal_gravitation_interactive.html",
    area: "Physics",
    summary: "Universal law of gravitation, gravity simulators, Kepler's laws, pressure, buoyancy, formulas, and quiz.",
    topics: [
      ["theory", "Universal Law of Gravitation"],
      ["simulators", "Explore Gravity in Action"],
      ["kepler", "Kepler's Laws"],
      ["buoyancy", "Thrust, Pressure and Archimedes"],
      ["formulae", "All Formulas"],
      ["quiz", "Test Your Knowledge"]
    ]
  },
  {
    id: "work-energy",
    number: 4,
    title: "Work and Energy",
    file: "work_and_energy_interactive.html",
    area: "Physics",
    summary: "Work, kinetic energy, potential energy, energy conservation, power, transformations, and quiz.",
    topics: [
      ["work", "What is Work?"],
      ["ke", "Kinetic Energy"],
      ["pe", "Potential Energy"],
      ["conservation", "Conservation of Energy"],
      ["power", "Power and Commercial Energy"],
      ["forms", "Forms of Energy"],
      ["quiz", "Test Your Knowledge"]
    ]
  },
  {
    id: "natural-resources",
    number: 5,
    title: "Natural Resources",
    file: "natural_resources_interactive.html",
    area: "Biology and Environment",
    summary: "Air, water, soil, biogeochemical cycles, ozone, greenhouse effect, and environmental balance.",
    topics: [
      ["overview", "Earth's Resource Systems"],
      ["air", "Air, Winds and Acid Rain"],
      ["water", "Water Quality"],
      ["soil", "Soil and Minerals"],
      ["cycles", "Biogeochemical Cycles"],
      ["ozone", "Ozone Layer"],
      ["greenhouse", "Greenhouse Effect"],
      ["quiz", "Test Your Knowledge"]
    ]
  },
  {
    id: "food-resources",
    number: 6,
    title: "Improvement in Food Resources",
    file: "improvement_in_food_resources_interactive.html",
    area: "Biology",
    summary: "Crop seasons, nutrients, cropping patterns, crop protection, animal husbandry, and assessment.",
    topics: [
      ["crops", "Crop Seasons"],
      ["nutrients", "Crop Production and Nutrients"],
      ["patterns", "Cropping Patterns"],
      ["protection", "Crop Protection and Storage"],
      ["husbandry", "Animal Husbandry"],
      ["quiz", "Test Your Knowledge"]
    ]
  },
  {
    id: "fall-ill",
    number: 7,
    title: "Why Do We Fall Ill",
    file: "why_do_we_fall_ill_interactive.html",
    area: "Biology",
    summary: "Health, disease types, pathogens, body response, treatment, prevention, immune simulation, and quiz.",
    topics: [
      ["health", "Health and Its Dimensions"],
      ["types", "Types of Disease"],
      ["pathogens", "Pathogenic Microbes"],
      ["body", "Body Response to Infection"],
      ["treatment", "Treatment of Diseases"],
      ["prevention", "Prevention of Diseases"],
      ["sim", "Immune System Simulator"],
      ["quiz", "Test Your Knowledge"]
    ]
  }
];

function getChapter(id) {
  return chapters.find((chapter) => chapter.id === id) || chapters[0];
}

function getTopic(chapter, topicId) {
  const found = chapter.topics.find(([id]) => id === topicId);
  return found || chapter.topics[0];
}

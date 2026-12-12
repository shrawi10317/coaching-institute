// TEMPORARY sample data. In Phase 5 this will come from the database.
// "label" is the big text on the card banner.
// "image" is optional: put a photo in public/images/courses/ and set the path,
// for example "/images/courses/11th-maths.jpg". Leave it "" to use the navy banner.

const coursesData = [
  {
    _id: "1",
    title: "11th Mathematics",
    label: "XI",
    category: "Boards",
    level: "Class 11",
    image: "",
    description:
      "Strong base in Mathematics with clear concepts, regular practice and tests.",
    topics: ["Algebra", "Trigonometry", "Coordinate Geometry", "Calculus basics"],
    batch: "Small batches",
    tests: "Weekly tests",
  },
  {
    _id: "2",
    title: "12th Mathematics",
    label: "XII",
    category: "Boards",
    level: "Class 12",
    image: "",
    description:
      "Complete board syllabus with revision, practice papers and progress reports.",
    topics: ["Calculus", "Vectors and 3D", "Probability", "Matrices"],
    batch: "Small batches",
    tests: "Regular tests",
  },
  {
    _id: "3",
    title: "MHT-CET Preparation",
    label: "CET",
    category: "Entrance",
    level: "Class 11 and 12",
    image: "",
    description:
      "Focused practice and exam strategy for the Maharashtra common entrance test.",
    topics: ["Speed and accuracy", "Chapter-wise practice", "Mock tests"],
    batch: "Small batches",
    tests: "Regular tests",
  },
  {
    _id: "4",
    title: "JEE Mains Preparation",
    label: "JEE",
    category: "Entrance",
    level: "Class 11 and 12",
    image: "",
    description:
      "Problem-solving practice and doubt-clearing sessions for JEE Mains.",
    topics: ["Concept depth", "Problem solving", "Test practice"],
    batch: "Small batches",
    tests: "Regular tests",
  },
];

export default coursesData;
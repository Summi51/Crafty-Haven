const path = require("path");
const mongoose = require("mongoose");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const { DrawingBlogModel } = require("../model/drawingBlogModel");

const mongoUrl = process.env.MONGO_URL || process.env.MongoDB_URL;
const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

const blogs = [
  {
    id: 1,
    title: "Pencil Portraits by Maya Chen",
    img: u("photo-1534528741775-53994a69daeb"),
    desc: "Maya’s passion is teaching artists to see light before they chase a sharp outline. A portraitist and daily sketcher, she helps beginners turn graphite into a quiet, living face.",
    img1: u("photo-1578301978018-3005759f48f7"),
    blog: "Portrait drawing is less about copying features and more about noticing light. Begin with a light map, keep the pencil loose, and let shadows build the form before you ever chase a sharp outline.",
  },
  {
    id: 2,
    title: "Watercolor Sketches by Elena Rossi",
    img: u("photo-1529626455594-4ff0802cfb7e"),
    desc: "Elena keeps a travel palette in her bag and a small book in her coat. Her blog is about looking slower, leaving paper white, and letting watercolor accidents stay beautiful.",
    img1: u("photo-1513364776144-60967b0f800f"),
    blog: "A daily watercolor page is a way of paying attention. Mix two colors, leave paper white for light, and stop one wash earlier than you think you should. The drawing stays fresh when you do not overwork it.",
  },
  {
    id: 3,
    title: "Gesture Studies by Leo Hart",
    img: u("photo-1506794778202-cad84cf45f1d"),
    desc: "Leo is a figure-drawing teacher who starts every class with a timer. Quick poses train the eye to see the whole body first, then the longer studies stop looking stiff.",
    img1: u("photo-1541961017774-22349e4a1262"),
    blog: "Set a timer. Draw from the spine, not the outline. A good gesture has weight, direction, and rhythm. After twenty short poses, your longer studies stop looking stiff.",
  },
  {
    id: 4,
    title: "Ink Line Work by Nora Blake",
    img: u("photo-1544005313-94ddf0286df2"),
    desc: "Nora draws in ink because it asks you to commit. One dark line, she says, can hold more character than a page of hesitant marks.",
    img1: u("photo-1582201942988-13e60e4556ee"),
    blog: "Work from light pencil notes, then ink only the lines that matter. Vary pressure, leave gaps, and let the white of the page become part of the drawing. Confidence comes from repetition, not from erasing.",
  },
  {
    id: 5,
    title: "Still Life Studio by Omar Reed",
    img: u("photo-1507003211169-0a1dd7228f2d"),
    desc: "Omar builds a classroom from a cup, a lemon, and a folded cloth. Still life is where he teaches perspective, value, and the weight of simple objects.",
    img1: u("photo-1513475382585-d06e58bcb0e0"),
    blog: "Place one object near a window. Draw the big shadow first, then the reflected light. When you can make a mug feel heavy on the table, faces and landscapes become easier.",
  },
  {
    id: 6,
    title: "Colored Pencil Layers by Priya Shah",
    img: u("photo-1487412720507-e7ab37603c6f"),
    desc: "Priya builds color in thin, patient layers. Burnishing too soon flattens a drawing; her work stays luminous because she never rushes the surface.",
    img1: u("photo-1547891654-e66ed7ebb968"),
    blog: "Start with a cool underlayer, then warm colors on top. Keep the pencil sharp for edges and blunt for skin or fabric. The best colored-pencil drawings look painted because the layers were never rushed.",
  },
  {
    id: 7,
    title: "Charcoal Landscapes by James Cole",
    img: u("photo-1500648767791-00dcc994a43e"),
    desc: "James uses charcoal for weather, distance, and mood. He teaches students to squint, mass in the darks, and let the paper become the sky.",
    img1: u("photo-1577083552431-6e5fd01aa342"),
    blog: "Block the largest shapes first. Soften distant hills with a finger or cloth, then cut a few sharp trees in the foreground. Landscape drawing works when atmosphere leads and detail arrives last.",
  },
  {
    id: 8,
    title: "Daily Sketchbook by Theo Lane",
    img: u("photo-1472099645785-5658abf4ff4e"),
    desc: "Theo believes talent is mostly showing up. Ten honest minutes in a small sketchbook, he writes, will change your line more than a perfect unused set of tools.",
    img1: u("photo-1455390582262-044cdead277a"),
    blog: "Keep the book small. Date every page. Draw what is already in the room: a shoe, a plant, your own hand. The point is not a finished artwork. The point is a living habit of looking.",
  },
];

const run = async () => {
  if (!mongoUrl) throw new Error("MONGO_URL or MongoDB_URL is missing in .env");
  await mongoose.connect(mongoUrl);
  for (const row of blogs) {
    await DrawingBlogModel.updateOne({ id: row.id }, { $set: row }, { upsert: true });
  }
  console.log(`Seeded ${blogs.length} drawing blogs`);
  await mongoose.disconnect();
};

run().catch((error) => {
  console.error(error.message);
  process.exit(1);
});

export const projects = [
  {
    id: "abattoir-blues",
    title: "Abattoir Blues",

    concepts: ["memory", "matter", "residue"],

    description:
      "A material exploration of memory embedded in organic remnants.",

    materiality:
      "raw wool, organic residue, decomposing textures, fibers saturated with trace",

    narrative:
      "memory is not stored but absorbed, embedded in matter that decays",

    tone:
      "somber, visceral, post-organic",

    visual:
      "dense, fibrous surfaces, dark tones, tactile decay",

    image: "/images/abattoir.jpg",

    connections: [
      {
        to: "ritual-residual",
        reason: "residue as carrier of meaning and transformation",
      },
      {
        to: "mycelium-narratives",
        reason: "organic processes of transformation over time",
      },
    ],

    questions: [
      "what does matter remember?",
      "can residue become archive?",
    ],
  },

  {
    id: "ritual-residual",
    title: "Ritual Residual",

    concepts: ["ritual", "waste", "transformation"],

    description:
      "Objects as carriers of ritualistic traces and discarded value.",

    materiality:
      "discarded textiles, ritual objects, fragmented forms",

    narrative:
      "ritual persists even when its meaning is lost, embedded in what remains",

    tone:
      "symbolic, speculative, ghost-like",

    visual:
      "isolated objects, worn surfaces, subtle gestures",

    image: "/images/ritual.jpg",

    connections: [
      {
        to: "abattoir-blues",
        reason: "material traces as memory and transformation",
      },
      {
        to: "mycelium-narratives",
        reason: "transformation through organic processes",
      },
    ],

    questions: [
      "what survives after ritual disappears?",
      "can waste retain intention?",
    ],
  },

  {
    id: "mycelium-narratives",
    title: "Mycelium Narratives",

    concepts: ["biomaterial", "growth", "future"],

    description:
      "Speculative futures grown through fungal intelligence.",

    materiality:
      "mycelium structures, organic growth, living textiles",

    narrative:
      "intelligence is distributed, slow, and non-human",

    tone:
      "speculative, organic, emergent",

    visual:
      "branching structures, pale organic textures, soft expansion",

    image: "/images/mycelium.jpg",

    connections: [
      {
        to: "abattoir-blues",
        reason: "organic matter transforming over time",
      },
      {
        to: "ritual-residual",
        reason: "growth as transformation beyond symbolic systems",
      },
    ],

    questions: [
      "can growth be narrative?",
      "what if intelligence is fungal?",
    ],
  },
];
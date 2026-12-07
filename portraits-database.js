const imageFolder = "images/portraits-images/";

const photoDatabase = [
    {
      id: 1,
      filename: "AdrianJaramilloPortraits1.webp",
      rawFilename: "AdrianJaramilloPortraits-raw1.webp",
      title: "Friendly Portrait 1",
      description: "A smiling woman wearing a tan Carhartt jacket and distinctive silver earrings poses for a portrait in front of the Palais Universitaire in Strasbourg.",
      hasRaw: false
    },
    {
      id: 2,
      filename: "AdrianJaramilloPortraits2.webp",
      rawFilename: "AdrianJaramilloPortraits-raw2.webp",
      title: "Friendly Portrait 2",
      description: "A man wearing glasses and a scarf smiles with his eyes closed under warm red lighting at the Queen Elizabeth bar in Strasbourg.",
      hasRaw: false
    },
    {
      id: 3,
      filename: "AdrianJaramilloPortraits3.webp",
      rawFilename: "AdrianJaramilloPortraits-raw3.webp",
      title: "Friendly Portrait 3",
      description: "A woman with glasses and a varsity jacket smiles for a night portrait at the Gallia tram station in Strasbourg.",
      hasRaw: false
    },
    {
      id: 4,
      filename: "AdrianJaramilloPortraits4.webp",
      rawFilename: "AdrianJaramilloPortraits-raw4.webp",
      title: "Friendly Portrait 4",
      description: "A black and white night portrait captures a woman with glasses and a varsity jacket making a playful or mock-surprised expression at the Gallia tram station in Strasbourg.",
      hasRaw: false
    },
    {
      id: 5,
      filename: "AdrianJaramilloPortraits5.webp",
      rawFilename: "AdrianJaramilloPortraits-raw5.webp",
      title: "Portrait 1",
      description: "A woman in a trench coat holding a smartphone is framed by golden autumn leaves near the Gallia tram station in Strasbourg.",
      hasRaw: false
    },
     {
      id: 6,
      filename: "AdrianJaramillo-Julian&Alexa-proposal6.webp",
      rawFilename: "AdrianJaramilloPortraits-raw6.webp",
      title: "Proposal",
      description: "Julián & Alexa - 26-07-2026",
      hasRaw: false
    },
    {
      id: 7,
      filename: "AdrianJaramillo-Julian&Alexa-proposal7.webp",
      rawFilename: "AdrianJaramilloPortraits-raw7.webp",
      title: "Proposal",
      description: "Julián & Alexa - 26-07-2026",
      hasRaw: false
    },
    {
      id: 8,
      filename: "AdrianJaramillo-Julian&Alexa-proposal9.webp",
      rawFilename: "AdrianJaramilloPortraits-raw8.webp",
      title: "Proposal",
      description: "Julián & Alexa - 26-07-2026",
      hasRaw: false
    },
    {
      id: 9,
      filename: "AdrianJaramillo-Julian&Alexa-proposal10.webp",
      rawFilename: "AdrianJaramilloPortraits-raw9.webp",
      title: "Proposal",
      description: "Julián & Alexa - 26-07-2026",
      hasRaw: false
    },
    {
      id: 10,
      filename: "AdrianJaramillo-Julian&Alexa-proposal12.webp",
      rawFilename: "AdrianJaramilloPortraits-raw10.webp",
      title: "Proposal",
      description: "Julián & Alexa - 26-07-2026",
      hasRaw: false
    },
    {
      id: 11,
      filename: "AdrianJaramillo-Julian&Alexa-proposal15.webp",
      rawFilename: "AdrianJaramilloPortraits-raw11.webp",
      title: "Proposal",
      description: "Julián & Alexa - 26-07-2026",
      hasRaw: false
    },
    {
      id: 12,
      filename: "AdrianJaramillo-Julian&Alexa-proposal17.webp",
      rawFilename: "AdrianJaramilloPortraits-raw12.webp",
      title: "Proposal",
      description: "Julián & Alexa - 26-07-2026",
      hasRaw: false
    },
    {
      id: 13,
      filename: "AdrianJaramillo-Julian&Alexa-proposal18.webp",
      rawFilename: "AdrianJaramilloPortraits-raw13.webp",
      title: "Proposal",
      description: "Julián & Alexa - 26-07-2026",
      hasRaw: false
    },
    {
      id: 14,
      filename: "AdrianJaramillo-Julian&Alexa-proposal21.webp",
      rawFilename: "AdrianJaramilloPortraits-raw14.webp",
      title: "Proposal",
      description: "Julián & Alexa - 26-07-2026",
      hasRaw: false
    },
    {
      id: 15,
      filename: "AdrianJaramillo-Julian&Alexa-proposal22.webp",
      rawFilename: "AdrianJaramilloPortraits-raw15.webp",
      title: "Proposal",
      description: "Julián & Alexa - 26-07-2026",
      hasRaw: false
    },
    {
      id: 16,
      filename: "AdrianJaramillo-Julian&Alexa-proposal23.webp",
      rawFilename: "AdrianJaramilloPortraits-raw16.webp",
      title: "Proposal",
      description: "Julián & Alexa - 26-07-2026",
      hasRaw: false
    },
    {
      id: 17,
      filename: "AdrianJaramillo-Julian&Alexa-proposal24.webp",
      rawFilename: "AdrianJaramilloPortraits-raw17.webp",
      title: "Proposal",
      description: "Julián & Alexa - 26-07-2026",
      hasRaw: false
    },
    {
      id: 18,
      filename: "AdrianJaramillo-Julian&Alexa-proposal25.webp",
      rawFilename: "AdrianJaramilloPortraits-raw18.webp",
      title: "Proposal",
      description: "Julián & Alexa - 26-07-2026",
      hasRaw: false
    },
    /* {
      id: 19,
      filename: "AdrianJaramillo-Julian&Alexa-proposal24.webp",
      rawFilename: "AdrianJaramilloPortraits-raw19.webp",
      title: "Proposal",
      description: "Julián & Alexa - 26-07-2026",
      hasRaw: false
    },
    {
      id: 20,
      filename: "AdrianJaramilloPortraits20.webp",
      rawFilename: "AdrianJaramilloPortraits-raw20.webp",
      title: "Quai des Bateliers",
      description: "Pedestrians and cyclists sharing the sunlit promenade along the water at Quai des Bateliers.",
      hasRaw: false
    },
    {
      id: 21,
      filename: "AdrianJaramilloPortraits21.webp",
      rawFilename: "AdrianJaramilloPortraits-raw21.webp",
      title: "The Watcher",
      description: "Candid portrait of an elderly man leaning out of his window, observing the Portraits life below.",
      hasRaw: false
    },
    {
      id: 22,
      filename: "AdrianJaramilloPortraits22.webp",
      rawFilename: "AdrianJaramilloPortraits-raw22.webp",
      title: "Canal Locks",
      description: "Water rushing through the heavy wooden gates of the historic locks in Petite France.",
      hasRaw: false
    },
    {
      id: 23,
      filename: "AdrianJaramilloPortraits23.webp",
      rawFilename: "AdrianJaramilloPortraits-raw23.webp",
      title: "Market Day Colors",
      description: "Vibrant local produce stacked high at a busy weekend outdoor market stall.",
      hasRaw: false
    },
    {
      id: 24,
      filename: "AdrianJaramilloPortraits24.webp",
      rawFilename: "AdrianJaramilloPortraits-raw24.webp",
      title: "Rooftop Horizons",
      description: "A sea of steep, pitched roofs with terra cotta tiles stretching out toward the horizon.",
      hasRaw: false
    },
    {
      id: 25,
      filename: "AdrianJaramilloPortraits25.webp",
      rawFilename: "AdrianJaramilloPortraits-raw25.webp",
      title: "Winter Market Glow",
      description: "The warm, festive illumination of the wooden chalets during the Christkindelsmärik.",
      hasRaw: false
    },
    {
      id: 26,
      filename: "AdrianJaramilloPortraits26.webp",
      rawFilename: "AdrianJaramilloPortraits-raw26.webp",
      title: "Bridge Shadows",
      description: "Long, dramatic shadows cast by pedestrians walking across the Pont du Corbeau at sunset.",
      hasRaw: false
    }, */
];

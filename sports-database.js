const imageFolder = "images/sports-images/";

const photoDatabase = [
    {
      id: 1,
      filename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-56.webp",
      rawFilename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-raw-56.webp",
      title: "SC Schiltigheim vs St Dié - Coupe du Grand Est - 2026",
      description: "Black and white portrait of a football player covering his face with his hands.",
      hasRaw: false
    },
    {
      id: 2,
      filename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-55.webp",
      rawFilename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-raw-55.webp",
      title: "SC Schiltigheim vs St Dié - Coupe du Grand Est - 2026",
      description: "Row of various sports trophies lined up on a windowsill in the sunlight.",
      hasRaw: false
    },
    {
      id: 3,
      filename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-7.webp",
      rawFilename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-raw-7.webp",
      title: "SC Schiltigheim vs St Dié - Coupe du Grand Est - 2026",
      description: "Football player in a red shirt shaking hands with a smiling supporter over a fence.",
      hasRaw: false
    },
    {
      id: 4,
      filename: "AdrianJaramilloSports15.webp",
      rawFilename: "AdrianJaramilloSports-raw15.webp",
      title: "Kickflip",
      description: "Skateboarder performing a kickflip mid-air during golden hour in front of a modern building.",
      hasRaw: false
    },
    {
      id: 5,
      filename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-49.webp",
      rawFilename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-raw-49.webp",
      title: "SC Schiltigheim vs St Dié - Coupe du Grand Est - 2026",
      description: "Two football players in black kits actively arguing with a referee in a light blue shirt.",
      hasRaw: false
    },
    {
      id: 6,
      filename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-50.webp",
      rawFilename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-raw-50.webp",
      title: "SC Schiltigheim vs St Dié - Coupe du Grand Est - 2026",
      description: "Football player in a black kit kneeling on the grass in defeat with a red player in the background.",
      hasRaw: false
    },
    {
      id: 7,
      filename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-16.webp",
      rawFilename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-raw-16.webp",
      title: "SC Schiltigheim vs St Dié - Coupe du Grand Est - 2026",
      description: "Two football players wrestling for the ball",
      hasRaw: false
    },
    {
      id: 8,
      filename: "AdrianJaramilloSports13.webp",
      rawFilename: "AdrianJaramilloSports-raw13.webp",
      title: "Training Shot",
      description: "Football player in a blue training kit striking the ball.",
      hasRaw: false
    },
    {
      id: 9,
      filename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-51.webp",
      rawFilename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-raw-51.webp",
      title: "SC Schiltigheim vs St Dié - Coupe du Grand Est - 2026",
      description: "Football player in a black kit taking a corner kick at the exact moment his foot strikes the ball.",
      hasRaw: false
    },
    {
      id: 10,
      filename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-38.webp",
      rawFilename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-raw-38.webp",
      title: "SC Schiltigheim vs St Dié - Coupe du Grand Est - 2026",
      description: "Football player in a black kit dribbling the ball, framed by an out-of-focus player in red in the foreground.",
      hasRaw: false
    },
     {
      id: 11,
      filename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-15.webp",
      rawFilename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-raw-15.webp",
      title: "SC Schiltigheim vs St Dié - Coupe du Grand Est - 2026",
      description: "Close-up of a football player's boots during the match",
      hasRaw: false
    },
    {
      id: 12,
      filename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-17.webp",
      rawFilename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-raw-17.webp",
      title: "SC Schiltigheim vs St Dié - Coupe du Grand Est - 2026",
      description: "Two football players preparing to take a freekick",
      hasRaw: false
    },
    {
      id: 13,
      filename: "AdrianJaramilloSports1.webp",
      rawFilename: "AdrianJaramilloSports-raw1.webp",
      title: "UCL ball",
      description: "Close-up of a football player's foot wearing a Nike boot resting on a patterned football.",
      hasRaw: false
    },
    {
      id: 14,
      filename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-45.webp",
      rawFilename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-raw-45.webp",
      title: "SC Schiltigheim vs St Dié - Coupe du Grand Est - 2026",
      description: "Tight shot of two football players, one in red and one in black, physically bumping shoulders to win the ball.",
      hasRaw: false
    },
    {
      id: 15,
      filename: "AdrianJaramilloSports11.webp",
      rawFilename: "AdrianJaramilloSports-raw11.webp",
      title: "Juggle",
      description: "Close-up of a football player's legs juggling a patterned ball in a training environment.",
      hasRaw: false
    },
    {
      id: 16,
      filename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-28.webp",
      rawFilename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-raw-28.webp",
      title: "SC Schiltigheim vs St Dié - Coupe du Grand Est - 2026",
      description: "Starting 11",
      hasRaw: false
    },
    {
      id: 17,
      filename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-23.webp",
      rawFilename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-raw-23.webp",
      title: "SC Schiltigheim vs St Dié - Coupe du Grand Est - 2026",
      description: "Two football players running behind the ball on the wing",
      hasRaw: false
    },
    {
      id: 18,
      filename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-53.webp",
      rawFilename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-raw-53.webp",
      title: "SC Schiltigheim vs St Dié - Coupe du Grand Est - 2026",
      description: "Football player in a black kit sprinting with the ball while a defender in red trails behind him.",
      hasRaw: false
    },
    {
      id: 19,
      filename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-47.webp",
      rawFilename: "20260426-coupe-du-grand-est-schiltigheim-st-die-adrianj-raw-47.webp",
      title: "SC Schiltigheim vs St Dié - Coupe du Grand Est - 2026",
      description: "Low-angle action shot of a football player in a black kit preparing to forcefully strike the ball.",
      hasRaw: false
    },
     /* {
      id: 15,
      filename: "AdrianJaramilloSports15.webp",
      rawFilename: "AdrianJaramilloSports-raw15.webp",
      title: "Cleat Contact",
      description: "A detailed action shot shows a silver Nike cleat making contact with a football mid air above the turf.",
      hasRaw: false
    },
    {
      id: 16,
      filename: "AdrianJaramilloSports16.webp",
      rawFilename: "AdrianJaramilloSports-raw16.webp",
      title: "Precision Tap",
      description: "A player wearing a navy top and black shorts uses his cleat to control a football on a sunny outdoor pitch.",
      hasRaw: false
    },
   {
      id: 17,
      filename: "AdrianJaramilloSports17.webp",
      rawFilename: "AdrianJaramilloSports-raw17.webp",
      title: "Hidden Courtyard",
      description: "A quiet, secluded courtyard in the historical center, featuring an ancient well and creeping vines.",
      hasRaw: false
    },
    {
      id: 18,
      filename: "AdrianJaramilloSports18.webp",
      rawFilename: "AdrianJaramilloSports-raw18.webp",
      title: "Pigeon Flight",
      description: "A flock of pigeons scattering abruptly in front of the ornate sandstone arches of the cathedral.",
      hasRaw: false
    },
    {
      id: 19,
      filename: "AdrianJaramilloSports19.webp",
      rawFilename: "AdrianJaramilloSports-raw19.webp",
      title: "Botanical Glass",
      description: "Condensation on the inside of the tropical greenhouse at the University Botanical Gardens.",
      hasRaw: false
    },
    {
      id: 20,
      filename: "AdrianJaramilloSports20.webp",
      rawFilename: "AdrianJaramilloSports-raw20.webp",
      title: "Quai des Bateliers",
      description: "Pedestrians and cyclists sharing the sunlit promenade along the water at Quai des Bateliers.",
      hasRaw: false
    },
    {
      id: 21,
      filename: "AdrianJaramilloSports21.webp",
      rawFilename: "AdrianJaramilloSports-raw21.webp",
      title: "The Watcher",
      description: "Candid portrait of an elderly man leaning out of his window, observing the Sports life below.",
      hasRaw: false
    },
    {
      id: 22,
      filename: "AdrianJaramilloSports22.webp",
      rawFilename: "AdrianJaramilloSports-raw22.webp",
      title: "Canal Locks",
      description: "Water rushing through the heavy wooden gates of the historic locks in Petite France.",
      hasRaw: false
    },
    {
      id: 23,
      filename: "AdrianJaramilloSports23.webp",
      rawFilename: "AdrianJaramilloSports-raw23.webp",
      title: "Market Day Colors",
      description: "Vibrant local produce stacked high at a busy weekend outdoor market stall.",
      hasRaw: false
    },
    {
      id: 24,
      filename: "AdrianJaramilloSports24.webp",
      rawFilename: "AdrianJaramilloSports-raw24.webp",
      title: "Rooftop Horizons",
      description: "A sea of steep, pitched roofs with terra cotta tiles stretching out toward the horizon.",
      hasRaw: false
    },
    {
      id: 25,
      filename: "AdrianJaramilloSports25.webp",
      rawFilename: "AdrianJaramilloSports-raw25.webp",
      title: "Winter Market Glow",
      description: "The warm, festive illumination of the wooden chalets during the Christkindelsmärik.",
      hasRaw: false
    },
    {
      id: 26,
      filename: "AdrianJaramilloSports26.webp",
      rawFilename: "AdrianJaramilloSports-raw26.webp",
      title: "Bridge Shadows",
      description: "Long, dramatic shadows cast by pedestrians walking across the Pont du Corbeau at sunset.",
      hasRaw: false
    }, */
];

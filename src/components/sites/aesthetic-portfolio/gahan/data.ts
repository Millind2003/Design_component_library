import type {
  AboutPhoto,
  CarouselEffectId,
  EffectTabLabel,
  GalleryPhoto,
  ProjectCard,
  ProjectDetail,
} from "./types";

export const EFFECT_TABS: Array<{ label: EffectTabLabel; id: CarouselEffectId }> = [
  { label: "Stretch", id: "stretch" },
  { label: "Bulge", id: "bulge" },
  { label: "Drum", id: "drum" },
  { label: "Shatter", id: "shatter" },
  { label: "Dust", id: "thanos" },
];

export const PROJECTS: ProjectCard[] = [
  {
    slug: "circles",
    title: "Circles",
    image: "/sites/gahan/cards/card-circles.webp",
    interactiveSlug: "circles",
    accent: "#2F8451",
  },
  {
    slug: "arkade",
    title: "Arkade",
    image: "/sites/gahan/cards/card-arkade.webp",
    interactiveSlug: "arkade",
    accent: "#FF653F",
  },
  {
    slug: "polls",
    title: "Polls",
    image: "/sites/gahan/cards/card-polls.webp",
    interactiveSlug: "polls",
    accent: "#2D81F7",
  },
  {
    slug: "lumonote",
    title: "Lumonote",
    image: "/sites/gahan/cards/card-lumonote.webp",
    accent: "#3939AF",
  },
  {
    slug: "medicab",
    title: "Medicab",
    image: "/sites/gahan/cards/card-medicab.webp",
    accent: "#16A34A",
  },
  {
    slug: "lumenduel",
    title: "LumenDuel",
    image: "/sites/gahan/cards/card-lumenduel.webp",
    accent: "#EC4F10",
  },
  {
    slug: "odyssey",
    title: "Odyssey AI",
    image: "/sites/gahan/cards/card-odyssey.webp",
    accent: "#6366F1",
  },
  {
    slug: "weathermate",
    title: "Weathermate",
    image: "/sites/gahan/cards/card-weathermate.webp",
    accent: "#0EA5E9",
  },
  {
    slug: "lensart",
    title: "LensArt",
    image: "/sites/gahan/cards/card-lensart.webp",
    accent: "#F59E0B",
  },
  {
    slug: "audioviz",
    title: "AudioViz",
    image: "/sites/gahan/cards/card-audioviz.webp",
    interactiveSlug: "audioviz",
    accent: "#8A3F7E",
  },
];

export const ABOUT_PHOTOS: AboutPhoto[] = [
  {
    src: "/sites/gahan/about/img-1.webp",
    tiltDeg: -7.5,
    alt: "Portrait of Gahan in black and white",
  },
  {
    src: "/sites/gahan/about/img-2.webp",
    tiltDeg: 7.5,
    alt: "Gahan by a lake in front of mountains",
  },
  {
    src: "/sites/gahan/about/img-3.webp",
    tiltDeg: -7.5,
    alt: "Gahan playing the piano",
  },
];

export const ABOUT_VALUES = [
  { num: "#1", text: "Iterate with intent. Move fast but know why you’re moving." },
  { num: "#2", text: "Be real and be honest with people. It does wonders." },
  { num: "#3", text: "Purpose first, interface later. Form follows function." },
  { num: "#4", text: "Design for emotions. It’s what makes an experience memorable." },
  { num: "#5", text: "Respect the craft. Give every detail its due." },
  { num: "#6", text: "Leave things better than you found them." },
];

export const ABOUT_IMPACT = [
  { year: "2021", company: "Yocket", href: "https://yocket.com", role: "Product Design Intern" },
  { year: "2022", company: "Unacademy", href: "https://unacademy.com", role: "Associate Product Designer" },
  { year: "2023", company: "Loop Health", href: "https://loophealth.com", role: "Product Designer" },
  { year: "2024", company: "Ravenmail", href: "https://ravenmail.io", role: "Founding Product Designer" },
  { year: "2025", company: "Spotify", href: "https://spotify.com", role: "Interaction Designer (via CIID)" },
  { year: "Present", company: "Scapia", href: "https://scapia.cards", role: "Product Designer" },
];

export const PHOTOGRAPHY_GALLERY: GalleryPhoto[] = [
  { src: "/sites/gahan/photography/img-22.webp", alt: "Riverside town with a domed church under a cloudy sky", width: 1600, height: 1064 },
  { src: "/sites/gahan/photography/img-21.webp", alt: "A marble statue lit in a domed gallery, crowd in silhouette", width: 1600, height: 1064 },
  { src: "/sites/gahan/photography/img-20.webp", alt: "Crowd in a gallery, blurred in motion, black and white", width: 1600, height: 1064 },
  { src: "/sites/gahan/photography/img-19.webp", alt: "A carousel glowing at night in a city square", width: 1600, height: 1064 },
  { src: "/sites/gahan/photography/img-18.webp", alt: "City skyline with a cathedral dome at sunset", width: 1600, height: 1064 },
  { src: "/sites/gahan/photography/img-17.webp", alt: "Grand archway on a city square", width: 1600, height: 1064 },
  { src: "/sites/gahan/photography/img-16.webp", alt: "Bell tower against jagged mountains", width: 1600, height: 1064 },
  { src: "/sites/gahan/photography/img-15.webp", alt: "Rocky mountain peak under a clear blue sky", width: 1600, height: 1064 },
  { src: "/sites/gahan/photography/img-14.webp", alt: "Yellow Ferrari parked on a city street", width: 1600, height: 1064 },
  { src: "/sites/gahan/photography/img-13.webp", alt: "Close-up of an orange Lamborghini's bonnet and badge", width: 1600, height: 1064 },
  { src: "/sites/gahan/photography/img-12.webp", alt: "Steering wheel and dashboard of a classic Ferrari", width: 1600, height: 1064 },
  { src: "/sites/gahan/photography/img-11.webp", alt: "Interior of a classic convertible through leaves", width: 1600, height: 1064 },
  { src: "/sites/gahan/photography/img-10.webp", alt: "Orange rooftop chimneys against a cloudy sky", width: 1600, height: 1064 },
  { src: "/sites/gahan/photography/img-9.webp", alt: "Lakeshore with waves breaking on rocks", width: 1598, height: 1064 },
  { src: "/sites/gahan/photography/img-8.webp", alt: "Black sports car on an open road at dusk", width: 1600, height: 1064 },
  { src: "/sites/gahan/photography/img-7.webp", alt: "Sand dunes under a deep blue sky", width: 1598, height: 1064 },
  { src: "/sites/gahan/photography/img-6.webp", alt: "Red classic sports car among parked cars", width: 1600, height: 1064 },
  { src: "/sites/gahan/photography/img-5.webp", alt: "Shopping arcade with people blurred in motion", width: 1598, height: 1064 },
  { src: "/sites/gahan/photography/img-4.webp", alt: "Porsche crest on a silver bonnet", width: 1600, height: 1064 },
  { src: "/sites/gahan/photography/img-3.webp", alt: "Building facade with balconies, black and white", width: 1600, height: 1064 },
  { src: "/sites/gahan/photography/img-2.webp", alt: "Blue Porsche 911 GT3 parked on cobblestones", width: 1600, height: 1064 },
  { src: "/sites/gahan/photography/img-1.webp", alt: "Mountain on the horizon at dusk, seen from a moving car", width: 1600, height: 1064 },
];

export const PROJECT_DETAILS: Record<"arkade" | "audioviz" | "polls" | "circles", ProjectDetail> = {
  arkade: {
    slug: "arkade",
    title: "Arkade",
    summary:
      "A gesture-based interface that lets music producers shape sound with their hands, making mixing as natural as conducting an orchestra.",
    accentColor: "#FF653F",
    nextColor: "#2D81F7",
    nextSlug: "polls",
    nextTitle: "Polls",
    nextImage: "/sites/gahan/polls/home-cover.webp",
    nextVariant: "polls",
    meta: [
      { label: "Course", value: "Final Project" },
      { label: "Timeline", value: "8 weeks" },
      { label: "Team", value: "Solo" },
      {
        label: "Mentors",
        links: [
          { label: "Chris Downs", href: "https://www.linkedin.com/in/downschris/" },
          { label: "Jose Chavarría", href: "https://www.linkedin.com/in/chavarria-jose/" },
          { label: "Michael-Owen Liston", href: "https://www.linkedin.com/in/michaelowenliston/" },
        ],
      },
    ],
    blocks: [
      {
        type: "embed",
        src: "https://www.youtube.com/embed/207GuaYGqKI?si=F1K1liVm0SrIyLab",
        title: "Arkade",
      },
      {
        type: "text",
        heading: "What sparked the project",
        paragraphs: [
          "I’ve been playing piano for ~14 years and recently got into music production. However, things took an unexpected turn in 2021 with a personal loss in the family which prevented me from getting back to making music, despite the deep passion. I owed myself a favour to get back into what I loved doing the most and this opportunity seemed perfect for that.",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/arkade/img-1.webp",
        alt: "Turning my final project folder into my music folder",
        width: 5760,
        height: 3240,
      },
      {
        type: "text",
        heading: "Tangible or not tangible?",
        paragraphs: [
          "As you shall see in my other projects, I love making tangible things. So, I put this constraint on myself for this project. As a designer, I’ve always admired products that deliver delight not just through function, but also through form.",
          "Photo credits: Jetbu, Telepathic Instruments, Axe and You Shall Receive.",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/arkade/img-2.webp",
        alt: "Images of devices that inspired me (from left to right: teenage engineering OP-1 Field, Telepathic Instruments Orchid, and HiChord)",
        width: 5760,
        height: 3241,
      },
      {
        type: "text",
        heading: "Hypothesis + research",
        paragraphs: [
          "With plenty of exciting ideas in the field of music, I was instantly overwhelmed. To help me get out of this situation, I came up with a hypothesis: music producers struggle to come up with a melody for their next project because they’re spoiled by choices around them.",
          "To test this hypothesis, I quickly reached out to a bunch of music producers of all types — hobbyists, professionals, and even those who’ve designed musical devices like the NSynth by Google.",
          "Photos censored for privacy reasons.",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/arkade/img-3.webp",
        alt: "Images of music producers who I reached out to for feedback",
        width: 5760,
        height: 3240,
      },
      {
        type: "text",
        heading: "Outcomes of the research",
        paragraphs: [
          "Through the interviews, not only was my hypothesis proved wrong, but I also made some interesting discoveries.",
          "Out of all these, I found #3 and #4 to be the most interesting.",
        ],
        notes: [
          { term: "Discovery #1", detail: "They have incredibly trained ears. They know what sounds good." },
          { term: "Discovery #2", detail: "Melody is not the first layer for all music producers." },
          {
            term: "Discovery #3",
            detail: "They rely on feeling their way into a track, improvising, and playing rather than relying on theory.",
          },
          {
            term: "Discovery #4",
            detail: "When it came to mixing, almost everyone dreaded it. It felt like a wall blocking their creativity.",
          },
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/arkade/img-4.webp",
        alt: "Discovery #3 and #4 which I found most interesting.",
        width: 5760,
        height: 3240,
      },
      {
        type: "text",
        heading: "Quotes by participants",
        paragraphs: [
          "It was not just my own interest that I picked #3 and #4. They were backed by what some of the participants had seriously said about the aforementioned discoveries during the interview.",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/arkade/img-5.webp",
        alt: "Quotes by participants",
        width: 5760,
        height: 3240,
      },
      {
        type: "text",
        heading: "But... what is mixing?",
        paragraphs: [
          "Imagine you’re listening to a new release by your favourite artist and the drums are overpowering the vocals. Might as well find a new favourite artist at that point. Here’s where mixing comes in. It’s one of the final steps in music making where the various instruments (or tracks) are given an additional flair through different effects.",
          "Here’s an example of a mixed track and an unmixed one (audio credits: MUB Recording Studio on YouTube).",
        ],
      },
      {
        type: "embed",
        src: "https://www.youtube.com/embed/4oa13MCfLDg?si=8PFIpa6P1MBOIEcU",
        title: "Audio example for mixed recording and unmixed recording",
      },
      {
        type: "text",
        heading: "The underlying question",
        paragraphs: [
          "You might wonder “if they can learn how to make music, why can’t they learn how to mix their songs?” and that’s a fair question. It’s because when it comes to mixing, the interfaces look this.",
          "A bunch of knobs, sliders, and confusing audio effects. It’s built for engineers, not artists.",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/arkade/img-7.webp",
        alt: "Screenshots of mixing interfaces in Ableton Live and Logic Pro X",
        width: 5760,
        height: 3240,
      },
      {
        type: "text",
        heading: "The design intent",
        paragraphs: [
          "This isn’t about teaching artists more knobs. It’s about designing tools that speak their language. We need interfaces that listen to intention, not just control output. The tools meant to finish music are making people quit music.",
          "I wanted to design for clarity and discoverability while maintaining the essence of experimentation.",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/arkade/img-8.webp",
        alt: "Designing for clarity and discoverability while maintaining the essence of experimentation",
        width: 5760,
        height: 3241,
      },
      {
        type: "text",
        heading: "How might we",
        paragraphs: [
          "After lots of iterations on the how might we statements, this is what I finally decided to go with:",
          "How might we help emerging music producers understand mixing without needing deep technical knowledge so that they can focus on creative expression and experimentation?",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/arkade/img-9.webp",
        alt: "An image of my MIDI controller - the Akai MPK Mini Mk3",
        width: 5760,
        height: 3240,
      },
      {
        type: "text",
        heading: "Collaborative ideation",
        paragraphs: [
          "One of my favourite things about this project was the two collaborative ideation sessions we did for each other in the cohort. After a quick demonstration of my problem statement, a couple of my friends came up with lots of amazing out-of-the-box ideas. Thanks Alec, Jill Aneri, Rohan, Dishank, Leon, Ali, Wayne, and Hun!",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/arkade/img-10.webp",
        alt: "Photos from the collaborative ideation sessions",
        width: 4320,
        height: 2436,
      },
      {
        type: "text",
        heading: "The first prototype",
        paragraphs: [
          "After going through all the ideas and voting on the most interesting ones, and since I already had an affinity towards building something tangible, I naturally jumped right into putting pieces together so I could quickly address the technical concerns like MIDI connection, compatibility, etc. And move forward.",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/arkade/img-11.webp",
        alt: "The very first prototype with a rotary encoder attached to an Arduino MKR 1010 WiFi",
        width: 4032,
        height: 2268,
      },
      {
        type: "text",
        heading: "The realisation",
        paragraphs: [
          "Soon enough, I realised I was wrong. In my head, it felt like I was building yet another MIDI controller, which was the complete opposite of what I had in mind initially. I felt directionless.",
          "Photo credits: Eduardo Cano Photo Co.",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/arkade/img-12.webp",
        alt: "A photo comparing the first prototype with a MIDI controller",
        width: 4320,
        height: 2436,
      },
      {
        type: "text",
        heading: "Taking things literally",
        paragraphs: [
          "Then, to break away from this approach, I wondered “what if mixing didn’t have to feel technical? What if I could turn technical jargon into something intuitive, something that feels like play?”.",
          "Some of the basic controls/effects that are commonly used in mixing are volume, reverb, equaliser, panning, and compressor. But, for the sake of the project demo, I decided to swap compressor with phaser for a more pronounced effect.",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/arkade/img-13.webp",
        alt: "Conceptual visual metaphors for mixing controls",
        width: 5760,
        height: 3240,
      },
      {
        type: "text",
        heading: "More concepts...",
        paragraphs: [
          "With the same constraint of building something physical and tangible in mind, I started to explore some concepts and prototypes for the above mentioned effects.",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/arkade/img-14.webp",
        alt: "Further explorations of the concepts with prototypes",
        width: 4320,
        height: 2436,
      },
      {
        type: "text",
        heading: "’Mixed’ feelings",
        paragraphs: [
          "Soon after testing these prototypes, I realised that they felt gimmicky, not musical. I was designing toys, not instruments. Musicians don’t need more devices, they need better interactions.",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/arkade/img-15.webp",
        alt: "Images of musicians using their hands",
        width: 5760,
        height: 3240,
      },
      {
        type: "text",
        heading: "A pivotal moment",
        paragraphs: [
          "The volume interaction with the gloves, however, proved to make the most sense. Keeping that in mind, I stepped back and watched musicians work. What if the interface disappeared entirely? What if your hands became the instrument? Every musician already speaks with their hands. I just needed to translate that language to mixing.",
          "Photo credits: Alex Cooper, Divyadarshi Acharya, Michael Benz",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/arkade/img-16.webp",
        alt: "Translating musicians hand gestures into mixing interactions",
        width: 4320,
        height: 2436,
      },
      {
        type: "text",
        heading: "Shortlisting the tech",
        paragraphs: [
          "I began to list down all the possibilities where hand gestures could be used as a mode of interaction: virtual reality, mixed reality, and computer vision. Virtual and mixed reality need another device that my target group might... Not have? We’re not there just yet, let’s be honest. The only other option was computer vision, and that’s what I went with!",
          "So, my hands became the interface, and my webcam — the sensor.",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/arkade/img-17.webp",
        alt: "Computer vision hand tracking overview",
        width: 5760,
        height: 3240,
      },
      {
        type: "text",
        heading: "Prototyping the prototypes",
        paragraphs: [
          "I started prototyping interactions and gestures, using volume as my base. I tested multiple approaches like raising or lowering hands, spreading fingers on one hand, spreading both hands, and more. None felt intentional, so I settled on pinch gestures for both hands.",
          "At one point, I wondered: what if these effects could be represented in 3D? Audio is typically shown in 2D waveforms, rarely three-dimensionally. So I developed shapes that would represent these effects spatially.",
        ],
      },
      {
        type: "video",
        src: "/sites/gahan/arkade/prototypes-web.mp4",
        width: 1780,
        height: 1080,
      },
      {
        type: "text",
        heading: "Small gestures matter",
        paragraphs: [
          "Gestures are the most important part of this experience. They needed to be understandable, accessible, and easy to remember. I also had to take into account that I had limited choices of gestures because the webcam cannot track your hands in 3 dimensions.",
        ],
      },
      {
        type: "gestures",
        items: [
          { index: 0, caption: "Long pinch on left hand for menu" },
          { index: 1, caption: "Drag to an effect and let go to select" },
          { index: 2, caption: "Pinch on both hands to control effects" },
          { index: 3, caption: "Point at either side to control audio direction" },
        ],
      },
      {
        type: "text",
        heading: "Putting it all in the mix",
        paragraphs: [
          "The prototypes were only melodies, and now for the final mix, presenting Arkade 1.0! With each iteration and testing, Arkade slowly evolved to morph it into what it is right now.",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/arkade/img-20.webp",
        alt: "Screenshots of the final prototype",
        width: 5760,
        height: 5598,
      },
      {
        type: "text",
        heading: "What people think",
        paragraphs: [],
        notes: [
          {
            term: "Hobbyist music producer",
            detail: "This is really good! Fun to play around with and I can quickly tweak my tracks by ear.",
          },
          { term: "Jazz pianist", detail: "Bravo! Could you conduct a seminar for my students about this tool?" },
          {
            term: "Singer and music producer",
            detail: "I absolutely love this! The visuals are great so is controlling the effects with your hands!",
          },
          {
            term: "Professional guitarist",
            detail: "I can imagine using this on my recordings to show our producer what I exactly want.",
          },
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/arkade/img-21.webp",
        alt: "Final testing and feedback sessions",
        width: 5760,
        height: 3240,
      },
      {
        type: "text",
        heading: "What I think",
        paragraphs: [
          "Arkade is just getting started. In the next version, I’m hoping to add a 3D tracking camera for accurate hand tracking, opening up new gestures and interactions. I’m interested in creating an invisible interface. What if you could sense changes in value or select effects without a UI? What if you could customise them? What if this worked live on stage? These are some questions I want to explore going ahead.",
          "That being said, thank you for sticking around till the end!",
        ],
      },
    ],
  },
  audioviz: {
    slug: "audioviz",
    title: "AudioViz",
    summary: "A tiny little (online) audio visualiser project.",
    summaryLink: {
      label: "Demo here",
      pageId: "spacedots",
      suffix: ".",
    },
    accentColor: "#8A3F7E",
    nextColor: "#2F8451",
    nextSlug: "circles",
    nextTitle: "Circles",
    nextImage: "/sites/gahan/circles/home-img.png",
    nextVariant: "circles",
    meta: [
      { label: "Course", value: "Intro to Programming" },
      { label: "Timeline", value: "24 hours" },
      { label: "Team", value: "Solo" },
      {
        label: "Mentors",
        links: [
          { label: "Dennis Paul", href: "https://dennisppaul.de/" },
          { label: "Jacob Remin", href: "https://jacobremin.com/" },
        ],
      },
    ],
    blocks: [
      {
        type: "image",
        src: "/sites/gahan/audioviz/spacedots.webp",
        alt: "AudioViz spacedots sphere audio visualizer preview",
        width: 2034,
        height: 1261,
      },
      {
        type: "text",
        heading: "Space dots",
        paragraphs: [
          'Looking at the night sky, I asked myself: "what if stars had ADHD?" that’s our inspiration. Imagine cosmic particles zipping faster as volume increases—like giving the universe an energy drink. As for that sphere, I’ve always wondered what my neighbour’s terrible bass-boosted music would look like in 3D. Turns out, visualising audio’s elements is less "cosmic wonder" and more "disco ball with a physics degree."',
        ],
      },
    ],
  },
  polls: {
    slug: "polls",
    title: "Polls",
    summary:
      "Redesigning Unacademy’s Polls feature to boost learner participation and provide educators with valuable insights through enhanced design.",
    accentColor: "#2D81F7",
    nextColor: "#3939AF",
    nextSlug: "lumonote",
    nextTitle: "Lumonote",
    nextImage: "/sites/gahan/lumonote/home-cover.webp",
    nextVariant: "lumonote",
    meta: [
      { label: "Year", value: "2022" },
      { label: "Timeline", value: "2 months" },
      {
        label: "Product & design team",
        links: [
          { label: "Parul Bhatti", href: "https://www.linkedin.com/in/parul-bhatti-7250a716/" },
          { label: "Himanjali Jhala", href: "https://www.linkedin.com/in/himanjali-jhala-026092144/" },
        ],
      },
      {
        label: "Creative team",
        links: [
          { label: "Kailash B", href: "https://www.linkedin.com/in/iamkailash/" },
          { label: "Anukriti Vijayavargia", href: "https://www.linkedin.com/in/anukritivijayavargia/" },
        ],
      },
    ],
    blocks: [
      {
        type: "image",
        src: "/sites/gahan/polls/cover.webp",
        alt: "Cover image for Polls by Unacademy",
        width: 1920,
        height: 1080,
      },
      {
        type: "text",
        heading: "At a glance",
        paragraphs: [
          "Enhancing Polls to make it more engaging and insightful for educators, while improving its prominence, adding delight factor, and delayed gratification for learners.",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/polls/glance.webp",
        alt: "All the designs for polls at a glance",
        width: 2800,
        height: 8480,
      },
      {
        type: "text",
        heading: "Why redesign Polls?",
        paragraphs: [
          "Educators and learners deemed it outdated as the ROI was pretty low for both parties due to a lack of updates since 2020. This caused usage to drop: from 83% to 61% for educators and 75% to 47% for learners.",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/polls/banner-educator.webp",
        alt: "Banner for educator section",
        width: 3068,
        height: 810,
      },
      {
        type: "text",
        heading: "The showrunners",
        paragraphs: [
          "Educators are at the forefront of Unacademy. We ensured that we maintained the highest quality while onboarding them. This meant we had to give them the right tools to help them achieve their goals.",
        ],
      },
      {
        type: "video",
        src: "/sites/gahan/polls/educator-old-design.mp4",
        width: 1920,
        height: 1022,
      },
      {
        type: "text",
        heading: "The problem",
        paragraphs: [
          "Through intensive research, shadowing sessions, and direct feedback, we gathered insights from educators. Here’s what they had to tell us:",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/polls/educator-feedback.webp",
        alt: "The feedback we gathered from educators regarding the old design of polls",
        width: 1920,
        height: 820,
      },
      {
        type: "text",
        heading: "Poll in progress",
        paragraphs: [
          "Once the educator has created the poll, they are shown the interface for tracking responders and the cumulative result of chosen options.",
        ],
      },
      {
        type: "image",
        src: "/sites/gahan/polls/educator-poll-in-progress.webp",
        alt: "Old designs, iterations and new designs for educator polls",
        width: 2700,
        height: 9820,
      },
      {
        type: "image",
        src: "/sites/gahan/polls/banner-learners.webp",
        alt: "Banner for learners section",
        width: 4096,
        height: 1082,
      },
      {
        type: "video",
        src: "/sites/gahan/polls/learner-old-flow.mp4",
        width: 1920,
        height: 1080,
      },
      {
        type: "image",
        src: "/sites/gahan/polls/learner-feedback.webp",
        alt: "The feedback we gathered from learners regarding the old design of polls",
        width: 1800,
        height: 820,
      },
      {
        type: "image",
        src: "/sites/gahan/polls/poll-begins.webp",
        alt: "Designs for the poll in progress",
        width: 2700,
        height: 9035,
      },
      {
        type: "image",
        src: "/sites/gahan/polls/poll-results.webp",
        alt: "Designs for the poll results",
        width: 2700,
        height: 6508,
      },
      {
        type: "video",
        src: "/sites/gahan/polls/save-poll-4k.mp4",
        width: 1920,
        height: 1176,
      },
      {
        type: "image",
        src: "/sites/gahan/polls/poll-ranking.webp",
        alt: "Designs for the poll ranking",
        width: 2700,
        height: 7389,
      },
      {
        type: "image",
        src: "/sites/gahan/polls/conclusion.webp",
        alt: "Mockup of the new polls for learners",
        width: 2640,
        height: 1600,
      },
      {
        type: "text",
        heading: "Conclusion",
        paragraphs: [
          "Unfortunately, this project did not see the light of the day. The business priorities changed and we had to shift our focus to another project with immediate effect. However, I did not consider this a loss! I was fortunate enough to work on this and the learnings that followed are invaluable.",
        ],
      },
    ],
  },
  circles: {
    slug: "circles",
    title: "Circles",
    summary:
      "Anonymous, algorithm-curated groups in Spotify that allow you to discover how others learn through podcasts, audiobooks, and courses.",
    accentColor: "#2F8451",
    nextColor: "#FF653F",
    nextSlug: "arkade",
    nextTitle: "Arkade",
    nextImage: "/sites/gahan/cards/card-arkade.webp",
    nextVariant: "arkade",
    protected: true,
    meta: [
      { label: "Partner", value: "Spotify (via CIID)" },
      { label: "Role", value: "Interaction Designer" },
      { label: "Timeline", value: "4 weeks" },
      { label: "Scope", value: "Product & Concept" },
    ],
    blocks: [
      {
        type: "text",
        heading: "Protected case study",
        paragraphs: [
          "This case study was developed in collaboration with Spotify during CIID and is password-protected under NDA.",
        ],
      },
    ],
  },
};

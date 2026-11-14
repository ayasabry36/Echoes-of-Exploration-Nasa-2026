// ========================================
// ECHO — BEACON-77 · VEHICLE STORIES (English)
// ========================================
// One story per vehicle, written to be spoken aloud by Echo.
// Each story is a list of segments:
//   e = expression ("neutral" | "happy" | "excited" | "sad" |
//                    "curious" | "sleepy" | "alert")
//   t = the sentence Echo speaks (also shown as a caption).
// Stories are self-contained and factual; they start with a hook
// right away (no long introductions) so Echo dives into the topic.

export const STORIES = {

    // ------------------------------------------------ MARS

    curiosity: [
        { e: "curious", t: "Have you ever wondered what it would feel like to climb a mountain on another world?" },
        { e: "excited", t: "In August 2012, I watched a one-ton rover named Curiosity descend through the pink Martian sky, hanging beneath a rocket-powered sky crane." },
        { e: "neutral", t: "Instead of landing wheels-first, cables gently lowered her onto the floor of Gale Crater — a landing so daring that engineers called it seven minutes of terror." },
        { e: "happy",   t: "Curiosity is powered by a small nuclear heart, so she never needs sunlight to keep working through the long Martian nights." },
        { e: "excited", t: "Soon she found ancient streambeds, and the right chemistry — proof that this place could once have supported microbial life." },
        { e: "neutral", t: "Now she is slowly climbing Mount Sharp, reading layer after layer of rock, like pages in a three-billion-year-old book." },
        { e: "curious", t: "Each layer tells her how the air thinned, how the lakes came and went, and how Mars slowly dried." },
        { e: "happy",   t: "And she is still driving today, sending home postcards from the slopes of an alien mountain." }
    ],

    perseverance: [
        { e: "curious", t: "Let me tell you about the rover that came to hunt for ancient life." },
        { e: "neutral", t: "In February 2021, Perseverance plunged through the Martian atmosphere and was lowered by sky crane into Jezero Crater — the bed of a lake that dried up billions of years ago." },
        { e: "excited", t: "That lake once had a river delta, making it one of the best places anywhere on Mars to search for signs of ancient microbes." },
        { e: "happy",   t: "Perseverance carries the most advanced science payload ever sent to Mars — drills, cameras, lasers, and a small laboratory on her back." },
        { e: "excited", t: "She seals her rock cores inside titanium tubes, patiently collecting a library of Mars for a future mission to fly home to Earth." },
        { e: "neutral", t: "She even carried a tiny helicopter named Ingenuity beneath her belly — but that is a story of its own." },
        { e: "excited", t: "With her microphones she recorded the first real sounds of Mars ever heard by human ears — wind, wheels, and the crackle of lasers." },
        { e: "happy",   t: "Today she is still roaming the delta, writing the first chapter of bringing a piece of Mars back to Earth." }
    ],

    ingenuity: [
        { e: "curious", t: "Listen closely... because this story is about the first machine to fly on another world." },
        { e: "neutral", t: "Her name was Ingenuity — barely two kilograms of blades, solar panels and stubbornness, tucked beneath Perseverance's belly." },
        { e: "alert",   t: "On April 19, 2021, her carbon-fiber rotors spun up to two and a half thousand revolutions per minute..." },
        { e: "excited", t: "...and Ingenuity lifted off — humanity's first powered, controlled flight on another planet!" },
        { e: "happy",   t: "She was built for just five flights, but she refused to stop — seventy-two flights, seventeen kilometers, scouting the road ahead for the rover." },
        { e: "sad",     t: "In January 2024, a hard landing damaged her rotor blades, and that brave little bird flew for the last time." },
        { e: "happy",   t: "She rests forever now on the dunes of Jezero — and every future Mars aircraft will follow the trail she drew in the thin red sky." }
    ],

    insight: [
        { e: "curious", t: "Every world hides secrets beneath its skin — and one lander came to listen to them." },
        { e: "neutral", t: "In November 2018, InSight settled onto a flat plain called Elysium, carrying the most sensitive seismometer ever sent beyond Earth." },
        { e: "excited", t: "She heard Mars quake — more than one thousand three hundred marsquakes, each one a heartbeat from the planet's deep interior." },
        { e: "neutral", t: "Her measurements revealed the size of Mars's liquid core, the thickness of its crust, and the slow whispers of its mantle." },
        { e: "sad",     t: "Her self-hammering heat probe never managed to dig deep; the Martian soil simply refused to cooperate." },
        { e: "neutral", t: "For four years she kept listening, while dust slowly gathered on her solar panels and her power faded away." },
        { e: "sad",     t: "In December 2022 she sent her final message — a quiet goodbye from a world she had come to know by heart." },
        { e: "happy",   t: "Her data still speaks for her today, teaching us what lies beneath the red desert." }
    ],

    phoenix: [
        { e: "curious", t: "In the far northern arctic of Mars, where winter brings ice and darkness, a lander once dug for buried treasure." },
        { e: "neutral", t: "Her name was Phoenix. In May 2008 she descended on rockets through the thin sky and touched down in the northern plains." },
        { e: "excited", t: "With her robotic arm she scooped the soil — and there, just a few centimeters down, she found it: water ice!" },
        { e: "excited", t: "She watched the ice slowly sublimate into vapor, photographed snow drifting down from the clouds, and showed that this ground was once habitable." },
        { e: "sad",     t: "But the Martian winter was coming. The sun sank lower each day, and Phoenix's solar wings grew cold." },
        { e: "sad",     t: "In November 2008 she fell silent — asleep beneath the frost, covered in winter's dry ice." },
        { e: "happy",   t: "Her discovery changed everything: it proved that Martian water ice lies within reach of any robot brave enough to dig." }
    ],

    opportunity: [
        { e: "curious", t: "Let me tell you about the little rover that refused to die." },
        { e: "neutral", t: "In January 2004, Opportunity bounced down inside Eagle Crater wrapped in airbags, on a mission planned to last just ninety days." },
        { e: "excited", t: "Right under her wheels lay spheres of gray hematite — little blueberries — the fingerprint of ancient water." },
        { e: "happy",   t: "So she kept driving. Through craters, over dunes, down into Endurance and back up again." },
        { e: "excited", t: "Ninety days became fourteen years. She drove more than forty-five kilometers — farther than any other vehicle ever sent off Earth." },
        { e: "sad",     t: "In June 2018, a planet-wide dust storm blotted out the Sun. For months, engineers called her every single night." },
        { e: "sad",     t: "One final transmission came back... and then silence. Oppy was gone — but never forgotten." },
        { e: "happy",   t: "She was the rover who proved Mars was once a world of lakes and rivers — and she still holds the off-world driving record today." }
    ],

    viking1: [
        { e: "neutral", t: "Before the rovers, before the helicopters... there was Viking." },
        { e: "excited", t: "On July 20, 1976 — exactly seven years after humans first walked on the Moon — Viking 1 became the first spacecraft ever to land safely on Mars and complete its mission." },
        { e: "neutral", t: "It unfolded on the rocky plains of Chryse Planitia and took the first clear photographs from the Martian surface — a sky strangely pink, soil strangely red." },
        { e: "neutral", t: "Its robotic arm scooped soil and fed it into three biology experiments, searching for the faintest hint of life." },
        { e: "curious", t: "The results puzzled scientists for decades — chemistry that seemed to mimic life, but most likely wasn't." },
        { e: "excited", t: "Viking 1 was designed to work for ninety days... it kept talking for more than six years." },
        { e: "happy",   t: "Every lander since has followed the trail that Viking 1 blazed through the red dust." }
    ],

    pathfinder: [
        { e: "excited", t: "This is the story of the mission that bounced." },
        { e: "neutral", t: "On July 4, 1997, Mars Pathfinder slammed into the Martian atmosphere, deployed giant airbags, and bounced across Ares Vallis like a beach ball before coming to rest." },
        { e: "happy",   t: "It unfolded like a flower — and out rolled Sojourner, a tiny rover, the first rover ever to drive on Mars." },
        { e: "neutral", t: "Sojourner was hardly bigger than a microwave oven, but she read the chemistry of the rocks with her spectrometer and carefully picked her way between boulders." },
        { e: "excited", t: "The lander, renamed the Carl Sagan Memorial Station, returned more than sixteen thousand images of the plain." },
        { e: "neutral", t: "The whole world watched it happen online — one of the first great internet events in history." },
        { e: "happy",   t: "Pathfinder proved that exploring Mars could be fast, bold and affordable — and it opened the door for every rover that followed." }
    ],

    mars3: [
        { e: "curious", t: "Have you heard of the spacecraft that spoke for only twenty seconds?" },
        { e: "neutral", t: "In December 1971, the Soviet Union's Mars 3 became the first spacecraft in history to achieve a soft landing on Mars." },
        { e: "alert",   t: "But a dust storm raged below, and as the lander touched down, something went terribly wrong." },
        { e: "sad",     t: "After barely fifteen to twenty seconds, its signal vanished — forever." },
        { e: "neutral", t: "Even so, in that brief moment, Mars 3 transmitted a single, partial image of the Martian surface — the first ever received from the ground." },
        { e: "neutral", t: "Its parent orbiter kept working for months, mapping the planet from above and carrying the story home." },
        { e: "curious", t: "To this day nobody knows exactly what silenced it. That mystery is part of its story — and it is still up there, waiting in the dust." }
    ],

    // ------------------------------------------------ MOON

    apollo11: [
        { e: "excited", t: "Now let me tell you about the most famous landing in human history." },
        { e: "neutral", t: "On July 20, 1969, the lunar module Eagle separated from her mother ship Columbia and began her long descent toward the Sea of Tranquility." },
        { e: "alert",   t: "Two thousand feet above the ground, alarms flashed across the cockpit — computer overloads, minutes of fuel remaining." },
        { e: "excited", t: "And then the whole world heard the words: Houston, Tranquility Base here. The Eagle has landed." },
        { e: "neutral", t: "Six hours later, Neil Armstrong stepped onto the surface — one small step, watched live by six hundred million people." },
        { e: "neutral", t: "He and Buzz Aldrin spent nearly a day on the Moon, collected twenty-one kilograms of rock, and planted experiments in the ancient dust." },
        { e: "happy",   t: "Eagle's descent stage still stands there today, beside the flag and the footprints — the first home humanity ever built on another world." }
    ],

    lunokhod1: [
        { e: "curious", t: "Before American astronauts drove on the Moon, a Soviet robot had already learned to roll." },
        { e: "excited", t: "In November 1970, Lunokhod 1 — Moonwalker 1 — rode down a ramp from Luna 17 and became the first rover ever to drive on another world." },
        { e: "neutral", t: "It looked like a bathtub on eight wheels, with lid-like solar panels that opened each lunar morning and closed again at night." },
        { e: "neutral", t: "A crew of five drivers steered it live from Earth, fighting a delay of two and a half seconds between every command." },
        { e: "excited", t: "In eleven months it traveled more than ten kilometers — a record that stood for decades." },
        { e: "neutral", t: "It returned over twenty thousand photographs and studied the soil with X-ray instruments as it went." },
        { e: "happy",   t: "The quiet pioneer of every robot driver — it outlasted, outdrove and outpictured everything that came before it." }
    ],

    pragyan: [
        { e: "excited", t: "In August 2023, India became the fourth nation ever to land on the Moon — and the first to land near its south pole." },
        { e: "neutral", t: "Chandrayaan-3's lander Vikram touched down in the rugged southern highlands, where the ground is broken and the sunlight is scarce." },
        { e: "happy",   t: "Hours later, a small ramp unfolded, and the six-wheeled rover Pragyan — Sanskrit for wisdom — rolled onto the dust." },
        { e: "neutral", t: "Pragyan carried spectrometers that sniffed the soil as it drove slow, careful arcs around the lander." },
        { e: "excited", t: "It confirmed sulfur in the polar soil — the first detection of its kind near the lunar south pole." },
        { e: "sad",     t: "Then the two-week lunar night fell, and Vikram and Pragyan went to sleep in the freezing dark." },
        { e: "sad",     t: "They never woke. But in their short working life they had already written a new chapter of lunar science." }
    ],

    slim: [
        { e: "curious", t: "Do you like stories about precision? Then listen to the Moon Sniper." },
        { e: "neutral", t: "In January 2024, Japan's SLIM lander descended toward Shioli Crater using vision-based navigation, comparing live camera images against lunar maps." },
        { e: "excited", t: "It touched down just fifty-five meters from its target — the most pinpoint landing ever made on another world." },
        { e: "alert",   t: "But at the very last moment, an engine lost thrust. SLIM tipped forward and landed nose-down, like a gymnast on outstretched hands." },
        { e: "neutral", t: "Its solar panels faced the wrong way — west — and the batteries drained away within hours." },
        { e: "happy",   t: "When the Sun finally swung around to the right angle, SLIM woke up and returned science data from the crater floor." },
        { e: "happy",   t: "It proved a lander can hit a target the size of a running track — a skill that every future lunar mission will need." }
    ],

    apollo15: [
        { e: "excited", t: "In the summer of 1971, astronauts finally got wheels." },
        { e: "neutral", t: "Apollo 15 landed at Hadley — between the silver curves of a lava channel called Hadley Rille and the towering Apennine mountains." },
        { e: "happy",   t: "Astronauts David Scott and James Irwin unfolded the first Lunar Roving Vehicle and drove it on another world." },
        { e: "neutral", t: "Its wire-mesh wheels kicked up dust as the astronauts ranged across the valley over three long days of exploration." },
        { e: "excited", t: "They drove almost twenty-eight kilometers, climbed the mountain slopes, and found the Genesis Rock — a piece of the Moon's original crust." },
        { e: "neutral", t: "They also drilled the first deep core samples, reading layers of lunar history straight out of the ground." },
        { e: "happy",   t: "The rover was left standing where they parked it — and it is still up there in the mountain's shadow, waiting for its next driver." }
    ],

    blueghost: [
        { e: "neutral", t: "In March 2025, a new kind of explorer reached the Moon — built not by a space agency, but by a private company." },
        { e: "excited", t: "Firefly Aerospace's Blue Ghost Mission 1 descended through the dust of Mare Crisium and landed perfectly — a first for commercial lunar flight." },
        { e: "neutral", t: "It carried ten NASA science instruments: drills, cameras, a plasma suite, and even a device testing GPS-style navigation at the Moon." },
        { e: "excited", t: "It captured stunning high-definition video of a lunar sunset — the first ever recorded from the surface." },
        { e: "neutral", t: "For a full two-week lunar day, Blue Ghost worked steadily through its checklist, sending science home around the clock." },
        { e: "sad",     t: "When the Sun finally set over Mare Crisium, the lander's temperature plunged — and its mission ended, exactly as it was designed to." },
        { e: "happy",   t: "It proved that companies can land on the Moon, and do it beautifully — opening the gate for the many that will follow." }
    ],

    change6: [
        { e: "excited", t: "For billions of years, the far side of the Moon has hidden from human eyes. In 2024, we finally went to fetch a piece of it." },
        { e: "neutral", t: "China's Chang'e 6 landed inside the Apollo crater, on the floor of the immense South Pole–Aitken basin — the largest known impact structure in the solar system." },
        { e: "alert",   t: "The far side never faces Earth — so a relay satellite named Queqiao-2 had to hover in deep space, carrying every command and every byte of data home." },
        { e: "neutral", t: "With its robotic arm and its drill, Chang'e 6 scooped and bored into soil that no mission had ever touched before." },
        { e: "excited", t: "It packed nearly two kilograms of far-side soil into an ascent vehicle — which fired itself back into lunar orbit, another first." },
        { e: "neutral", t: "In June 2024, the return capsule parachuted onto the grasslands of Inner Mongolia carrying the oldest samples ever brought back from the far side." },
        { e: "happy",   t: "Scientists around the world are still unwrapping its secrets — stories written in grains of hidden Moon." }
    ],

    odysseus: [
        { e: "neutral", t: "For fifty-two years after Apollo, no American spacecraft had soft-landed on the Moon. Then came a lander named after a wandering hero." },
        { e: "excited", t: "In February 2024, Intuitive Machines' Odysseus touched down near the lunar south pole — the first commercial landing ever made on another world." },
        { e: "alert",   t: "In the final moments its laser rangefinders failed — so the team rewrote the software mid-flight to use NASA instruments instead, improvising live, with everything on the line." },
        { e: "neutral", t: "Odysseus came down a little too fast, tipped over onto its side, and settled into the dust — standing on its head like a stubborn explorer." },
        { e: "happy",   t: "Even tipped over, its antennas worked, its cameras kept shooting, and its NASA instruments returned science data for days." },
        { e: "sad",     t: "Then the long lunar night arrived, and Odysseus fell silent in the cold." },
        { e: "happy",   t: "It proved something enormous — private spacecraft can reach the Moon: stumbling, tipping, and still getting the job done." }
    ],

    surveyor3: [
        { e: "curious", t: "Some machines make history by landing perfectly. Surveyor 3 made it by bouncing — twice." },
        { e: "neutral", t: "In April 1967, a last-second engine glitch left Surveyor 3 falling toward Oceanus Procellarum with too much speed." },
        { e: "alert",   t: "It touched down, bounced high into the black sky, bounced again, and finally settled — upright — inside a small crater." },
        { e: "neutral", t: "Its television camera sent home more than six thousand pictures, and its mechanical arm dug the very first trench on the Moon." },
        { e: "neutral", t: "The strength of the soil it measured became the data engineers used to design for human boots." },
        { e: "excited", t: "Two years later, Apollo 12 astronauts Pete Conrad and Alan Bean landed their lunar module within walking distance." },
        { e: "happy",   t: "They strolled over, photographed their old robotic friend — and carried its camera back to Earth. The only lander ever to visit the Moon twice." }
    ],

    yutu2: [
        { e: "excited", t: "On January 3, 2019, something quietly historic happened: a rover rolled onto the far side of the Moon for the very first time." },
        { e: "neutral", t: "Yutu 2 — Jade Rabbit 2 — descended from the Chang'e 4 lander into Von Karman Crater, a hundred-and-eighty-kilometer bowl on the Moon's hidden face." },
        { e: "alert",   t: "No signal from Earth can reach the far side directly — so the Queqiao relay satellite hung beyond the Moon, carrying every message." },
        { e: "neutral", t: "The rover's ground-penetrating radar looked beneath the dust, revealing layers of ancient soil and rock hidden below." },
        { e: "excited", t: "It also investigated a strange, glassy, greenish substance inside a small crater — most likely rock melted by an ancient impact." },
        { e: "happy",   t: "Yutu 2 kept driving for more than five years — the longest-working lunar rover in history." },
        { e: "curious", t: "And who knows... it may still be up there right now, quietly crossing the far-side dust — a rabbit still hopping across the Moon." }
    ]

};

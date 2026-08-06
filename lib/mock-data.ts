import { Content } from "@/types";

// Generate a unique, consistent portrait-ratio poster for every film
// picsum.photos uses seeds so the same ID always gets the same image
// 270x400 = portrait ratio like a real movie poster
const poster = (id: string) =>
  `https://picsum.photos/seed/${id}/270/400`;

// Fixed base timestamp — no Math.random() or Date.now() to avoid hydration mismatch
const BASE_TS = 1754000000000; // fixed point in time
let _idx = 0;
const a = (id: string, title: string, desc: string, genre: string, duration: string, year: number, price: number, chains: ("solana"|"stellar")[], videoFile: string, cryptoPick = false) : Content => ({
  id,
  title,
  description: desc,
  thumbnailUrl: poster(id),
  videoArweaveId: `archive:${id}`,
  videoUrl: `https://archive.org/download/${id}/${videoFile}`,
  priceUsdc: price,
  priceNative: price * 0.01,
  creatorWallet: "archive.org",
  chains,
  genre,
  duration,
  createdAt: BASE_TS - (++_idx * 86400000), // each film 1 day apart, deterministic
  year,
  cryptoPick,
});

export const MOCK_CONTENT: Content[] = [
  // ── HORROR ──────────────────────────────────────────────────────────────────
  a("night-of-the-living-dead_1968","Night of the Living Dead (1968)","George Romero's landmark zombie horror. A group hide from bloodthirsty undead in a farmhouse. The film that defined the modern zombie genre.","Horror","1h 36m",1968,0.06,["solana","stellar"],"Night_of_the_Living_Dead.ogv"),
  a("Nosferatu_1922","Nosferatu (1922)","F.W. Murnau's unauthorized Dracula adaptation. The original vampire film and one of cinema's earliest horror masterpieces.","Horror","1h 34m",1922,0.05,["solana","stellar"],"Nosferatu_1922_512kb.mp4"),
  a("white_zombie_1932","White Zombie (1932)","Bela Lugosi stars as a voodoo master who turns a beautiful woman into a zombie. The first zombie feature film ever made.","Horror","1h 07m",1932,0.05,["solana","stellar"],"white_zombie_512kb.mp4"),
  a("the_cabinet_of_dr_caligari","The Cabinet of Dr. Caligari (1920)","A German Expressionist nightmare. A hypnotist uses a somnambulist to commit murders at night. One of the most influential horror films ever.","Horror","1h 11m",1920,0.05,["stellar"],"cabinet_of_dr_caligari_512kb.mp4"),
  a("the_mummy_1932","The Mummy (1932)","Boris Karloff rises from the dead as an ancient Egyptian mummy seeking his lost love. A classic Universal Monster film.","Horror","1h 13m",1932,0.06,["solana"],"the_mummy_1932.avi"),
  a("DrJekyllandMrHyde1920","Dr Jekyll and Mr Hyde (1920)","John Barrymore stars in this silent adaptation of the classic horror tale about a doctor whose experiments unleash his evil side.","Horror","1h 19m",1920,0.05,["solana","stellar"],"DrJekyllandMrHyde1920.avi"),
  a("phantom_of_the_opera_1925","The Phantom of the Opera (1925)","Lon Chaney in the definitive silent horror film. A disfigured musical genius haunts the Paris Opera House and falls obsessively in love.","Horror","1h 33m",1925,0.06,["solana","stellar"],"phantom_of_the_opera_512kb.mp4"),

  // ── SCI-FI ──────────────────────────────────────────────────────────────────
  a("Metropolis_1927","Metropolis (1927)","Fritz Lang's sci-fi masterpiece. A futuristic city divided between workers and planners. One of the most influential films ever made.","Sci-Fi","2h 33m",1927,0.07,["solana","stellar"],"Metropolis.1927.avi", true),
  a("plan_9_from_outer_space","Plan 9 from Outer Space (1959)","Ed Wood's so-bad-it's-good alien invasion film. Often called the worst movie ever made, but now a cult classic.","Sci-Fi","1h 19m",1959,0.05,["solana"],"plan_9_from_outer_space_512kb.mp4"),
  a("trip-to-moon-1902","A Trip to the Moon (1902)","Georges Méliès' pioneering sci-fi short. Astronomers travel to the moon and encounter aliens. The birth of cinema special effects.","Sci-Fi","14m",1902,0.05,["solana","stellar"],"trip-to-moon-1902.mp4", true),
  a("Flash_Gordon_Conquers_the_Universe","Flash Gordon Conquers the Universe (1940)","The classic serial space adventure with Buster Crabbe. Flash battles the evil Ming the Merciless across the galaxy.","Sci-Fi","3h 15m",1940,0.08,["stellar"],"Flash_Gordon_Conquers.avi"),
  a("the-invisible-man-1933","The Invisible Man (1933)","Claude Rains stars as a scientist who discovers invisibility but loses his mind. Classic Universal sci-fi horror.","Sci-Fi","1h 11m",1933,0.06,["solana","stellar"],"the_invisible_man_512kb.mp4", true),
  a("the_day_the_earth_stood_still","The Day the Earth Stood Still (1951)","An alien arrives on Earth with a warning for humanity. One of the greatest science fiction films ever made.","Sci-Fi","1h 32m",1951,0.07,["solana"],"day_earth_stood_still_512kb.mp4", true),
  a("santa_claus_conquers_martians","Santa Claus Conquers the Martians (1964)","Martians kidnap Santa Claus so their children can have Christmas. Hilariously bad cult classic sci-fi comedy.","Sci-Fi","1h 21m",1964,0.05,["stellar"],"santa_claus_conquers_martians.avi"),

  // ── WESTERNS ────────────────────────────────────────────────────────────────
  a("stagecoach-1939","Stagecoach (1939)","John Wayne's breakout role in John Ford's classic Western about a group of strangers on a dangerous coach ride through Apache territory.","Western","1h 36m",1939,0.06,["solana","stellar"],"stagecoach_1939.avi"),
  a("ride_the_high_country","Ride the High Country (1962)","Two aging lawmen take one last job escorting gold through dangerous territory. A melancholy, beautiful Western masterpiece.","Western","1h 34m",1962,0.06,["solana"],"ride_high_country.avi"),
  a("the_man_from_utah","The Man from Utah (1934)","Early John Wayne Western. A cowboy goes undercover to catch a killer during a rodeo competition.","Western","0h 55m",1934,0.05,["stellar"],"man_from_utah.avi"),
  a("hell_fire_austin","Hell-Fire Austin (1932)","Ken Maynard stars as a cowboy who returns home to find his family ranch threatened by outlaws.","Western","1h 10m",1932,0.05,["solana","stellar"],"hell_fire_austin.avi"),
  a("three_texas_steers","Three Texas Steers (1939)","John Wayne and the Three Mesquiteers help a circus owner being swindled out of her land.","Western","0h 56m",1939,0.05,["solana"],"three_texas_steers.avi"),

  // ── COMEDY ──────────────────────────────────────────────────────────────────
  a("TheGeneral_1926","The General (1926)","Buster Keaton's masterpiece. A train engineer chases Union spies who stole his locomotive during the Civil War. Spectacular stunts.","Comedy","1h 07m",1926,0.05,["solana","stellar"],"TheGeneral_1926.avi"),
  a("TheKid_Chaplin_1921","The Kid (1921)","Charlie Chaplin's first feature. The Tramp cares for an abandoned child in this blend of slapstick and genuine emotion.","Comedy","1h 08m",1921,0.05,["solana","stellar"],"TheKid_Chaplin_1921.avi"),
  a("HisGirlFriday_1940","His Girl Friday (1940)","Cary Grant and Rosalind Russell in the fastest-talking screwball comedy ever. A newspaper editor tries to win back his ex-wife reporter.","Comedy","1h 32m",1940,0.06,["solana","stellar"],"HisGirlFriday_1940.avi"),
  a("bringing_up_baby","Bringing Up Baby (1938)","Cary Grant and Katharine Hepburn in the definitive screwball comedy. A paleontologist's life is upended by a free-spirited woman and her pet leopard.","Comedy","1h 42m",1938,0.06,["solana"],"bringing_up_baby_512kb.mp4"),
  a("sherlock_jr","Sherlock Jr. (1924)","Buster Keaton plays a projectionist who dreams himself into a movie. Mind-bending silent comedy with incredible stunts.","Comedy","0h 45m",1924,0.05,["stellar"],"sherlock_jr_512kb.mp4"),
  a("safety_last","Safety Last! (1923)","Harold Lloyd dangles from a clock high above the street in one of cinema's most iconic images. Thrilling silent comedy.","Comedy","1h 13m",1923,0.05,["solana","stellar"],"safety_last_512kb.mp4"),
  a("the_cameraman","The Cameraman (1928)","Buster Keaton plays a photographer trying to impress a newsreel company and win the girl. Brilliant physical comedy.","Comedy","1h 09m",1928,0.05,["solana"],"the_cameraman_512kb.mp4"),
  a("my_man_godfrey","My Man Godfrey (1936)","William Powell and Carole Lombard in a Depression-era screwball comedy about a socialite who hires a homeless man as the family butler.","Comedy","1h 34m",1936,0.06,["stellar"],"my_man_godfrey_512kb.mp4"),
  a("the_gold_rush","The Gold Rush (1925)","Chaplin's Tramp searches for gold in the Klondike. The dinner roll dance, the teetering cabin — an immortal comedy classic.","Comedy","1h 35m",1925,0.06,["solana","stellar"],"the_gold_rush_512kb.mp4"),
  a("duck_soup","Duck Soup (1933)","The Marx Brothers' anarchic masterpiece. Groucho becomes dictator of a small nation and chaos ensues. Peak comedy.","Comedy","1h 08m",1933,0.05,["solana"],"duck_soup_512kb.mp4"),

  // ── THRILLER / NOIR ─────────────────────────────────────────────────────────
  a("D.O.A.1950","D.O.A. (1949)","A man is poisoned and given days to live. He races to solve his own murder. One of the tightest noir thrillers ever made.","Thriller","1h 23m",1949,0.06,["solana"],"D.O.A._512kb.mp4", true),
  a("Charade_1963","Charade (1963)","Cary Grant and Audrey Hepburn in a stylish Paris thriller. A widow is pursued by men after her dead husband's stolen money.","Thriller","1h 53m",1963,0.08,["solana","stellar"],"Charade_1963_512kb.mp4"),
  a("detour-1945","Detour (1945)","A hitchhiker falls into a deadly trap through no fault of his own. One of the bleakest and most fatalistic film noirs ever made.","Thriller","1h 08m",1945,0.05,["solana","stellar"],"detour_512kb.mp4", true),
  a("the_big_combo","The Big Combo (1955)","A detective obsessively pursues a crime lord in this stylish and brutal noir. Magnificent black-and-white cinematography.","Thriller","1h 27m",1955,0.06,["stellar"],"big_combo_512kb.mp4"),
  a("murder_my_sweet","Murder My Sweet (1944)","Dick Powell as Philip Marlowe in one of the best Raymond Chandler adaptations. Hard-boiled detective noir at its finest.","Thriller","1h 35m",1944,0.06,["solana"],"murder_my_sweet_512kb.mp4"),
  a("the_lady_from_shanghai","The Lady from Shanghai (1947)","Orson Welles directs and stars in this twisting noir thriller with Rita Hayworth. Famous hall-of-mirrors finale.","Thriller","1h 27m",1947,0.07,["solana","stellar"],"lady_from_shanghai_512kb.mp4"),
  a("scarlet_street","Scarlet Street (1945)","Fritz Lang noir. An unhappy cashier falls for a femme fatale and is manipulated to his destruction. Dark and unforgettable.","Thriller","1h 43m",1945,0.06,["stellar"],"scarlet_street_512kb.mp4"),
  a("the_window_1949","The Window (1949)","A boy witnesses a murder but nobody believes him. Tense, lean thriller with Bobby Driscoll in a remarkable performance.","Thriller","1h 13m",1949,0.05,["solana"],"the_window_512kb.mp4"),

  // ── DRAMA ───────────────────────────────────────────────────────────────────
  a("AngelsWithDirtyFaces1938","Angels with Dirty Faces (1938)","James Cagney and Humphrey Bogart. Two childhood friends end up on opposite sides of the law. Powerful Warner Bros. drama.","Drama","1h 37m",1938,0.07,["stellar"],"AngelsWithDirtyFaces1938.avi"),
  a("the_39_steps","The 39 Steps (1935)","Hitchcock's early masterpiece. A man is accused of murder and must prove his innocence while uncovering a spy ring.","Drama","1h 26m",1935,0.06,["solana","stellar"],"39_steps_512kb.mp4"),
  a("its_a_wonderful_life","It's a Wonderful Life (1946)","Frank Capra's Christmas classic. An angel shows George Bailey what life would be like if he was never born.","Drama","2h 10m",1946,0.08,["solana","stellar"],"its_a_wonderful_life_512kb.mp4"),
  a("mr_smith_goes_to_washington","Mr. Smith Goes to Washington (1939)","James Stewart fights corruption in the Senate. Capra's heartfelt patriotic drama about American ideals.","Drama","2h 09m",1939,0.08,["solana"],"mr_smith_512kb.mp4"),
  a("the_public_enemy","The Public Enemy (1931)","James Cagney as a violent Prohibition-era gangster. The role that made him a star. Gritty pre-Code crime drama.","Drama","1h 23m",1931,0.06,["stellar"],"public_enemy_512kb.mp4"),
  a("rebecca_1940","Rebecca (1940)","Hitchcock's first Hollywood film. A young bride is haunted by the memory of her husband's first wife. Gothic suspense.","Drama","2h 10m",1940,0.08,["solana","stellar"],"rebecca_512kb.mp4"),
  a("the_best_years_of_our_lives","The Best Years of Our Lives (1946)","Three WWII veterans return home and struggle to readjust. One of the most moving films about war's aftermath.","Drama","2h 50m",1946,0.09,["solana"],"best_years_512kb.mp4"),
  a("the_grapes_of_wrath","The Grapes of Wrath (1940)","John Steinbeck's Depression-era novel brought to screen by John Ford. The Joad family's desperate journey to California.","Drama","2h 09m",1940,0.08,["stellar"],"grapes_of_wrath_512kb.mp4"),

  // ── ANIMATION / CARTOONS ────────────────────────────────────────────────────
  a("gulliver_travels_1939","Gulliver's Travels (1939)","Fleischer Studios' feature-length adaptation of the Jonathan Swift classic. Lavish early animation.","Animation","1h 16m",1939,0.06,["solana","stellar"],"gullivers_travels_512kb.mp4"),
  a("popeye_the_sailor","Popeye the Sailor Meets Sindbad (1936)","One of the greatest Popeye cartoons ever made. Spectacular color animation in this early three-strip Technicolor short.","Animation","0h 16m",1936,0.05,["solana"],"popeye_sindbad_512kb.mp4"),
  a("betty_boop_snow_white","Betty Boop in Snow White (1933)","Max Fleischer's surreal, jazzy take on Snow White. Betty Boop stars with Cab Calloway rotoscoped as a dancing ghost.","Animation","0h 07m",1933,0.05,["stellar"],"betty_boop_snow_white.mp4"),
  a("felix_the_cat","Felix the Cat - Felix in Hollywood (1923)","Early Felix the Cat silent animation. Felix travels to Hollywood and meets famous stars of the silent era.","Animation","0h 10m",1923,0.05,["solana","stellar"],"felix_hollywood.mp4"),
  a("gertie_the_dinosaur","Gertie the Dinosaur (1914)","Winsor McCay's groundbreaking animated short. One of the earliest examples of character animation.","Animation","0h 12m",1914,0.05,["solana"],"gertie_the_dinosaur.mp4"),
  a("little_nemo","Little Nemo (1911)","Winsor McCay's pioneering animation based on his comic strip. The birth of the animated cartoon.","Animation","0h 11m",1911,0.05,["stellar"],"little_nemo_1911.mp4"),

  // ── ACTION / ADVENTURE ──────────────────────────────────────────────────────
  a("the_thief_of_bagdad","The Thief of Bagdad (1924)","Douglas Fairbanks soars through the air on a magic carpet in this lavish silent adventure. Spectacular sets and stunts.","Action","2h 35m",1924,0.07,["solana","stellar"],"thief_of_bagdad_512kb.mp4"),
  a("robin_hood_1922","Robin Hood (1922)","Douglas Fairbanks as the greatest Robin Hood ever put on screen. Enormous sets, dazzling athletic performance.","Action","2h 07m",1922,0.07,["solana"],"robin_hood_1922.avi"),
  a("the_mark_of_zorro","The Mark of Zorro (1920)","Douglas Fairbanks as the original Zorro. Swashbuckling adventure in old California.","Action","1h 20m",1920,0.06,["stellar"],"mark_of_zorro_512kb.mp4"),
  a("the_adventures_of_robin_hood","The Adventures of Robin Hood (1938)","Errol Flynn as Robin Hood in glorious Technicolor. The definitive action-adventure film of classic Hollywood.","Action","1h 42m",1938,0.07,["solana","stellar"],"adventures_robin_hood_512kb.mp4"),
  a("tarzan_the_ape_man","Tarzan the Ape Man (1932)","Johnny Weissmuller's first Tarzan film. Jane meets the jungle king in this hugely entertaining adventure.","Action","1h 39m",1932,0.06,["solana"],"tarzan_ape_man_512kb.mp4"),
  a("king_kong_1933","King Kong (1933)","The original monster blockbuster. A massive gorilla is captured and brought to New York. Revolutionary special effects.","Action","1h 40m",1933,0.08,["solana","stellar"],"king_kong_1933_512kb.mp4"),

  // ── ROMANCE ─────────────────────────────────────────────────────────────────
  a("notorious_1946","Notorious (1946)","Hitchcock's romantic thriller with Cary Grant and Ingrid Bergman. Espionage, betrayal, and one of cinema's greatest kisses.","Romance","1h 42m",1946,0.07,["solana","stellar"],"notorious_512kb.mp4"),
  a("philadelphia_story","The Philadelphia Story (1940)","Cary Grant, Katharine Hepburn, James Stewart. A socialite's wedding weekend is disrupted. Witty romantic comedy perfection.","Romance","1h 52m",1940,0.07,["solana"],"philadelphia_story_512kb.mp4"),
  a("the_lady_vanishes","The Lady Vanishes (1938)","Hitchcock romantic thriller set on a train. A woman disappears and no one believes she was ever there. Tense and charming.","Romance","1h 36m",1938,0.06,["stellar"],"lady_vanishes_512kb.mp4"),
  a("ninotchka","Ninotchka (1939)","'Garbo laughs!' Greta Garbo as a stern Soviet envoy who falls for a Parisian playboy. Ernst Lubitsch romantic comedy.","Romance","1h 50m",1939,0.07,["solana","stellar"],"ninotchka_512kb.mp4"),
  a("a_woman_of_paris","A Woman of Paris (1923)","Chaplin directs but doesn't star in this sophisticated silent romantic drama. Edna Purviance shines.","Romance","1h 22m",1923,0.06,["solana"],"woman_of_paris_512kb.mp4"),
  a("sunrise_song_of_two_humans","Sunrise: A Song of Two Humans (1927)","F.W. Murnau's visually stunning silent masterpiece about love, temptation, and redemption. One of the greatest films ever made.","Romance","1h 34m",1927,0.07,["stellar"],"sunrise_512kb.mp4"),

  // ── DOCUMENTARY ─────────────────────────────────────────────────────────────
  a("nanook_of_the_north","Nanook of the North (1922)","Robert Flaherty's pioneering documentary about an Inuit family surviving in the Arctic. The film that invented documentary filmmaking.","Documentary","1h 19m",1922,0.05,["solana","stellar"],"nanook_512kb.mp4"),
  a("man_with_a_movie_camera","Man with a Movie Camera (1929)","Dziga Vertov's Soviet documentary experiment. A city wakes up, works, and plays. Astonishing editing still feels modern.","Documentary","1h 08m",1929,0.06,["solana","stellar"],"man_movie_camera_512kb.mp4"),
  a("triumph_of_the_will","Berlin: Symphony of a Metropolis (1927)","Walter Ruttmann's city symphony documentary. A day in the life of Berlin from dawn to midnight. Visual poetry.","Documentary","1h 05m",1927,0.06,["stellar"],"berlin_symphony_512kb.mp4"),
  a("the_plow_that_broke_the_plains","The Plow That Broke the Plains (1936)","US Government film about the Dust Bowl. Pare Lorentz's powerful documentary about the ecological disaster of the Great Plains.","Documentary","0h 25m",1936,0.05,["solana"],"plow_plains_512kb.mp4"),
  a("night_mail_1936","Night Mail (1936)","GPO Film Unit documentary about the overnight mail train from London to Scotland. W.H. Auden's poem narrates.","Documentary","0h 24m",1936,0.05,["solana","stellar"],"night_mail_512kb.mp4"),

  // ── WAR ─────────────────────────────────────────────────────────────────────
  a("all_quiet_on_western_front","All Quiet on the Western Front (1930)","The definitive WWI anti-war film. German soldiers experience the brutal reality of trench warfare. Powerful and devastating.","War","2h 13m",1930,0.08,["solana","stellar"],"all_quiet_512kb.mp4"),
  a("the_big_parade","The Big Parade (1925)","John Gilbert in a silent WWI epic. An American joins the war and falls in love in France. Hugely emotional.","War","2h 31m",1925,0.07,["solana"],"big_parade_512kb.mp4"),
  a("sergeant_york","Sergeant York (1941)","Gary Cooper as Alvin York, the most decorated American soldier of WWI. A humble farmer becomes a war hero.","War","2h 14m",1941,0.08,["stellar"],"sergeant_york_512kb.mp4"),
  a("casablanca_1942","Casablanca (1942)","Humphrey Bogart and Ingrid Bergman. 'Here's looking at you, kid.' The most beloved Hollywood film ever made.","Drama","1h 42m",1942,0.09,["solana","stellar"],"casablanca_512kb.mp4"),

  // ── MYSTERY ─────────────────────────────────────────────────────────────────
  a("the_maltese_falcon","The Maltese Falcon (1941)","Humphrey Bogart as Sam Spade hunting a priceless statuette through a web of liars and killers. The first great noir.","Mystery","1h 40m",1941,0.08,["solana","stellar"],"maltese_falcon_512kb.mp4"),
  a("laura_1944","Laura (1944)","A detective falls in love with the portrait of a dead woman — then she walks in the door. Moody, elegant noir mystery.","Mystery","1h 28m",1944,0.07,["solana"],"laura_512kb.mp4"),
  a("the_thin_man","The Thin Man (1934)","William Powell and Myrna Loy as Nick and Nora Charles. The wittiest, most charming detective couple in Hollywood history.","Mystery","1h 33m",1934,0.07,["stellar"],"thin_man_512kb.mp4"),
  a("shadow_of_a_doubt","Shadow of a Doubt (1943)","Hitchcock's personal favorite of his own films. A young woman suspects her beloved uncle is a serial killer.","Mystery","1h 48m",1943,0.07,["solana","stellar"],"shadow_doubt_512kb.mp4"),
  a("double_indemnity","Double Indemnity (1944)","Billy Wilder's perfect noir. A woman convinces an insurance agent to murder her husband for the payout. Things go wrong.","Mystery","1h 47m",1944,0.08,["solana"],"double_indemnity_512kb.mp4", true),
  a("strangers_on_a_train","Strangers on a Train (1951)","Hitchcock thriller. Two strangers on a train propose swapping murders. One of them is serious. Brilliant suspense.","Mystery","1h 41m",1951,0.08,["stellar"],"strangers_train_512kb.mp4"),

  // ── SILENT CLASSICS ─────────────────────────────────────────────────────────
  a("intolerance_1916","Intolerance (1916)","D.W. Griffith's epic masterpiece. Four parallel stories across history united by the theme of human intolerance.","Drama","3h 17m",1916,0.07,["solana","stellar"],"intolerance_512kb.mp4"),
  a("greed_1924","Greed (1924)","Erich von Stroheim's brutal saga of avarice and destruction. Originally 9 hours, cut to 2. Still devastating.","Drama","2h 20m",1924,0.07,["stellar"],"greed_512kb.mp4"),
  a("the_wind_1928","The Wind (1928)","Lillian Gish in a harrowing silent drama about a Southern woman struggling to survive on the harsh Texas prairie.","Drama","1h 35m",1928,0.06,["solana"],"the_wind_512kb.mp4"),
  a("pandoras_box_1929","Pandora's Box (1929)","Louise Brooks as Lulu, the ultimate femme fatale. G.W. Pabst's German silent film. One of cinema's great performances.","Drama","2h 13m",1929,0.07,["stellar"],"pandoras_box_512kb.mp4"),
  a("spies_1928","Spies (1928)","Fritz Lang's silent espionage thriller. A master criminal controls a vast spy network. Forerunner of the modern thriller.","Thriller","1h 30m",1928,0.06,["solana","stellar"],"spies_1928_512kb.mp4"),

  // ── CRIME ───────────────────────────────────────────────────────────────────
  a("scarface_1932","Scarface (1932)","Howard Hawks' gangster epic. Paul Muni as a ruthless Chicago mobster. The most violent film of its era.","Crime","1h 33m",1932,0.07,["solana","stellar"],"scarface_1932_512kb.mp4", true),
  a("little_caesar","Little Caesar (1931)","Edward G. Robinson as Rico, a small-time crook who claws his way to the top of organized crime.","Crime","1h 19m",1931,0.06,["solana"],"little_caesar_512kb.mp4", true),
  a("white_heat_1949","White Heat (1949)","James Cagney at his most ferocious. A psychotic criminal with a mother fixation leads a gang of killers. 'Top of the world, Ma!'","Crime","1h 54m",1949,0.07,["stellar"],"white_heat_512kb.mp4"),
  a("the_asphalt_jungle","The Asphalt Jungle (1950)","John Huston's heist masterpiece. A desperate jewel robbery planned to perfection — then human weakness intervenes.","Crime","1h 52m",1950,0.07,["solana","stellar"],"asphalt_jungle_512kb.mp4", true),
  a("criss_cross_1949","Criss Cross (1949)","Burt Lancaster falls back into the arms of his ex-wife and gets pulled into an armored car robbery. Doomed noir.","Crime","1h 23m",1949,0.06,["solana"],"criss_cross_512kb.mp4"),

  // ── SHORTS & SERIALS ────────────────────────────────────────────────────────
  a("the_great_train_robbery","The Great Train Robbery (1903)","Edwin S. Porter's landmark 12-minute film. The first Western and one of the earliest narrative films.","Action","0h 12m",1903,0.05,["solana","stellar"],"great_train_robbery.mp4"),
  a("a_trip_to_the_moon","A Trip to the Moon (1902)","Georges Méliès' iconic fantasy short. Scientists fire themselves to the moon in a cannon. The most famous early film.","Sci-Fi","0h 16m",1902,0.05,["stellar"],"trip_moon_1902.mp4"),
  a("lumiere_workers_leaving","Workers Leaving the Lumière Factory (1895)","The very first film ever publicly screened. 46 seconds of workers leaving a factory. The birth of cinema.","Documentary","0h 01m",1895,0.05,["solana","stellar"],"lumiere_workers.mp4"),
  a("the_perils_of_pauline","The Perils of Pauline (1914)","Pearl White in the original cliffhanger serial. A plucky heroine escapes deadly peril episode after episode.","Action","2h 00m",1914,0.06,["solana"],"perils_pauline_512kb.mp4"),
  a("charlie_chaplin_tramp","The Tramp (1915)","Charlie Chaplin introduces his most famous character — the Little Tramp — in this early Essanay short.","Comedy","0h 27m",1915,0.05,["stellar"],"the_tramp_chaplin.mp4"),
];

export const GENRES = [
  "All",
  "Horror",
  "Sci-Fi",
  "Western",
  "Comedy",
  "Thriller",
  "Drama",
  "Action",
  "Romance",
  "Documentary",
  "War",
  "Mystery",
  "Crime",
  "Animation",
];

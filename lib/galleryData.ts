export interface Story {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  names: string;
  mainImage: string;
  images: string[];
}

export const galleryCategories = [
  "WEDDINGS",
  "HALDI",
  "PRE-WEDDING",
  "MATERNITY",
  "BABY & KIDS",
  "ENGAGEMENT",
  "PORTRAIT"
];

export const galleryStories: Story[] = [
  // WEDDINGS
  {
    id: "w1",
    slug: "wedding-session-1",
    title: "A TALE OF TWO HEARTS",
    category: "WEDDINGS",
    date: "JANUARY 10, 2026",
    names: "Rahul & Sneha (Session 1)",
    mainImage: "/assets/wedding/Wedding%201/1ssp02947-copy.jpg",
    images: [
      "/assets/wedding/Wedding%201/1ssp02947-copy.jpg",
      "/assets/wedding/Wedding%201/1ssp02954-copy.jpg",
      "/assets/wedding/Wedding%201/1ssp02959-copy.jpg",
      "/assets/wedding/Wedding%201/1ssp02966-copy.jpg",
      "/assets/wedding/Wedding%201/1ssp02985-copy.jpg",
      "/assets/wedding/Wedding%201/1ssp02988-copy.jpg",
      "/assets/wedding/Wedding%201/1ssp03005-copy.jpg",
      "/assets/wedding/Wedding%201/1ssp03026-copy.jpg"
    ]
  },
  {
    id: "w2",
    slug: "wedding-session-2",
    title: "VOWS UNDER THE STARS",
    category: "WEDDINGS",
    date: "JANUARY 22, 2026",
    names: "Vikram & Shweta (Session 2)",
    mainImage: "/assets/wedding/Wedding%202/1ssp02745-copy.jpg",
    images: [
      "/assets/wedding/Wedding%202/1ssp02745-copy.jpg",
      "/assets/wedding/Wedding%202/1ssp02751-copy.jpg",
      "/assets/wedding/Wedding%202/1ssp02707-copy.jpg",
      "/assets/wedding/Wedding%202/1ssp-(547)-copy.jpg",
      "/assets/wedding/Wedding%202/1ssp-(676)-copy.jpg",
      "/assets/wedding/Wedding%202/1ssp-(708)-copy.jpg"
    ]
  },
  {
    id: "w3",
    slug: "wedding-session-3",
    title: "ETERNAL LOVE CEREMONY",
    category: "WEDDINGS",
    date: "FEBRUARY 05, 2026",
    names: "Amit & Priya (Session 3)",
    mainImage: "/assets/wedding/Wedding%203/1ssp08616-copy.jpg",
    images: [
      "/assets/wedding/Wedding%203/1ssp08616-copy.jpg",
      "/assets/wedding/Wedding%203/1DSC04230%20copy.jpg",
      "/assets/wedding/Wedding%203/1SSP08969%20copy.jpg",
      "/assets/wedding/Wedding%203/1ssp08969-copy.jpg",
      "/assets/wedding/Wedding%203/occasion-wedding.jpg"
    ]
  },
  {
    id: "w4",
    slug: "wedding-session-4",
    title: "SACRED BONDS",
    category: "WEDDINGS",
    date: "FEBRUARY 18, 2026",
    names: "Sanjay & Meera (Session 4)",
    mainImage: "/assets/wedding/Wedding%204/1ssp01096-copy.jpg",
    images: [
      "/assets/wedding/Wedding%204/1ssp01096-copy.jpg",
      "/assets/wedding/Wedding%204/1SSP07967%20copy.jpg",
      "/assets/wedding/Wedding%204/1SSP07978%20copy.jpg",
      "/assets/wedding/Wedding%204/1ssp07967-copy.jpg"
    ]
  },
  {
    id: "w5",
    slug: "wedding-session-5",
    title: "A ROYAL AFFAIR",
    category: "WEDDINGS",
    date: "MARCH 02, 2026",
    names: "Kunal & Riya (Session 5)",
    mainImage: "/assets/wedding/Wedding%205/1SSP09220%20copy.jpg",
    images: [
      "/assets/wedding/Wedding%205/1SSP09220%20copy.jpg", 
      "/assets/wedding/Wedding%205/1SSP09253%20copy.jpg", 
      "/assets/wedding/Wedding%205/1SSP09080%20copy.jpg",
      "/assets/wedding/Wedding%205/1ssp09220-copy.jpg",
      "/assets/wedding/Wedding%205/1ssp09253-copy.jpg"
    ]
  },
  {
    id: "w6",
    slug: "wedding-session-6",
    title: "DREAMY WEDDING DAY",
    category: "WEDDINGS",
    date: "MARCH 15, 2026",
    names: "Deepak & Tanvi (Session 6)",
    mainImage: "/assets/wedding/Wedding%206/1SSP01206%20copy.jpg",
    images: [
      "/assets/wedding/Wedding%206/1SSP01206%20copy.jpg", 
      "/assets/wedding/Wedding%206/1SSP01215%20copy.jpg",
      "/assets/wedding/Wedding%206/1SSP01217%20copy.jpg",
      "/assets/wedding/Wedding%206/1SSP01219%20copy.jpg",
      "/assets/wedding/Wedding%206/1SSP01225%20copy.jpg",
      "/assets/wedding/Wedding%206/1SSP01486%20copy.jpg",
      "/assets/wedding/Wedding%206/1SSP01616%20copy.jpg",
      "/assets/wedding/Wedding%206/1SSP01775%20copy.jpg",
      "/assets/wedding/Wedding%206/1SSP01803%20copy.jpg"
    ]
  },
  {
    id: "w7",
    slug: "wedding-session-7",
    title: "THE PERFECT MATCH",
    category: "WEDDINGS",
    date: "APRIL 01, 2026",
    names: "Sameer & Ananya (Session 7)",
    mainImage: "/assets/wedding/Wedding%207/1SSP01747%20copy.jpg",
    images: [
      "/assets/wedding/Wedding%207/1SSP01747%20copy.jpg", 
      "/assets/wedding/Wedding%207/1SSP01701%20copy.jpg", 
      "/assets/wedding/Wedding%207/1SSP01640%20copy.jpg",
      "/assets/wedding/Wedding%207/1SSP01126%20copy.jpg",
      "/assets/wedding/Wedding%207/1SSP01462%20copy.jpg",
      "/assets/wedding/Wedding%207/1SSP01548%20copy.jpg",
      "/assets/wedding/Wedding%207/1SSP01574%20copy.jpg",
      "/assets/wedding/Wedding%207/1SSP01603%20copy.jpg",
      "/assets/wedding/Wedding%207/1SSP01691%20copy.jpg",
      "/assets/wedding/Wedding%207/1SSP01692%20copy.jpg",
      "/assets/wedding/Wedding%207/1SSP01807%20copy.jpg",
      "/assets/wedding/Wedding%207/1SSP01811%20copy.jpg",
      "/assets/wedding/Wedding%207/1SSP01820%20copy.jpg"
    ]
  },
  {
    id: "w8",
    slug: "wedding-session-8",
    title: "LOVE IN BLOOM",
    category: "WEDDINGS",
    date: "APRIL 20, 2026",
    names: "Arjun & Sneha (Session 8)",
    mainImage: "/assets/wedding/Wedding%208/1dsc00787-copy.jpg",
    images: [
      "/assets/wedding/Wedding%208/1dsc00787-copy.jpg", 
      "/assets/wedding/Wedding%208/1SSP08277%20copy.jpg",
      "/assets/wedding/Wedding%208/1DSC00787%20copy.jpg",
      "/assets/wedding/Wedding%208/1DSC00808%20copy.jpg"
    ]
  },
  {
    id: "w10",
    slug: "wedding-session-10",
    title: "MODERN LOVE STORY",
    category: "WEDDINGS",
    date: "MAY 25, 2026",
    names: "Rohan & Mehak (Session 10)",
    mainImage: "/assets/wedding/Wedding%2010/1SSP06294%20copy.jpg",
    images: [
      "/assets/wedding/Wedding%2010/1SSP06294%20copy.jpg", 
      "/assets/wedding/Wedding%2010/1SSP05827%20copy.jpg",
      "/assets/wedding/Wedding%2010/1SSP05830%20copy.jpg",
      "/assets/wedding/Wedding%2010/1SSP06137%20copy.jpg",
      "/assets/wedding/Wedding%2010/1SSP06298%20copy.jpg",
      "/assets/wedding/Wedding%2010/1SSP06309%20copy.jpg",
      "/assets/wedding/Wedding%2010/1SSP06310%20copy.jpg",
      "/assets/wedding/Wedding%2010/1SSP06311%20copy.jpg",
      "/assets/wedding/Wedding%2010/1SSP06319%20copy.jpg"
    ]
  },

  // PRE-WEDDING
  {
    id: "pw1",
    slug: "prewedding-session-1",
    title: "LOVE IN THE CITY",
    category: "PRE-WEDDING",
    date: "JUNE 10, 2026",
    names: "Siddharth & Ananya (Session 1)",
    mainImage: "/assets/prewedding/Pre%20wedding%201/ssp02832.jpg",
    images: [
      "/assets/prewedding/Pre%20wedding%201/ssp02832.jpg",
      "/assets/prewedding/Pre%20wedding%201/ssp02927.jpg",
      "/assets/prewedding/Pre%20wedding%201/dsc03154.jpg",
      "/assets/prewedding/Pre%20wedding%201/dsc03159.jpg",
      "/assets/prewedding/Pre%20wedding%201/ssp02930.jpg",
      "/assets/prewedding/Pre%20wedding%201/ssp02932.jpg"
    ]
  },
  {
    id: "pw2",
    slug: "prewedding-session-2",
    title: "FIELDS OF GOLD",
    category: "PRE-WEDDING",
    date: "JUNE 25, 2026",
    names: "Kunal & Riya (Session 2)",
    mainImage: "/assets/prewedding/Prewedding%202/dsc00896.jpg",
    images: [
      "/assets/prewedding/Prewedding%202/dsc00896.jpg",
      "/assets/prewedding/Prewedding%202/dsc00909.jpg",
      "/assets/prewedding/Prewedding%202/dsc01036.jpg",
      "/assets/prewedding/Prewedding%202/dsc01079.jpg",
      "/assets/prewedding/Prewedding%202/dsc00928.jpg"
    ]
  },
  {
    id: "pw3",
    slug: "prewedding-session-3",
    title: "RIVERSIDE ROMANCE",
    category: "PRE-WEDDING",
    date: "JULY 12, 2026",
    names: "Amit & Priya (Session 3)",
    mainImage: "/assets/prewedding/Pre%20wedding%203/1ssp01083-copy.jpg",
    images: [
      "/assets/prewedding/Pre%20wedding%203/1ssp01083-copy.jpg", 
      "/assets/prewedding/Pre%20wedding%203/1ssp01143-copy.jpg"
    ]
  },
  {
    id: "pw4",
    slug: "prewedding-session-4",
    title: "URBAN ESCAPE",
    category: "PRE-WEDDING",
    date: "JULY 30, 2026",
    names: "Rahul & Sneha (Session 4)",
    mainImage: "/assets/prewedding/Pre%20wedding%204/1ssp08804-copy.jpg",
    images: [
      "/assets/prewedding/Pre%20wedding%204/1ssp08804-copy.jpg", 
      "/assets/prewedding/Pre%20wedding%204/1dsc01960-copy.jpg",
      "/assets/prewedding/Pre%20wedding%204/11ssp08875-copy.jpg",
      "/assets/prewedding/Pre%20wedding%204/1dsc02006-copy.jpg"
    ]
  },

  // ENGAGEMENT
  {
    id: "e1",
    slug: "engagement-session-1",
    title: "THE PROMISE",
    category: "ENGAGEMENT",
    date: "AUGUST 05, 2026",
    names: "Vikram & Shweta",
    mainImage: "/assets/Engagement/1SSP04096%20copy.jpg",
    images: [
      "/assets/Engagement/1SSP04096%20copy.jpg",
      "/assets/Engagement/1SSP04205%20copy.jpg",
      "/assets/Engagement/1SSP04709%20copy.jpg",
      "/assets/Engagement/1SSP04721%20copy.jpg",
      "/assets/Engagement/1SSP04730%20copy.jpg",
      "/assets/Engagement/1SSP04747%20copy.jpg",
      "/assets/Engagement/1SSP04752%20copy.jpg"
    ]
  },
  {
    id: "e2",
    slug: "engagement-session-2",
    title: "A NEW CHAPTER",
    category: "ENGAGEMENT",
    date: "AUGUST 20, 2026",
    names: "Rahul & Sneha",
    mainImage: "/assets/Engagement/1SSP01019%20copy.jpg",
    images: [
      "/assets/Engagement/1SSP01019%20copy.jpg",
      "/assets/Engagement/1SSP01096%20copy.jpg",
      "/assets/Engagement/1SSP01943%20copy.jpg",
      "/assets/Engagement/1SSP01969%20copy.jpg",
      "/assets/Engagement/1SSP01998%20copy.jpg"
    ]
  },
  {
    id: "e3",
    slug: "engagement-session-3",
    title: "LOVE IN FOCUS",
    category: "ENGAGEMENT",
    date: "SEPTEMBER 05, 2026",
    names: "Amit & Priya",
    mainImage: "/assets/Engagement/1SSP03215%20copy.jpg",
    images: [
      "/assets/Engagement/1SSP03215%20copy.jpg",
      "/assets/Engagement/1SSP03334%20copy.jpg",
      "/assets/Engagement/1SSP03356%20copy.jpg",
      "/assets/Engagement/1SSP03932%20copy.jpg",
      "/assets/Engagement/1SSP03398%20copy.jpg",
      "/assets/Engagement/1SSP03933%20copy.jpg"
    ]
  },
  {
    id: "e4",
    slug: "engagement-session-4",
    title: "HAND IN HAND",
    category: "ENGAGEMENT",
    date: "SEPTEMBER 22, 2026",
    names: "Sameer & Tanvi",
    mainImage: "/assets/Engagement/1SSP09251%20copy.jpg",
    images: [
      "/assets/Engagement/1SSP09251%20copy.jpg",
      "/assets/Engagement/1SSP09257%20copy.jpg",
      "/assets/Engagement/1SSP09266%20copy.jpg",
      "/assets/Engagement/1SSP09269%20copy.jpg",
      "/assets/Engagement/1SSP09299%20copy.jpg",
      "/assets/Engagement/1SSP09276%20copy.jpg"
    ]
  },
  {
    id: "e5",
    slug: "engagement-session-5",
    title: "THE RING CEREMONY",
    category: "ENGAGEMENT",
    date: "OCTOBER 10, 2026",
    names: "Kunal & Riya",
    mainImage: "/assets/Engagement/1SSP09703%20copy.jpg",
    images: [
      "/assets/Engagement/1SSP09703%20copy.jpg",
      "/assets/Engagement/1SSP09719%20copy.jpg",
      "/assets/Engagement/1SSP09726%20copy.jpg",
      "/assets/Engagement/1SSP09751%20copy.jpg",
      "/assets/Engagement/1SSP09778%20copy.jpg",
      "/assets/Engagement/1SSP09733%20copy.jpg",
      "/assets/Engagement/1SSP09737%20copy.jpg",
      "/assets/Engagement/1SSP09748%20copy.jpg",
      "/assets/Engagement/1SSP09767%20copy.jpg",
      "/assets/Engagement/1SSP09791%20copy.jpg"
    ]
  },

  // MATERNITY
  {
    id: "m1",
    slug: "maternity-session-1",
    title: "THE BLOSSOM OF LIFE",
    category: "MATERNITY",
    date: "OCTOBER 25, 2026",
    names: "Anjali & Vikram (S1)",
    mainImage: "/assets/Maternity/Maternity%201/1SSP06919%20copy.jpg",
    images: [
      "/assets/Maternity/Maternity%201/1SSP06919%20copy.jpg",
      "/assets/Maternity/Maternity%201/1SSP06947%20copy.jpg",
      "/assets/Maternity/Maternity%201/1SSP06964%20copy.jpg",
      "/assets/Maternity/Maternity%201/1SSP07015%20copy.jpg",
      "/assets/Maternity/Maternity%201/1SSP06897%20copy.jpg",
      "/assets/Maternity/Maternity%201/1SSP06952%20copy.jpg",
      "/assets/Maternity/Maternity%201/1SSP06969%20copy.jpg",
      "/assets/Maternity/Maternity%201/1SSP06988%20copy.jpg",
      "/assets/Maternity/Maternity%201/1SSP07027%20copy.jpg",
      "/assets/Maternity/Maternity%201/1SSP07033%20copy.jpg"
    ]
  },
  {
    id: "m2",
    slug: "maternity-session-2",
    title: "WAITING FOR MIRACLE",
    category: "MATERNITY",
    date: "NOVEMBER 10, 2026",
    names: "Sneha & Rahul (S2)",
    mainImage: "/assets/Maternity/Maternity%202/1SSP01383%20copy.jpg",
    images: [
      "/assets/Maternity/Maternity%202/1SSP01383%20copy.jpg",
      "/assets/Maternity/Maternity%202/1SSP01374%20copy.jpg",
      "/assets/Maternity/Maternity%202/1SSP01497%20copy.jpg",
      "/assets/Maternity/Maternity%202/1SSP01262%20copy.jpg",
      "/assets/Maternity/Maternity%202/1SSP01284%20copy.jpg",
      "/assets/Maternity/Maternity%202/1SSP01327%20copy.jpg"
    ]
  },
  {
    id: "m3",
    slug: "maternity-session-3",
    title: "MOTHERHOOD ESSENCE",
    category: "MATERNITY",
    date: "NOVEMBER 25, 2026",
    names: "Priya & Amit (S3)",
    mainImage: "/assets/Maternity/Maternity%203/01.jpg",
    images: [
      "/assets/Maternity/Maternity%203/01.jpg",
      "/assets/Maternity/Maternity%203/02.jpg",
      "/assets/Maternity/Maternity%203/1SSP05627%20copy.jpg",
      "/assets/Maternity/Maternity%203/1SSP05635%20copy.jpg"
    ]
  },
  {
    id: "m4",
    slug: "maternity-session-4",
    title: "PURE JOY",
    category: "MATERNITY",
    date: "DECEMBER 05, 2026",
    names: "Tanvi & Sameer (S4)",
    mainImage: "/assets/Maternity/Maternity%204/1SSP03843%20copy.jpg",
    images: [
      "/assets/Maternity/Maternity%204/1SSP03843%20copy.jpg",
      "/assets/Maternity/Maternity%204/1SSP03851%20copy.jpg",
      "/assets/Maternity/Maternity%204/1SSP04040%20copy.jpg"
    ]
  },
  {
    id: "m5",
    slug: "maternity-session-5",
    title: "RADIANT MOTHER",
    category: "MATERNITY",
    date: "DECEMBER 20, 2026",
    names: "Meera & Sanjay (S5)",
    mainImage: "/assets/Maternity/Maternity%205/1SSP06663%20copy.jpg",
    images: [
      "/assets/Maternity/Maternity%205/1SSP06663%20copy.jpg",
      "/assets/Maternity/Maternity%205/1SSP06693%20copy.jpg",
      "/assets/Maternity/Maternity%205/Post.jpg"
    ]
  },
  {
    id: "m6",
    slug: "maternity-session-6",
    title: "NEW BEGINNINGS",
    category: "MATERNITY",
    date: "JANUARY 05, 2027",
    names: "Riya & Kunal (S6)",
    mainImage: "/assets/Maternity/Maternity%206/1SSP00983%20copy.jpg",
    images: [
      "/assets/Maternity/Maternity%206/1SSP00983%20copy.jpg", 
      "/assets/Maternity/Maternity%206/1SSP04842%20copy.jpg",
      "/assets/Maternity/Maternity%206/post%20(1).jpg"
    ]
  },
  {
    id: "m7",
    slug: "maternity-session-7",
    title: "BLESSED JOURNEY",
    category: "MATERNITY",
    date: "JANUARY 15, 2027",
    names: "Swati & Manoj (S7)",
    mainImage: "/assets/Maternity/Maternity%207/1SSP00915%20copy.jpg",
    images: [
      "/assets/Maternity/Maternity%207/1SSP00915%20copy.jpg",
      "/assets/Maternity/Maternity%207/1SSP00890%20copy.jpg"
    ]
  },

  // BABY & KIDS
  {
    id: "bk1",
    slug: "baby-session-1",
    title: "FIRST SMILES",
    category: "BABY & KIDS",
    date: "FEBRUARY 01, 2027",
    names: "Arav (S1)",
    mainImage: "/assets/Babyshoot/occasion-baby.jpg",
    images: [
      "/assets/Babyshoot/occasion-baby.jpg",
      "/assets/Babyshoot/gallery-8.jpg"
    ]
  },
  {
    id: "bk2",
    slug: "baby-session-2",
    title: "LITTLE WONDERS",
    category: "BABY & KIDS",
    date: "FEBRUARY 15, 2027",
    names: "Kiara (S2)",
    mainImage: "/assets/Babyshoot/occasion-birthday.jpg",
    images: [
      "/assets/Babyshoot/occasion-birthday.jpg",
      "/assets/Babyshoot/gallery-5.jpeg"
    ]
  },

  // PORTRAIT
  {
    id: "p1",
    slug: "portrait-session-1",
    title: "SOULFUL EYES",
    category: "PORTRAIT",
    date: "MARCH 10, 2027",
    names: "Elegant Portraits (S1)",
    mainImage: "/assets/Portrait/1dsc00518-copy.jpg",
    images: [
      "/assets/Portrait/1dsc00518-copy.jpg",
      "/assets/Portrait/1dsc03312-copy.jpg",
      "/assets/Portrait/dsc03530.jpg"
    ]
  },
  {
    id: "p2",
    slug: "portrait-session-2",
    title: "ESSENCE OF SELF",
    category: "PORTRAIT",
    date: "MARCH 25, 2027",
    names: "Studio Portraits (S2)",
    mainImage: "/assets/Portrait/gallery-2.jpg",
    images: [
      "/assets/Portrait/gallery-2.jpg",
      "/assets/Portrait/gallery-6.jpg",
      "/assets/Portrait/gallery-1.jpg"
    ]
  },

  // HALDI
  {
    id: "h1",
    slug: "haldi-session-1",
    title: "VIBRANT TRADITIONS",
    category: "HALDI",
    date: "JULY 10, 2025",
    names: "Rahul & Sneha (Session 1)",
    mainImage: "/assets/haldi/1SSP00923%20copy.jpg",
    images: [
      "/assets/haldi/1SSP00923%20copy.jpg",
      "/assets/haldi/1SSP00943%20copy.jpg",
      "/assets/haldi/1SSP01032%20copy.jpg",
      "/assets/haldi/1SSP01066%20copy.jpg"
    ]
  },
  {
    id: "h2",
    slug: "haldi-session-2",
    title: "GOLDEN HUES",
    category: "HALDI",
    date: "JULY 22, 2025",
    names: "Vikram & Shweta (Session 2)",
    mainImage: "/assets/haldi/1SSP02809%20copy.jpg",
    images: [
      "/assets/haldi/1SSP02809%20copy.jpg",
      "/assets/haldi/1SSP02861%20copy.jpg",
      "/assets/haldi/1SSP02924%20copy.jpg",
      "/assets/haldi/1SSP03080%20copy.jpg",
      "/assets/haldi/1SSP03190%20copy.jpg"
    ]
  },
  {
    id: "h3",
    slug: "haldi-session-3",
    title: "YELLOW CELEBRATIONS",
    category: "HALDI",
    date: "AUGUST 05, 2025",
    names: "Amit & Priya (Session 3)",
    mainImage: "/assets/haldi/1SSP08319%20copy.jpg",
    images: [
      "/assets/haldi/1SSP08319%20copy.jpg",
      "/assets/haldi/1SSP08510%20copy.jpg",
      "/assets/haldi/1SSP08545%20copy.jpg",
      "/assets/haldi/Post%201.jpg"
    ]
  },
  {
    id: "h4",
    slug: "haldi-session-4",
    title: "TRUE COLORS",
    category: "HALDI",
    date: "AUGUST 15, 2025",
    names: "Sanjay & Meera (Session 4)",
    mainImage: "/assets/haldi/1SSP02634%20copy.jpg",
    images: [
      "/assets/haldi/1SSP02634%20copy.jpg",
      "/assets/haldi/1SSP02656%20copy.jpg",
      "/assets/haldi/Post%202.jpg",
      "/assets/haldi/Post%203.jpg"
    ]
  },
  // NEW WEBSITE PICTURES ALBUMS
  {
    id: "eng-akanksha-mahesh",
    slug: "akanksha-mahesh-engagement",
    title: "PROMISE OF FOREVER",
    category: "ENGAGEMENT",
    date: "DECEMBER 2026",
    names: "Akanksha & Mahesh",
    mainImage: "/assets/Engagement/akanksha-mahesh/01.jpg",
    images: [
      "/assets/Engagement/akanksha-mahesh/01.jpg",
      "/assets/Engagement/akanksha-mahesh/02.jpg",
      "/assets/Engagement/akanksha-mahesh/03.jpg",
      "/assets/Engagement/akanksha-mahesh/04.jpg",
      "/assets/Engagement/akanksha-mahesh/05.jpg",
      "/assets/Engagement/akanksha-mahesh/06.jpg",
      "/assets/Engagement/akanksha-mahesh/07.jpg",
      "/assets/Engagement/akanksha-mahesh/08.jpg",
      "/assets/Engagement/akanksha-mahesh/09.jpg",
      "/assets/Engagement/akanksha-mahesh/10.jpg",
      "/assets/Engagement/akanksha-mahesh/11.jpg",
      "/assets/Engagement/akanksha-mahesh/12.jpg",
      "/assets/Engagement/akanksha-mahesh/13.jpg",
      "/assets/Engagement/akanksha-mahesh/14.jpg",
      "/assets/Engagement/akanksha-mahesh/15.jpg"
    ]
  },
  {
    id: "eng-rahul-shital",
    slug: "rahul-shital-engagement",
    title: "BEGINNING OF US",
    category: "ENGAGEMENT",
    date: "DECEMBER 2026",
    names: "Rahul & Shital",
    mainImage: "/assets/Engagement/rahul-shital/01.jpg",
    images: [
      "/assets/Engagement/rahul-shital/01.jpg",
      "/assets/Engagement/rahul-shital/02.jpg",
      "/assets/Engagement/rahul-shital/03.jpg",
      "/assets/Engagement/rahul-shital/04.jpg",
      "/assets/Engagement/rahul-shital/05.jpg",
      "/assets/Engagement/rahul-shital/06.jpg",
      "/assets/Engagement/rahul-shital/07.jpg",
      "/assets/Engagement/rahul-shital/08.jpg",
      "/assets/Engagement/rahul-shital/09.jpg",
      "/assets/Engagement/rahul-shital/10.jpg"
    ]
  },
  {
    id: "eng-suyog-neha",
    slug: "suyog-neha-engagement",
    title: "SEALED WITH A RING",
    category: "ENGAGEMENT",
    date: "DECEMBER 2026",
    names: "Suyog & Neha",
    mainImage: "/assets/Engagement/suyog-neha/01.jpg",
    images: [
      "/assets/Engagement/suyog-neha/01.jpg",
      "/assets/Engagement/suyog-neha/02.jpg",
      "/assets/Engagement/suyog-neha/03.jpg",
      "/assets/Engagement/suyog-neha/04.jpg",
      "/assets/Engagement/suyog-neha/05.jpg",
      "/assets/Engagement/suyog-neha/06.jpg",
      "/assets/Engagement/suyog-neha/07.jpg",
      "/assets/Engagement/suyog-neha/08.jpg",
      "/assets/Engagement/suyog-neha/09.jpg",
      "/assets/Engagement/suyog-neha/10.jpg",
      "/assets/Engagement/suyog-neha/11.jpg",
      "/assets/Engagement/suyog-neha/12.jpg",
      "/assets/Engagement/suyog-neha/13.jpg",
      "/assets/Engagement/suyog-neha/14.jpg",
      "/assets/Engagement/suyog-neha/15.jpg",
      "/assets/Engagement/suyog-neha/16.jpg",
      "/assets/Engagement/suyog-neha/17.jpg",
      "/assets/Engagement/suyog-neha/18.jpg",
      "/assets/Engagement/suyog-neha/19.jpg",
      "/assets/Engagement/suyog-neha/20.jpg"
    ]
  },
  {
    id: "haldi-suyog-neha",
    slug: "suyog-neha-haldi",
    title: "GOLDEN CELEBRATION",
    category: "HALDI",
    date: "DECEMBER 2026",
    names: "Suyog & Neha",
    mainImage: "/assets/haldi/suyog-neha/01.jpg",
    images: [
      "/assets/haldi/suyog-neha/01.jpg",
      "/assets/haldi/suyog-neha/02.jpg",
      "/assets/haldi/suyog-neha/03.jpg",
      "/assets/haldi/suyog-neha/04.jpg",
      "/assets/haldi/suyog-neha/05.jpg",
      "/assets/haldi/suyog-neha/06.jpg",
      "/assets/haldi/suyog-neha/07.jpg",
      "/assets/haldi/suyog-neha/08.jpg",
      "/assets/haldi/suyog-neha/09.jpg",
      "/assets/haldi/suyog-neha/10.jpg",
      "/assets/haldi/suyog-neha/11.jpg"
    ]
  },
  {
    id: "pw-kate",
    slug: "kate-prewedding",
    title: "TIMELESS ROMANCE",
    category: "PRE-WEDDING",
    date: "DECEMBER 2026",
    names: "Kate",
    mainImage: "/assets/prewedding/kate-prewedding/01.jpg",
    images: [
      "/assets/prewedding/kate-prewedding/01.jpg",
      "/assets/prewedding/kate-prewedding/02.jpg",
      "/assets/prewedding/kate-prewedding/03.jpg",
      "/assets/prewedding/kate-prewedding/04.jpg",
      "/assets/prewedding/kate-prewedding/05.jpg",
      "/assets/prewedding/kate-prewedding/06.jpg",
      "/assets/prewedding/kate-prewedding/07.jpg",
      "/assets/prewedding/kate-prewedding/08.jpg",
      "/assets/prewedding/kate-prewedding/09.jpg",
      "/assets/prewedding/kate-prewedding/10.jpg",
      "/assets/prewedding/kate-prewedding/11.jpg",
      "/assets/prewedding/kate-prewedding/12.jpg"
    ]
  },
  {
    id: "pw-akshay-pari",
    slug: "akshay-pari-prewedding",
    title: "CHASING SUNSETS",
    category: "PRE-WEDDING",
    date: "DECEMBER 2026",
    names: "Akshay & Pari",
    mainImage: "/assets/prewedding/akshay-pari/01.jpg",
    images: [
      "/assets/prewedding/akshay-pari/01.jpg",
      "/assets/prewedding/akshay-pari/02.jpg",
      "/assets/prewedding/akshay-pari/03.jpg",
      "/assets/prewedding/akshay-pari/04.jpg",
      "/assets/prewedding/akshay-pari/05.jpg",
      "/assets/prewedding/akshay-pari/06.jpg",
      "/assets/prewedding/akshay-pari/07.jpg",
      "/assets/prewedding/akshay-pari/08.jpg",
      "/assets/prewedding/akshay-pari/09.jpg",
      "/assets/prewedding/akshay-pari/10.jpg",
      "/assets/prewedding/akshay-pari/11.jpg",
      "/assets/prewedding/akshay-pari/12.jpg",
      "/assets/prewedding/akshay-pari/13.jpg",
      "/assets/prewedding/akshay-pari/14.jpg",
      "/assets/prewedding/akshay-pari/15.jpg",
      "/assets/prewedding/akshay-pari/16.jpg",
      "/assets/prewedding/akshay-pari/17.jpg",
      "/assets/prewedding/akshay-pari/18.jpg",
      "/assets/prewedding/akshay-pari/19.jpg",
      "/assets/prewedding/akshay-pari/20.jpg",
      "/assets/prewedding/akshay-pari/21.jpg",
      "/assets/prewedding/akshay-pari/22.jpg",
      "/assets/prewedding/akshay-pari/23.jpg",
      "/assets/prewedding/akshay-pari/24.jpg",
      "/assets/prewedding/akshay-pari/25.jpg",
      "/assets/prewedding/akshay-pari/26.jpg",
      "/assets/prewedding/akshay-pari/27.jpg",
      "/assets/prewedding/akshay-pari/28.jpg",
      "/assets/prewedding/akshay-pari/29.jpg",
      "/assets/prewedding/akshay-pari/30.jpg",
      "/assets/prewedding/akshay-pari/31.jpg",
      "/assets/prewedding/akshay-pari/32.jpg",
      "/assets/prewedding/akshay-pari/33.jpg",
      "/assets/prewedding/akshay-pari/34.jpg",
      "/assets/prewedding/akshay-pari/35.jpg",
      "/assets/prewedding/akshay-pari/36.jpg",
      "/assets/prewedding/akshay-pari/37.jpg",
      "/assets/prewedding/akshay-pari/38.jpg",
      "/assets/prewedding/akshay-pari/39.jpg",
      "/assets/prewedding/akshay-pari/40.jpg",
      "/assets/prewedding/akshay-pari/41.jpg"
    ]
  },
  {
    id: "pw-amisha-ridam",
    slug: "amisha-ridam-prewedding",
    title: "WRITTEN IN THE STARS",
    category: "PRE-WEDDING",
    date: "DECEMBER 2026",
    names: "Amisha & Ridam",
    mainImage: "/assets/prewedding/amisha-ridam/01.jpg",
    images: [
      "/assets/prewedding/amisha-ridam/01.jpg",
      "/assets/prewedding/amisha-ridam/02.jpg",
      "/assets/prewedding/amisha-ridam/03.jpg",
      "/assets/prewedding/amisha-ridam/04.jpg",
      "/assets/prewedding/amisha-ridam/05.jpg",
      "/assets/prewedding/amisha-ridam/06.jpg",
      "/assets/prewedding/amisha-ridam/07.jpg",
      "/assets/prewedding/amisha-ridam/08.jpg",
      "/assets/prewedding/amisha-ridam/09.jpg",
      "/assets/prewedding/amisha-ridam/10.jpg",
      "/assets/prewedding/amisha-ridam/11.jpg",
      "/assets/prewedding/amisha-ridam/12.jpg",
      "/assets/prewedding/amisha-ridam/13.jpg",
      "/assets/prewedding/amisha-ridam/14.jpg",
      "/assets/prewedding/amisha-ridam/15.jpg",
      "/assets/prewedding/amisha-ridam/16.jpg",
      "/assets/prewedding/amisha-ridam/17.jpg",
      "/assets/prewedding/amisha-ridam/18.jpg",
      "/assets/prewedding/amisha-ridam/19.jpg",
      "/assets/prewedding/amisha-ridam/20.jpg",
      "/assets/prewedding/amisha-ridam/21.jpg",
      "/assets/prewedding/amisha-ridam/22.jpg",
      "/assets/prewedding/amisha-ridam/23.jpg",
      "/assets/prewedding/amisha-ridam/24.jpg",
      "/assets/prewedding/amisha-ridam/25.jpg",
      "/assets/prewedding/amisha-ridam/26.jpg",
      "/assets/prewedding/amisha-ridam/27.jpg",
      "/assets/prewedding/amisha-ridam/28.jpg",
      "/assets/prewedding/amisha-ridam/29.jpg",
      "/assets/prewedding/amisha-ridam/30.jpg",
      "/assets/prewedding/amisha-ridam/31.jpg",
      "/assets/prewedding/amisha-ridam/32.jpg",
      "/assets/prewedding/amisha-ridam/33.jpg",
      "/assets/prewedding/amisha-ridam/34.jpg",
      "/assets/prewedding/amisha-ridam/35.jpg",
      "/assets/prewedding/amisha-ridam/36.jpg",
      "/assets/prewedding/amisha-ridam/37.jpg",
      "/assets/prewedding/amisha-ridam/38.jpg",
      "/assets/prewedding/amisha-ridam/39.jpg"
    ]
  },
  {
    id: "pw-sahil-snehal",
    slug: "sahil-snehal-prewedding",
    title: "LOVE UNFILTERED",
    category: "PRE-WEDDING",
    date: "DECEMBER 2026",
    names: "Sahil & Snehal",
    mainImage: "/assets/prewedding/sahil-snehal/01.jpg",
    images: [
      "/assets/prewedding/sahil-snehal/01.jpg",
      "/assets/prewedding/sahil-snehal/02.jpg",
      "/assets/prewedding/sahil-snehal/03.jpg",
      "/assets/prewedding/sahil-snehal/04.jpg",
      "/assets/prewedding/sahil-snehal/05.jpg",
      "/assets/prewedding/sahil-snehal/06.jpg",
      "/assets/prewedding/sahil-snehal/07.jpg",
      "/assets/prewedding/sahil-snehal/08.jpg",
      "/assets/prewedding/sahil-snehal/09.jpg",
      "/assets/prewedding/sahil-snehal/10.jpg",
      "/assets/prewedding/sahil-snehal/11.jpg",
      "/assets/prewedding/sahil-snehal/12.jpg",
      "/assets/prewedding/sahil-snehal/13.jpg",
      "/assets/prewedding/sahil-snehal/14.jpg",
      "/assets/prewedding/sahil-snehal/15.jpg",
      "/assets/prewedding/sahil-snehal/16.jpg",
      "/assets/prewedding/sahil-snehal/17.jpg",
      "/assets/prewedding/sahil-snehal/18.jpg",
      "/assets/prewedding/sahil-snehal/19.jpg",
      "/assets/prewedding/sahil-snehal/20.jpg",
      "/assets/prewedding/sahil-snehal/21.jpg",
      "/assets/prewedding/sahil-snehal/22.jpg",
      "/assets/prewedding/sahil-snehal/23.jpg",
      "/assets/prewedding/sahil-snehal/24.jpg"
    ]
  },
  {
    id: "pw-shruti-nikhil",
    slug: "shruti-nikhil-prewedding",
    title: "CHAPTER ONE",
    category: "PRE-WEDDING",
    date: "DECEMBER 2026",
    names: "Shruti & Nikhil",
    mainImage: "/assets/prewedding/shruti-nikhil/01.jpg",
    images: [
      "/assets/prewedding/shruti-nikhil/01.jpg",
      "/assets/prewedding/shruti-nikhil/02.jpg",
      "/assets/prewedding/shruti-nikhil/03.jpg",
      "/assets/prewedding/shruti-nikhil/04.jpg",
      "/assets/prewedding/shruti-nikhil/05.jpg",
      "/assets/prewedding/shruti-nikhil/06.jpg",
      "/assets/prewedding/shruti-nikhil/07.jpg",
      "/assets/prewedding/shruti-nikhil/08.jpg",
      "/assets/prewedding/shruti-nikhil/09.jpg",
      "/assets/prewedding/shruti-nikhil/10.jpg",
      "/assets/prewedding/shruti-nikhil/11.jpg",
      "/assets/prewedding/shruti-nikhil/12.jpg",
      "/assets/prewedding/shruti-nikhil/13.jpg",
      "/assets/prewedding/shruti-nikhil/14.jpg",
      "/assets/prewedding/shruti-nikhil/15.jpg",
      "/assets/prewedding/shruti-nikhil/16.jpg",
      "/assets/prewedding/shruti-nikhil/17.jpg",
      "/assets/prewedding/shruti-nikhil/18.jpg",
      "/assets/prewedding/shruti-nikhil/19.jpg",
      "/assets/prewedding/shruti-nikhil/20.jpg",
      "/assets/prewedding/shruti-nikhil/21.jpg",
      "/assets/prewedding/shruti-nikhil/22.jpg",
      "/assets/prewedding/shruti-nikhil/23.jpg",
      "/assets/prewedding/shruti-nikhil/24.jpg"
    ]
  },
  {
    id: "pw-viraj-rina",
    slug: "viraj-rina-prewedding",
    title: "FOREVER BEGINS",
    category: "PRE-WEDDING",
    date: "DECEMBER 2026",
    names: "Viraj & Rina",
    mainImage: "/assets/prewedding/viraj-rina/01.jpg",
    images: [
      "/assets/prewedding/viraj-rina/01.jpg",
      "/assets/prewedding/viraj-rina/02.jpg",
      "/assets/prewedding/viraj-rina/03.jpg",
      "/assets/prewedding/viraj-rina/04.jpg",
      "/assets/prewedding/viraj-rina/05.jpg",
      "/assets/prewedding/viraj-rina/06.jpg",
      "/assets/prewedding/viraj-rina/07.jpg",
      "/assets/prewedding/viraj-rina/08.jpg",
      "/assets/prewedding/viraj-rina/09.jpg",
      "/assets/prewedding/viraj-rina/10.jpg",
      "/assets/prewedding/viraj-rina/11.jpg",
      "/assets/prewedding/viraj-rina/12.jpg",
      "/assets/prewedding/viraj-rina/13.jpg",
      "/assets/prewedding/viraj-rina/14.jpg",
      "/assets/prewedding/viraj-rina/15.jpg",
      "/assets/prewedding/viraj-rina/16.jpg",
      "/assets/prewedding/viraj-rina/17.jpg",
      "/assets/prewedding/viraj-rina/18.jpg",
      "/assets/prewedding/viraj-rina/19.jpg",
      "/assets/prewedding/viraj-rina/20.jpg",
      "/assets/prewedding/viraj-rina/21.jpg",
      "/assets/prewedding/viraj-rina/22.jpg",
      "/assets/prewedding/viraj-rina/23.jpg",
      "/assets/prewedding/viraj-rina/24.jpg",
      "/assets/prewedding/viraj-rina/25.jpg",
      "/assets/prewedding/viraj-rina/26.jpg",
      "/assets/prewedding/viraj-rina/27.jpg",
      "/assets/prewedding/viraj-rina/28.jpg",
      "/assets/prewedding/viraj-rina/29.jpg",
      "/assets/prewedding/viraj-rina/30.jpg",
      "/assets/prewedding/viraj-rina/31.jpg",
      "/assets/prewedding/viraj-rina/32.jpg",
      "/assets/prewedding/viraj-rina/33.jpg",
      "/assets/prewedding/viraj-rina/34.jpg",
      "/assets/prewedding/viraj-rina/35.jpg",
      "/assets/prewedding/viraj-rina/36.jpg",
      "/assets/prewedding/viraj-rina/37.jpg"
    ]
  },
  {
    id: "w-suyog-neha",
    slug: "suyog-neha-wedding",
    title: "SACRED VOWS",
    category: "WEDDINGS",
    date: "DECEMBER 2026",
    names: "Suyog & Neha",
    mainImage: "/assets/wedding/suyog-neha/01.jpg",
    images: [
      "/assets/wedding/suyog-neha/01.jpg",
      "/assets/wedding/suyog-neha/02.jpg",
      "/assets/wedding/suyog-neha/03.jpg",
      "/assets/wedding/suyog-neha/04.jpg",
      "/assets/wedding/suyog-neha/05.jpg",
      "/assets/wedding/suyog-neha/06.jpg",
      "/assets/wedding/suyog-neha/07.jpg",
      "/assets/wedding/suyog-neha/08.jpg",
      "/assets/wedding/suyog-neha/09.jpg",
      "/assets/wedding/suyog-neha/10.jpg",
      "/assets/wedding/suyog-neha/11.jpg",
      "/assets/wedding/suyog-neha/12.jpg",
      "/assets/wedding/suyog-neha/13.jpg",
      "/assets/wedding/suyog-neha/14.jpg",
      "/assets/wedding/suyog-neha/15.jpg",
      "/assets/wedding/suyog-neha/16.jpg",
      "/assets/wedding/suyog-neha/17.jpg",
      "/assets/wedding/suyog-neha/18.jpg"
    ]
  },
  {
    id: "w-rahul-shital",
    slug: "rahul-shital-wedding",
    title: "ROYAL UNION",
    category: "WEDDINGS",
    date: "DECEMBER 2026",
    names: "Rahul & Shital",
    mainImage: "/assets/wedding/rahul-shital/01.jpg",
    images: [
      "/assets/wedding/rahul-shital/01.jpg",
      "/assets/wedding/rahul-shital/02.jpg",
      "/assets/wedding/rahul-shital/03.jpg",
      "/assets/wedding/rahul-shital/04.jpg",
      "/assets/wedding/rahul-shital/05.jpg",
      "/assets/wedding/rahul-shital/06.jpg",
      "/assets/wedding/rahul-shital/07.jpg",
      "/assets/wedding/rahul-shital/08.jpg",
      "/assets/wedding/rahul-shital/09.jpg",
      "/assets/wedding/rahul-shital/10.jpg",
      "/assets/wedding/rahul-shital/11.jpg",
      "/assets/wedding/rahul-shital/12.jpg",
      "/assets/wedding/rahul-shital/13.jpg",
      "/assets/wedding/rahul-shital/14.jpg",
      "/assets/wedding/rahul-shital/15.jpg",
      "/assets/wedding/rahul-shital/16.jpg"
    ]
  },
  {
    id: "w-rahul-sonali",
    slug: "rahul-sonali-wedding",
    title: "ETERNAL GRACE",
    category: "WEDDINGS",
    date: "DECEMBER 2026",
    names: "Rahul & Sonali",
    mainImage: "/assets/wedding/rahul-sonali/01.jpg",
    images: [
      "/assets/wedding/rahul-sonali/01.jpg",
      "/assets/wedding/rahul-sonali/02.jpg",
      "/assets/wedding/rahul-sonali/03.jpg",
      "/assets/wedding/rahul-sonali/04.jpg",
      "/assets/wedding/rahul-sonali/05.jpg",
      "/assets/wedding/rahul-sonali/06.jpg",
      "/assets/wedding/rahul-sonali/07.jpg",
      "/assets/wedding/rahul-sonali/08.jpg",
      "/assets/wedding/rahul-sonali/09.jpg",
      "/assets/wedding/rahul-sonali/10.jpg",
      "/assets/wedding/rahul-sonali/11.jpg"
    ]
  },
  {
    id: "w-santosh-radhika",
    slug: "santosh-radhika-wedding",
    title: "TOGETHER ALWAYS",
    category: "WEDDINGS",
    date: "DECEMBER 2026",
    names: "Santosh & Radhika",
    mainImage: "/assets/wedding/santosh-radhika/01.jpg",
    images: [
      "/assets/wedding/santosh-radhika/01.jpg",
      "/assets/wedding/santosh-radhika/02.jpg",
      "/assets/wedding/santosh-radhika/03.jpg",
      "/assets/wedding/santosh-radhika/04.jpg",
      "/assets/wedding/santosh-radhika/05.jpg",
      "/assets/wedding/santosh-radhika/06.jpg",
      "/assets/wedding/santosh-radhika/07.jpg",
      "/assets/wedding/santosh-radhika/08.jpg",
      "/assets/wedding/santosh-radhika/09.jpg",
      "/assets/wedding/santosh-radhika/10.jpg",
      "/assets/wedding/santosh-radhika/11.jpg",
      "/assets/wedding/santosh-radhika/12.jpg",
      "/assets/wedding/santosh-radhika/13.jpg",
      "/assets/wedding/santosh-radhika/14.jpg",
      "/assets/wedding/santosh-radhika/15.jpg",
      "/assets/wedding/santosh-radhika/16.jpg",
      "/assets/wedding/santosh-radhika/17.jpg",
      "/assets/wedding/santosh-radhika/18.jpg",
      "/assets/wedding/santosh-radhika/19.jpg",
      "/assets/wedding/santosh-radhika/20.jpg",
      "/assets/wedding/santosh-radhika/21.jpg",
      "/assets/wedding/santosh-radhika/22.jpg"
    ]
  }
];

/*
  ============================================================
  YOUR CONTENT — edit this file to update the site.
  ============================================================
  For each image:
    src     the image file inside the images/ folder
    width   the image's real width in pixels   } only the ratio matters,
    height  the image's real height in pixels  } but it must be right
    title   bold line under the image
    meta    grey line under the title (client, type, year)
    alt     short description for screen readers (optional)

  To swap a placeholder: put your photo in the right images/ folder
  (e.g. images/triton/website.jpg), change src to that name,
  and update width and height.
  The first 3 images of each section also appear on the home page.
  A company with "page" and "sections" gets its own page (see TF Cornerstone).

  About page: edit the "about" block below. Each line in "bio" is one
  paragraph.

  Site structure: main category (Design, Photography, Video, Writing) > subcategory > project.
  Design subcategories are set in designGroups; Home shows Triton, then "featured".
  Labels above project titles show the path, e.g. 'Design / Web'.
*/
window.SITE = {
  name: 'Toby Kessler',
  intro: 'Creative strategist in New York.',
  introPlace: 'New York',   // on the home page it spins as a blur, then lands here
  email: 'tobykessler.work@gmail.com',
  resumeRequest: {   // Contact page button: opens a pre-filled email
    subject: 'Resume Request',
    body: 'Hi Toby,\n\nI came across your portfolio and would like to request a copy of your resume.\n\nName:\nCompany:\n\nThank you,\n'
  },
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tobykessler/' }
  ],

  about: {
    bio: [   // z's wording, 2026-12-16
      'Toby Kessler is a marketing and proposal strategist specializing in construction and real estate. He is experienced in content development and optimization and formally trained in photography and design. Toby brings a creative, solution-driven approach that consistently helps win clients and deliver results.',
      'He is currently the marketing coordinator at Triton Construction, a full-service construction management and consulting firm working on projects throughout New York City, the Hudson Valley, Long Island, and Florida.',
      'At Triton, Toby develops proposals for private, public, and institutional clients and leads the company’s graphic design and web development efforts. He also plans external marketing initiatives, including advertising and events.'
    ]
  },

  // Design page: subcategories in order, each listing its projects by id (z 2026-12-16). Triton is not on the Design page.
  designGroups: [
    { title: 'Web', ids: ['tf-cornerstone'] },
    { title: 'Print', ids: ['artillery'] },
    { title: 'Posters', ids: ['car-community'] },
    { title: 'Logos', ids: ['logos'] }
  ],
  // Video page (video.html): projects pulled from a client's sections, so they also stay on that client's page
  video: {
    summary: 'Short documentaries and video tours.',
    projects: [
      { section: 'artists-in-focus', summary: 'Featuring local artists whose work is showcased in TF Cornerstone buildings.' },
      { section: 'home-tours' }
    ]
  },
  // Writing page (writing.html): blog posts from a client
  writing: {
    summary: 'Copywriting and blog posts.',
    projects: [
      { blog: 'tf-cornerstone', title: 'TF Cornerstone Blog Posts' }
    ]
  },
  homeOrder: [],   // Home: Triton removed (z 2026-12-16); Featured Projects follow the intro
  // Home: Featured Projects, top to bottom. Each row links to its section or page.
  //   videos: a section id whose video posters make the row; photos: picked images; blog: n first blog post covers
  featured: [
    { label: 'Video', title: 'Artists In Focus', summary: 'Featuring local artists whose work is showcased in TF Cornerstone buildings.', href: 'video.html#artists-in-focus', videos: 'artists-in-focus', anchor: '50% 15%' },   // uses each video's preview (poster cut above the subtitles); anchor keeps faces in frame
    { label: 'Photography', title: 'Personal Work', href: 'photography-personal-work.html', photos: ['images/photography/birds-in-sky.jpg', 'images/photography/hand-with-coin.jpg', 'images/photography/fallen-tree.jpg'] },
    { label: 'Writing', title: 'Blog Posts', summary: 'Copywriting for the TF Cornerstone blog using HTML and WordPress, while incorporating SEO best practices.', href: 'writing.html', blog: 3 }
  ],
  design: [
    {
      id: 'tf-cornerstone',
      company: 'TF Cornerstone',
      summary: 'At TF Cornerstone, I helped shape the marketing strategy for one of New York City’s largest real estate developers, with over 10,000 units across the city. I produced short-form social videos, wrote blog posts to engage current and prospective tenants, and led production of the Artists in Focus program, featuring local artists whose work is showcased in TF Cornerstone buildings. I was also involved in the launch and lease-up efforts for 595 Dean Street, as well as 2-20 and 2-21 Malt Drive, two significant residential developments in Brooklyn and Long Island City.',
      page: 'projects-tf-cornerstone.html',   // has its own page, set up below
      summaryOnPageOnly: true,
      tags: 'Copywriting, Social Media, Video, Design, Web Design, Photography',
      designScale: 0.5,   // Design page row at half height, filling the width; emails trimmed from the top down
      designPreview: [   // Design page row: the three emails
        'images/tf-cornerstone/email%20templates/2023-10-13_OLR_595-Dean-St-Final-(1)-1.jpg',
        'images/tf-cornerstone/email%20templates/Malt_Dr_2024-9-06-2024-OLR-1.jpg',
        'images/tf-cornerstone/email%20templates/Weekly-Listings-Midtown-4-Template_2024-10-24-1.jpg'
      ],
      homeRatio: 0.75,   // home row: equal 3:4 boxes, so the email and blog photo are cropped to fit
      homePreview: [   // home page row, left to right; blog: n adds the first n blog post photos last
        { video: 'Christine Galvez', title: 'Christine Galvez - Artists in Focus', image: 'images/tf-cornerstone/artists%20in%20focus/christine-home-preview.jpg?v=3', width: 900, height: 1200, anchor: '50% 75%' },   // keeps the gloved hand in view
        { src: 'images/tf-cornerstone/email%20templates/Malt_Dr_2024-9-06-2024-OLR-1.jpg', anchor: 'top' },   // zoomed in from the top
        { blog: 1 }
      ],   // the description shows only on its own page
      sections: [
        {
          id: 'artists-in-focus',
          label: 'Video',
          title: 'Artists In Focus',
          credits: 'Production Team: Toby Kessler, Robbie Noble',   // shown under the videos
          // Videos with captions (caption text from images/text/Artists in Focus Captions.rtf).
          // An @handle in a caption becomes an Instagram link.
          videos: [
            { title: 'Judith Weller', src: 'images/tf-cornerstone/artists%20in%20focus/judith-artists%20in%20focus.mp4', poster: 'images/tf-cornerstone/artists%20in%20focus/judith-artists%20in%20focus.jpg?v=3', preview: 'images/tf-cornerstone/artists%20in%20focus/judith-preview.jpg', fill: true, width: 720, height: 900, caption: 'For over 30 years, Judith Weller has pushed the limits of metal, shaping steel into raw human expression. Steel Ants Tango, her piece at 2-21 Malt Drive, is a reflection on movement, both in dance and in life. Inspired by the resilience of ants, the rhythm of tango, and her own journey as an artist, it’s a testament to transformation, perseverance, and play.' },
            { title: 'Christine Galvez', src: 'images/tf-cornerstone/artists%20in%20focus/christine-artists-in-focus.mp4', poster: 'images/tf-cornerstone/artists%20in%20focus/christine-artists-in-focus.jpg', preview: 'images/tf-cornerstone/artists%20in%20focus/christine-preview.jpg', width: 720, height: 1280, caption: 'Christine’s work gives metal a second life, shaped by fire, patience, and a sharp eye for transformation. She shares how each piece takes form.' },
            { title: 'Caroline McKeough', src: 'images/tf-cornerstone/artists%20in%20focus/caroline-artists-in-focus.mp4', poster: 'images/tf-cornerstone/artists%20in%20focus/caroline-artists-in-focus.jpg?v=4', preview: 'images/tf-cornerstone/artists%20in%20focus/caroline-preview.jpg', width: 720, height: 1280, caption: 'Creating a sense of home starts the moment you step inside. Caroline McKeough shares how the lobby was designed to feel like a moment of calm at the end of the day.' },
            { title: 'Corey and Keren Springer of Wüd Furniture', src: 'images/tf-cornerstone/artists%20in%20focus/karen-corey-artists-in-focus.mp4', poster: 'images/tf-cornerstone/artists%20in%20focus/karen-corey-artists-in-focus.jpg?v=2', preview: 'images/tf-cornerstone/artists%20in%20focus/karen-corey-preview.jpg', width: 720, height: 1280, caption: 'Meet Keren and Corey, the visionary minds behind Wüd Furniture. With a passion for craftsmanship and a dedication to timeless design, they’ve built their Brooklyn-based studio into a haven for handcrafted furniture, surfaces, lighting, and objects meant to be cherished for generations.\n\nImmersing ourselves in their world, we uncovered the essence and narrative that fuels their brand. From the intricate artistry to the vibrant voices within their team, they reveal the heartbeat of their craft. Exploring the boundless creativity of Brooklyn, their studio’s energy is truly unparalleled.\n\nPlus, we’re proud to have collaborated with them on numerous projects, with their furnishings adorning properties like Chelsea Centro, 33 Bond St, and most recently 595 Dean St.' },
            { title: 'Chen Chen and Kai Williams', src: 'images/tf-cornerstone/artists%20in%20focus/chen-and-kai-artists-in-focus.mp4', poster: 'images/tf-cornerstone/artists%20in%20focus/chen-and-kai-artists-in-focus.jpg?v=2', preview: 'images/tf-cornerstone/artists%20in%20focus/chen-and-kai-preview.jpg', width: 720, height: 1280, caption: 'From Pratt to South Slope, Chen Chen and Kai Williams have built a practice around material, memory, and the unexpected. Now at 2-21 Malt Drive, their latest work plays with light, texture, and a bit of mystery.' }
          ]
        },
        {
          id: 'home-tours',
          label: 'Video',
          title: 'Home Tours',
          summary: 'The Home Tour series reimagined the traditional real estate video tour, turning property walkthroughs into engaging YouTube content. Rather than simply showcasing rooms and amenities, the videos gave audiences a more personal look at TF Cornerstone’s spaces and what it would be like to live there. The concept offered a fresh approach to real estate advertising, helping TF Cornerstone stand out in a crowded market and generating millions of views for the company on an otherwise underutilized channel for real estate developers.',
          youtube: [   // id = the part after watch?v= in the YouTube link
            { id: '7lBpadzaimM', title: 'LIC Studio With Unobstructed River Views', meta: 'Over 1 Million Views' },
            { id: 'P1OaFlCKLDc', title: 'LIC 2-Bed With Park + Water Views', meta: 'Over 680,000 Views' }
          ]
        },
        {
          id: 'email-templates',
          summary: 'At TF Cornerstone, each property has its own designated branding which I helped develop, each email template follows this specific branding and highlights the property’s unique features and characteristics as part of the broader project branding.',
          full: true,   // show whole emails, no cropping
          zoom: true,   // click in the lightbox to zoom in and scroll
          title: 'Email Templates',
          items: [
            { src: 'images/tf-cornerstone/email%20templates/2023-10-13_OLR_595-Dean-St-Final-(1)-1.jpg', width: 1200, height: 4200, title: '595 Dean St', meta: 'Email' },
            { src: 'images/tf-cornerstone/email%20templates/Malt_Dr_2024-9-06-2024-OLR-1.jpg', width: 1200, height: 4725, title: 'Malt Drive', meta: 'Email' },
            { src: 'images/tf-cornerstone/email%20templates/Weekly-Listings-Midtown-4-Template_2024-10-24-1.jpg', width: 1200, height: 4761, title: 'The MAX at 606 W 57th St', meta: 'Email' }
          ]
        },
        {
          id: 'print-advertising',
          title: 'Print Advertising And Assets',
          items: [
            { src: 'images/tf-cornerstone/print%20advertising/2024_myTFC_ReferAFriend-1.jpg', width: 1934, height: 2400, title: 'TFC Refer a Friend Flyer', meta: 'Print' },
            { src: 'images/tf-cornerstone/print%20advertising/CP-Refer-A-Friend-Card-Revised-08-28-23-1.jpg', width: 988, height: 2400, title: 'TFC Refer a Friend Brochure', meta: 'Print' },
            { src: 'images/tf-cornerstone/print%20advertising/CP-Refer-A-Friend-Card-Revised-08-28-23-2.jpg', width: 988, height: 2400, title: 'TFC Refer a Friend Brochure', meta: 'Print' },
            { src: 'images/tf-cornerstone/print%20advertising/Malt-Drive-Welcome-Card.jpg', width: 1500, height: 2100, title: 'Malt Drive Welcome Card', meta: 'Print' }
          ]
        },
        {
          id: 'floor-plans',
          title: 'Floor Plans',
          items: [
            { src: 'images/tf-cornerstone/floorplans/220MALT_803-TK_GR-Notes_125%25-200%25.jpg', width: 1855, height: 2400, title: '220 Malt Drive', meta: 'Floor Plan' }
          ]
        }
      ],
      // Blog posts: add one line per post, e.g.
      //   { title: 'Post Title', meta: 'Category', url: 'https://...', image: 'images/tf-cornerstone/blog/post.jpg' },
      // image is optional; without it the card shows a plain panel.
      blogLabel: 'Copywriting, Web Design',
      blogSummary: 'Copywriting for the TF Cornerstone blog using HTML and WordPress, while incorporating SEO best practices.',
      blog: [
        { title: 'How To Take The NYC Ferry From Long Island City And Hunter’s Point South', meta: 'Living In NYC', url: 'https://tfc.com/blog/living-in-nyc/how-to-take-the-nyc-ferry-long-island-city-queens', image: 'images/tf-cornerstone/blog%20previews/How%20to%20Take%20the%20NYC%20Ferry%20from%20Long%20Island%20City%20and%20Hunter%27s%20Point%20South.jpeg' },
        { title: 'Explore The Amenities At Malt Drive', meta: 'Apartment Hunt Guide', url: 'https://tfc.com/blog/nyc-apartment-hunt-guide/explore-the-amenities-at-malt-drive', image: 'images/tf-cornerstone/blog%20previews/malt-drive-ammenity-blog-cover.jpeg' },
        { title: 'Weekend Getaway Ideas From TFC Buildings', meta: 'Community', url: 'https://tfc.com/blog/tfc-nyc-community/weekend-getaway-ideas-from-tfc-buildings', image: 'images/tf-cornerstone/blog%20previews/Weekend%20Getaway%20Ideas%20from%20TFC%20Buildings.jpeg' },
        { title: 'Introducing 2-20 And 2-21 Malt Drive: TFC’s Newest Buildings', meta: 'News & Events', url: 'https://tfc.com/blog/news-events/introducing-220-221-malt-drive-hunters-point-south-queens', image: 'images/tf-cornerstone/blog%20previews/Introducing%202-20%20and%202-21%20Malt%20Drive%20-%20TFC%27s%20Newest%20Buildings.jpeg' },
        { title: 'Malt Drive Artists In Focus: Matthew Shlian', meta: 'News & Events', url: 'https://tfc.com/blog/news-events/matt-shlian-220-malt-drive', image: 'images/tf-cornerstone/blog%20previews/Malt%20Drive-%20Artists%20in%20Focus%20Matthew%20Shlian.jpeg' },
        { title: 'How To Furnish A Small Apartment', meta: 'Living In NYC', url: 'https://tfc.com/blog/living-in-nyc/decorating-with-limited-space-establishing-a-functional-living-room', image: 'images/tf-cornerstone/blog%20previews/How%20To%20Furnish%20a%20Small%20Apartment.jpeg' },
        { title: 'Explore The Amenities At 595 Dean St', meta: 'Apartment Hunt Guide', url: 'https://tfc.com/blog/nyc-apartment-hunt-guide/595-dean-st-amenities-luxury-apartments-brooklyn', image: 'images/tf-cornerstone/blog%20previews/Explore%20The%20Amenities%20at%20595%20Dean%20St.jpeg' },
        { title: 'Chelsea Piers Fitness Prospect Heights Welcomes 595 Dean St', meta: 'News & Events', url: 'https://tfc.com/blog/news-events/special-offer-50-off-chelsea-piers-fitness-prospect-heights', image: 'images/tf-cornerstone/blog%20previews/Chelsea%20Piers%20Fitness%20Prospect%20Heights%20Welcomes%20595%20Dean%20St.jpeg' },
        { title: 'Sculpture Garden At Hunter’s Point South', meta: 'News & Events', url: 'https://tfc.com/blog/news-events/sculpture-garden-at-hunters-point-south', image: 'images/tf-cornerstone/blog%20previews/culpture%20Garden%20at%20Hunter%27s%20Point%20South.jpeg' }
      ]
    },
    {
      id: 'car-community',
      company: 'Car Community',
      summary: 'Event posters, illustration and photography from the car scene.',
      page: 'projects-car-community.html',
      designLink: false,   // no View Project button on the Design page (the heading and photos still link)
      homeLabel: 'Design And Photography',
      homePreview: [   // home page row, left to right
        { src: 'images/car%20community/design/PTS-LAUGINGMAN-4.jpg', whole: true },   // poster is never trimmed; the photos give way
        { src: 'images/car%20community/photography/_MG_8849-Edit-Edit%20copy.jpg', title: 'Porsche 996 GT3 in Motion', meta: 'Photography' },   // captions show on Home only
        { src: 'images/car%20community/photography/_K8A1249.jpg', title: 'BMW M2 in Red Hook', meta: 'Photography' }
      ],
      sections: [
        {
          id: 'car-design',
          label: null,
          title: 'Design',
          items: [
            { src: 'images/car%20community/design/PTS-LAUGINGMAN-4.jpg', width: 1920, height: 2400, title: 'Cars & Coffee Poster', meta: 'Print' },
            { src: 'images/car%20community/design/e30m3vector.jpg', width: 2400, height: 1600, title: 'E30 M3 Illustration', meta: 'Illustration' }
          ]
        },
        {
          id: 'car-photography',
          label: null,   // no label: it would repeat the heading
          title: 'Photography',
          preview: false,  // Design page and home show the design work instead
          teaser: { text: 'View Automotive Photography', href: 'photography-car-community.html' },   // one preview row under the design work, linking to the photography page
          items: [
            { src: 'images/car%20community/photography/lightingfinalmiata2KESSLER.jpg', width: 2400, height: 1714, alt: 'Red Miata at night under lit fencing' },
            { src: 'images/car%20community/photography/_K8A1249.jpg', width: 2400, height: 1600, alt: 'Blue BMW M2 parked by a green fence' },
            { src: 'images/car%20community/photography/_MG_0695-Edit2.jpg', width: 2400, height: 1600, alt: 'Orange supercar with doors open in a showroom' },
            { src: 'images/car%20community/photography/new-canaan-collage.jpg', width: 1500, height: 1500, alt: 'Black and white collage of a car meet' },
            { src: 'images/car%20community/photography/_MG_8849-Edit-Edit%20copy.jpg', width: 2400, height: 1530, alt: 'Black Porsche 996 GT3 in motion on a track' },
            { src: 'images/car%20community/photography/16152583722_afbd046ca7_o.jpg', width: 2172, height: 1448, alt: 'Silver sports car rear detail' },
            { src: 'images/car%20community/photography/_C0A0282-Edit1.jpg', width: 2400, height: 1350, alt: 'Close-up of a silver car body' }
          ]
        }
      ]
    },
    {
      id: 'logos',
      company: 'Logos',
      page: 'projects-logos.html',
      collection: true,   // a set of work, not a client
      designLink: false,   // no View Project button on the Design page
      homeContain: true,  // on Home, logos shrink to fit their boxes instead of being trimmed
      summary: 'Logo and identity work.',
      items: [
        { src: 'images/logos/Rebel_Talent_Cirlce_Final_SMALL_WARP.png', width: 1440, height: 1440, title: 'Rebel Talent Circle', meta: 'Logo' },
        { src: 'images/logos/elaphant-db-2-elmer_text.png', width: 1440, height: 1440, title: 'Rebel Talent Wordmark', meta: 'Logo' },
        { src: 'images/logos/type-logo.png', width: 1600, height: 1527, title: 'Type!', meta: 'Logo' }
      ]
    },
    {
      id: 'triton',
      company: 'Triton Construction',
      homeTitle: 'What I Am Up To',   // heading on Home (z 2026-12-16)
      summary: 'I am currently the marketing coordinator at Triton Construction, a full-service construction manager and consulting firm working on projects across New York City, the Hudson Valley, Long Island, and Florida.',
      tags: 'Design, Proposals, Photography, Events, Web Design',
      links: [                // shown instead of images
        { text: 'Triton Construction On LinkedIn', href: 'https://www.linkedin.com/company/2493096/' }
      ],
      items: []
    },
    {
      id: 'artillery',
      company: 'Artillery Magazine',
      page: 'projects-artillery.html',
      summary: 'Media kit for Artillery, a contemporary art magazine based in Los Angeles.',
      // Pages are read as a booklet on its project page: cover alone, then two-page spreads.
      booklet: { title: 'Media Kit', width: 1254, height: 1500, pages: ['images/artiller%20magazine/media%20kit/ARTILLERY_MEDIA_KIT_FINAL_JPEG_Page_01.jpg?v=2', 'images/artiller%20magazine/media%20kit/ARTILLERY_MEDIA_KIT_FINAL_JPEG_Page_02.jpg?v=2', 'images/artiller%20magazine/media%20kit/ARTILLERY_MEDIA_KIT_FINAL_JPEG_Page_03.jpg?v=2', 'images/artiller%20magazine/media%20kit/ARTILLERY_MEDIA_KIT_FINAL_JPEG_Page_04.jpg?v=2', 'images/artiller%20magazine/media%20kit/ARTILLERY_MEDIA_KIT_FINAL_JPEG_Page_05.jpg?v=2', 'images/artiller%20magazine/media%20kit/ARTILLERY_MEDIA_KIT_FINAL_JPEG_Page_06.jpg?v=2', 'images/artiller%20magazine/media%20kit/ARTILLERY_MEDIA_KIT_FINAL_JPEG_Page_07.jpg?v=2', 'images/artiller%20magazine/media%20kit/ARTILLERY_MEDIA_KIT_FINAL_JPEG_Page_08.jpg?v=2', 'images/artiller%20magazine/media%20kit/ARTILLERY_MEDIA_KIT_FINAL_JPEG_Page_09.jpg?v=2', 'images/artiller%20magazine/media%20kit/ARTILLERY_MEDIA_KIT_FINAL_JPEG_Page_10.jpg?v=2', 'images/artiller%20magazine/media%20kit/ARTILLERY_MEDIA_KIT_FINAL_JPEG_Page_11.jpg?v=2', 'images/artiller%20magazine/media%20kit/ARTILLERY_MEDIA_KIT_FINAL_JPEG_Page_12.jpg?v=2', 'images/artiller%20magazine/media%20kit/ARTILLERY_MEDIA_KIT_FINAL_JPEG_Page_13.jpg?v=2', 'images/artiller%20magazine/media%20kit/ARTILLERY_MEDIA_KIT_FINAL_JPEG_Page_14.jpg?v=2', 'images/artiller%20magazine/media%20kit/ARTILLERY_MEDIA_KIT_FINAL_JPEG_Page_15.jpg?v=2'] },
      items: []
    }
  ],

  // A published article with Toby's photos, shown on the Automotive photography page.
  carArticle: {
    publication: 'The Drive',
    title: 'I Bought a Cheap R53 Mini Cooper S to Fulfill My Supercharged Hot Hatch Dreams',
    dek: '“Sometimes you find the car, sometimes the car finds you.”',
    credit: 'Words By Maddox Kay, Photos By Toby Kessler, August 25, 2023',
    url: 'https://www.thedrive.com/guides-and-gear/i-bought-a-cheap-r53-mini-cooper-s-to-fulfill-my-supercharged-hot-hatch-dreams',
    images: [
      { src: 'images/car%20community/photography/Maddox%20Mini%20Red%20Hook%20The%20Drive/MK-08-17-13.jpg', width: 2400, height: 1600, alt: 'R53 Mini Cooper S, side detail' },
      { src: 'images/car%20community/photography/Maddox%20Mini%20Red%20Hook%20The%20Drive/MK-08-17-20.jpg', width: 2400, height: 1600, alt: 'Driving the R53 Mini Cooper S' }
    ]
  },

  photography: {
    summary: 'Art documentary and personal work.',
    homePhotos: [   // the Photography row on the home page
      'images/photography/birds-in-sky.jpg',
      'images/photography/hand-with-coin.jpg',
      'images/photography/fallen-tree.jpg'
    ],
    // Each section shows 6 photos on the Photography page and everything on its own page.
    sections: [
      {
        id: 'personal-work',
        title: 'Personal Work',
        page: 'photography-personal-work.html',
        items: [
          { src: 'images/photography/blue-and-red-wall.jpg', width: 2400, height: 1500, alt: 'Blue and red painted walls' },
          { src: 'images/photography/stop-signs.jpg', width: 1500, height: 1001, alt: 'Stop and do-not-enter signs at a street corner' },
          { src: 'images/photography/sunflower-mural.jpg', width: 1001, height: 1500, alt: 'Sunflower mural behind a chain-link fence' },
          { src: 'images/photography/red-trees.jpg', width: 1200, height: 1500, alt: 'Red trees in front of a house' },
          { src: 'images/photography/desert-yucca.jpg', width: 1000, height: 1500, alt: 'Yucca plants outside a desert building' },
          { src: 'images/photography/fallen-tree.jpg', width: 1000, height: 1500, alt: 'Fallen tree across a green bench', whole: true },
          { src: 'images/photography/birds-in-sky.jpg', width: 1500, height: 1000, alt: 'Flock of birds against a blue sky' },
          { src: 'images/photography/u-do-it-at-night.jpg', width: 1000, height: 1500, alt: 'U-Do-It sign at night behind a fence' },
          { src: 'images/photography/plastic-bag.jpg', width: 2400, height: 1600, alt: 'Person carrying a large plastic bag on a city sidewalk' },
          { src: 'images/photography/green-house-at-dusk.jpg', width: 1000, height: 1500, alt: 'Green house at dusk' },
          { src: 'images/photography/seagulls.jpg', width: 1200, height: 800, alt: 'Seagulls taking off in a parking lot' },
          { src: 'images/photography/dark-workshop.jpg', width: 1500, height: 1000, alt: 'Dim cluttered workshop' },
          { src: 'images/photography/smoky-park.jpg', width: 2400, height: 1600, alt: 'Tree in a park under smoky orange sky' },
          { src: 'images/photography/overgrown-garden.jpg', width: 2400, height: 1600, alt: 'Overgrown garden in the woods' },
          { src: 'images/photography/hand-with-coin.jpg', width: 1500, height: 1000, alt: 'Open hand holding a coin in window light' },
          { src: 'images/photography/dark-tiled-room.jpg', width: 2400, height: 1600, alt: 'Dark tiled room under construction with a hanging wire lit from above' }
        ]
      },
      {
        id: 'art-documentary',
        title: 'Art Documentary',
        page: 'photography-art-documentary.html',
        gallery: true,   // artists shown gallery style on the project page
        summary: 'Art documentary services for artists and gallery clients.',
        groups: [   // one section per artist, full views then details
          {
            id: 'logan-roach',
            show: 3, previewColumns: 3, wholeFirst: true,   // preview on Art Documentary: one row of three, whole artworks first
            page: 'photography-logan-roach.html',
            summary: 'Paintings by Logan Roach.',
            title: 'Logan Roach',
            items: [
              { src: 'images/art%20documentary/Logan%20Roach/LR_May-1.jpg', width: 2400, height: 1600, alt: 'Painting by Logan Roach, full view' },
              { src: 'images/art%20documentary/Logan%20Roach/LR_May-2.jpg', width: 2400, height: 1600, alt: 'Painting by Logan Roach, full view' },
              { src: 'images/art%20documentary/Logan%20Roach/LR-08-15-24-4.jpg', width: 2400, height: 1600, alt: 'Painting by Logan Roach, full view' },
              { src: 'images/art%20documentary/Logan%20Roach/LR-08-15-24-6.jpg', width: 2400, height: 1600, alt: 'Painting by Logan Roach, detail' },
              { src: 'images/art%20documentary/Logan%20Roach/LR_May-4.jpg', width: 2400, height: 1600, alt: 'Painting by Logan Roach, full view' },
              { src: 'images/art%20documentary/Logan%20Roach/LR-08-15-24-7.jpg', width: 2400, height: 1600, alt: 'Painting by Logan Roach, full view' },
              { src: 'images/art%20documentary/Logan%20Roach/LR-08-15-24-8.jpg', width: 2400, height: 1600, alt: 'Painting by Logan Roach, detail' },
              { src: 'images/art%20documentary/Logan%20Roach/LR_May-5.jpg', width: 2400, height: 1600, alt: 'Painting by Logan Roach, full view' },
              { src: 'images/art%20documentary/Logan%20Roach/LR-09-05-23-01.jpg', width: 2400, height: 1600, alt: 'Painting by Logan Roach, full view' },
              { src: 'images/art%20documentary/Logan%20Roach/LR-09-05-23-02.jpg', width: 2400, height: 1600, alt: 'Painting by Logan Roach, detail' },
              { src: 'images/art%20documentary/Logan%20Roach/LR-12-3-23-1.jpg', width: 2400, height: 1600, alt: 'Painting by Logan Roach, full view' },
              { src: 'images/art%20documentary/Logan%20Roach/LR-12-3-23-3.jpg', width: 2400, height: 1600, alt: 'Painting by Logan Roach, detail' }
            ]
          },
          {
            id: 'tiffany-alfonseca',
            show: 3, previewColumns: 3, wholeFirst: true,   // preview on Art Documentary: one row of three, whole artworks first
            page: 'photography-tiffany-alfonseca.html',
            summary: 'Paintings by Tiffany Alfonseca.',
            title: 'Tiffany Alfonseca',
            columns: 2,   // two by two
            items: [
              { src: 'images/art%20documentary/Tiffany%20Alfonseca/TK-TA-3.jpg', width: 2400, height: 1625, alt: 'Painting by Tiffany Alfonseca, full view' },
              { src: 'images/art%20documentary/Tiffany%20Alfonseca/TK-TA-4.jpg', width: 2400, height: 1600, alt: 'Painting by Tiffany Alfonseca, detail' },
              { src: 'images/art%20documentary/Tiffany%20Alfonseca/TK-TA-5.jpg', width: 2400, height: 1625, alt: 'Painting by Tiffany Alfonseca, full view' },
              { src: 'images/art%20documentary/Tiffany%20Alfonseca/TK-TA-6.jpg', width: 2400, height: 1600, alt: 'Painting by Tiffany Alfonseca, detail' }
            ]
          },
          {
            id: 'jonah-dillon',
            show: 3, previewColumns: 3, wholeFirst: true,   // preview on Art Documentary: one row of three, whole artworks first
            page: 'photography-jonah-dillon.html',
            summary: 'Sculpture by Jonah Dillon.',
            title: 'Jonah Dillon',
            items: [
              { src: 'images/art%20documentary/Jonah%20Dillon/moose/JD-04-20-24-1.jpg', width: 2400, height: 1600, alt: 'Antler sculpture by Jonah Dillon, full view' },
              { src: 'images/art%20documentary/Jonah%20Dillon/moose/JD-04-20-24-6.jpg', width: 2400, height: 1600, alt: 'Antler sculpture by Jonah Dillon, full view' },
              { src: 'images/art%20documentary/Jonah%20Dillon/moose/JD-04-20-24-7.jpg', width: 2400, height: 1600, alt: 'Antler sculpture by Jonah Dillon, detail' },
              { src: 'images/art%20documentary/Jonah%20Dillon/moose/JD-04-20-24-9.jpg', width: 2400, height: 1600, alt: 'Antler sculpture by Jonah Dillon, detail' },
              { src: 'images/art%20documentary/Jonah%20Dillon/moose/JD-04-20-24-10.jpg', width: 2400, height: 1600, alt: 'Antler sculpture by Jonah Dillon, detail' },
              { src: 'images/art%20documentary/Jonah%20Dillon/moose/JD-04-20-24-11.jpg', width: 2400, height: 1600, alt: 'Antler sculpture by Jonah Dillon, detail' },
              { src: 'images/art%20documentary/Jonah%20Dillon/moose/JD-04-20-24-12.jpg', width: 2400, height: 1600, alt: 'Antler sculpture by Jonah Dillon, detail' }
            ]
          },
          {
            id: 'hannah-lupton-reinhard',
            show: 3, previewColumns: 3, wholeFirst: true,   // preview on Art Documentary: one row of three, whole artworks first
            page: 'photography-hannah-lupton-reinhard.html',
            summary: 'A portrait painting by Hannah Lupton Reinhard.',
            title: 'Hannah Lupton Reinhard',
            items: [
              { src: 'images/art%20documentary/Library-Hannah-July-2023/TK-HLR-1.jpg', width: 1600, height: 2400, alt: 'Portrait painting by Hannah Lupton Reinhard, full view' }
            ]
          }
        ]
      }
    ]
  }
};

// The Photography page also features the car photos, with their own photography project page.
(function (S) {
  var car = S.design.filter(function (c) { return c.id === 'car-community'; })[0];
  var photos = car && car.sections.filter(function (s) { return s.id === 'car-photography'; })[0];
  if (photos) S.photography.sections.push({ id: 'car-community', title: 'Automotive', summary: 'Photography from the car scene.', page: 'photography-car-community.html', groups: [
    { id: 'car-scene', items: photos.items.filter(function (it) { return !/_K8A1249/.test(it.src); }) },   // the blue M2 has its own page
    { id: 'blue-m2', title: 'BMW M2 In Red Hook', page: 'photography-blue-m2.html', items: [
      { src: 'images/car%20community/photography/M2%20Red%20Hook/RL-07-23-24-1.jpg', width: 2400, height: 1600, alt: 'Blue BMW M2 from behind by a green fence' },
      { src: 'images/car%20community/photography/M2%20Red%20Hook/RL-07-23-24-2.jpg', width: 2400, height: 1600, alt: 'Blue BMW M2 side profile by a green fence' },
      { src: 'images/car%20community/photography/M2%20Red%20Hook/RL-07-23-24-3.jpg', width: 2400, height: 1600, alt: 'Blue BMW M2 front three-quarter view' },
      { src: 'images/car%20community/photography/M2%20Red%20Hook/RL-07-23-24-4.jpg', width: 2400, height: 1600, alt: 'Front wheel and fender of a blue BMW M2' },
      { src: 'images/car%20community/photography/M2%20Red%20Hook/RL-07-23-24-5.jpg', width: 2400, height: 1600, alt: 'Rear wheel and flank of a blue BMW M2' },
      { src: 'images/car%20community/photography/M2%20Red%20Hook/RL-07-23-24-6.jpg', width: 2400, height: 1600, alt: 'Blue BMW M2 in front of a brick warehouse' },
      { src: 'images/car%20community/photography/M2%20Red%20Hook/RL-07-23-24-7.jpg', width: 2400, height: 1600, alt: 'Blue BMW M2 side profile in front of a brick warehouse' }
    ] }
  ], article: S.carArticle });
})(window.SITE);

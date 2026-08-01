import { Book, BlogPost, PoetryPiece, UserProfile } from "../types";

export const FOUNDER_INFO = {
  name: "Chirag Jangid",
  brand: "Nazm By Chirag",
  title: "Poet, Nazm Writer & Software Architect",
  roles: [
    "Poet",
    "Nazm Writer",
    "Shayari Creator",
    "Storyteller",
    "Software Developer",
    "Full Stack Developer",
    "Fine Artist",
    "Freelancer"
  ],
  education: {
    bca: "Bachelor of Computer Applications (BCA)",
    mca: "Master of Computer Applications (MCA)"
  },
  location: "Jaipur, Rajasthan, India",
  hobbies: [
    "Writing",
    "Painting",
    "Sketching",
    "Reading",
    "Travelling",
    "Bike Riding",
    "Nature",
    "Exploring New Places",
    "Meeting Creative People",
    "Deep Conversations"
  ],
  mission: "Words have the power to heal hearts, inspire minds and connect souls.",
  bio: "Passionate storyteller and developer bridging the world of traditional Indian/Urdu literature and modern web architecture. Founder of NazmVerse, dedicated to giving writers and readers an elevated, digital library experience.",
  socials: {
    instagram: "@nazmbychirag",
    personalInstagram: "chiragjangid_2003",
    linkedin: "https://www.linkedin.com/in/chirag-jangid-b3308b24b/",
    github: "https://github.com/chirag283",
    whatsapp: "8829858166",
    email: "chirag2002jangid@gmail.com"
  },
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"
};

export const INITIAL_BOOKS: Book[] = [
  {
    id: "har-ehsaas-mein-khas-ho-tum",
    title: "हर एहसास में ख़ास हो तुम",
    subtitle: "शुरुआत ~ कुछ रिश्ते लफ़्ज़ों से नहीं, एहसासों से लिखे जाते हैं...",
    author: "चिराग (Chirag Arts)",
    authorId: "chirag-01",
    coverImage: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800",
    category: "Nazm",
    description: "An authentic handwritten poetry collection by Chirag Arts. Expressing deep affection, reverence, and unspoken feelings written on lined diary notes.",
    publishedDate: "2026-07-31",
    rating: 5.0,
    reviewsCount: 184,
    language: "Hindi",
    readingTimeMinutes: 10,
    tags: ["Hindi", "Nazm", "Chirag Arts", "Love", "Handwritten", "Notebook"],
    featured: true,
    pages: [
      {
        pageNumber: 1,
        chapterTitle: "शुरुआत (Introduction)",
        text: `~ शुरुआत ~

कुछ रिश्ते लफ़्ज़ों से नहीं,
एहसासों से लिखे जाते हैं...
❤️

हर एहसास में ख़ास हो तुम

हर एहसास में ख़ास हो तुम,
हर साँस मेरे पास हो तुम,
मेरे हर एहसास का लिबाज़ हो तुम,
देखने में सीधी सादी लेकिन
हमसे पूछो कितनी ख़ास हो तुम।`
      },
      {
        pageNumber: 2,
        chapterTitle: "भाग २ (Verse & Conclusion)",
        text: `तुमसे उजागर मेरा संसार है,
तुमसे ही मेरा हर एक साल हैं,
भले ही उम्मीद क्यों ना टूट जाए,
तुम्हारी बातें मेरा दिल फिरसे बहलाए।

हाये कितनी प्यारी हो तुम,
हर एहसास में ख़ास हो तुम। ❤️

— लिखित : चिराग (Chirag Arts)`
      }
    ]
  },
  {
    id: "guzarte-waqt-mein",
    title: "गुज़रते वक्त में...",
    subtitle: "कुछ सफ़र ऐसे होते हैं, जिन्हें मंज़िल नहीं, वक्त सिखाता है...",
    author: "Chirag Jangid",
    authorId: "chirag-01",
    coverImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800",
    category: "Kavita",
    description: "A deeply reflective Hindi poem on aging, life lessons, quiet strength, and learning to walk alone through life's changing tides.",
    publishedDate: "2026-07-31",
    rating: 5.0,
    reviewsCount: 230,
    language: "Hindi",
    readingTimeMinutes: 15,
    tags: ["Hindi", "Kavita", "Chirag Jangid", "Life", "Philosophy", "Handwritten"],
    featured: true,
    pages: [
      {
        pageNumber: 1,
        chapterTitle: "प्रस्तावना व अनुभव",
        text: `यह सिर्फ एक कविता नहीं, बल्कि उन एहसासों का आईना है जिन्हें हर कोई महसूस करता हैं, पर हर कोई कह नहीं पाता।

गुज़रते वक्त में...

गुज़रते वक्त में अकेले ढलना सीख लिया हैं मैंने,
कुछ अपनों से, कुछ बेगानों से,
कुछ दोस्तों से, कुछ दुश्मनों से
जिंदगी को पढ़ना सीख लिया हैं मैंने।

बातें अक्सर करता हूँ सबसे,
मगर अंदर की खामोशी को
मुस्कानों के पीछे छुपाना सीख लिया हैं मैंने।`
      },
      {
        pageNumber: 2,
        chapterTitle: "बचपन व दुनिया का रंग",
        text: `कहने को बहुत कुछ होता है,
मगर हर किसी से कहना ज़रूरी नहीं,
लोगों को चेहरे से नहीं,
वक्त से परखना सीख लिया हैं मैंने।

राह चलते ठोकरें भी मिलीं,
धोखे भी मिले, ताने भी मिले,
इस भीड़ में खुद को बचाकर चलना सीख लिया हैं मैंने।

वो बचपन कितना हसीन हुआ करता था,
जब हर कोई अपना सा लगता था।
न दुनिया की समझ, न मोह-माया का शोर,
सुबह पाठशाला, शाम गली की ओर।
न कल की फ़िक्र, न हार का डर,
बस छोटी-सी खुशी में पूरा था सफ़र।`
      },
      {
        pageNumber: 3,
        chapterTitle: "जिंदगी का इम्तिहान व संभलना",
        text: `फिर उम्र ने कुछ ऐसे रंग दिखाए,
अपने भी कभी अजनबी नज़र आए।
जिन्हें अपना समझा, वही इम्तिहान बन गए,
और कुछ अजनबी, सुकून की पहचान बन गए।

जिंदगी बड़ी लोकतांत्रिक है,
यह हर किसी को एक-सा वक्त देती हैं -
किसी को मुस्कुराने का,
तो किसी को टूटकर संभल जाने का।
यहाँ कोई हमेशा विजेता नहीं रहता,
और कोई हमेशा हारता भी नहीं।
वक्त सबका इम्तिहान लेता है,
बस हर किसी का सवाल अलग होता हैं।

आज भी मुस्कुरा देता हूँ लोगों के सामने,
क्योंकि हर दर्द बताना ज़रूरी नहीं होता।
कुछ जख्म किताबों की तरह होते हैं,
जिन्हें हर किसी के सामने खोला नहीं जाता।

और अगर कोई पूछे कि कैसे हो...
तो बस इतना ही कह देता हूँ -
"ठीक हूँ..."
क्योंकि इस गुज़रते वक्त में
अकेले ही संभलना सीख लिया हैं मैंने।

✍️ Written by Chirag Jangid`
      }
    ]
  },
  {
    id: "maa-ek-khwaab-adhura",
    title: "माँ, एक ख़्वाब अधूरा...",
    subtitle: "कुछ रातें सुलाती नही... कुछ यादें रुलाती नही...",
    author: "Chirag",
    authorId: "chirag-01",
    coverImage: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=800",
    category: "Nazm",
    description: "A moving Hindi poem addressed to a mother, capturing emotional fatigue in a busy superficial world and seeking peace in a mother's embrace.",
    publishedDate: "2026-07-31",
    rating: 5.0,
    reviewsCount: 195,
    language: "Hindi",
    readingTimeMinutes: 10,
    tags: ["Hindi", "Maa", "Nazm", "Chirag", "Emotional", "Notebook"],
    featured: true,
    pages: [
      {
        pageNumber: 1,
        chapterTitle: "माँ से एक संवाद",
        text: `माँ, एक ख़्वाब अधूरा...
•✦•

कुछ रातें सुलाती नही...
कुछ यादें रुलाती नही...
और कुछ लोग भूल कर भी भुलाए नहीं जाते...

एक रात जब सो रहा था मैं,
सपने में माँ आई, बोली -
"किधर हो बेटा, कैसे हो तुम?"

मैंने भी कह दिया कि,
अँधेरों से भरी लगने लगी है ज़िन्दगानी,
न कोई अपना, ना कोई सच्चा दिखता है यहाँ,
हर चेहरे पर स्वार्थ की परछाई है माँ,
हर रिश्ता जैसे एक दिखावा सा लगता है यहाँ,
सबको बस अपना मिया मिट्ठू करना है,
दूसरों से नहीं, बस अपनी ही तारीफ सुनना है,`
      },
      {
        pageNumber: 2,
        chapterTitle: "माँ का आँचल",
        text: `थक गया हूँ माँ...
इस झूठी दुनिया की भीड़ में,
बस एक बार फिर से तेरा आँचल मिल जाये,
तो शायद ये बिखरा हुआ दिल फिर से मुस्कुराना सीख जाये...

— Written by Chirag`
      }
    ]
  },
  {
    id: "manzil-ki-chah",
    title: "मंज़िल की चाह",
    subtitle: "राह में चलते एक मंज़िल दिखी थी मुझे...",
    author: "Chirag Jangid",
    authorId: "chirag-01",
    coverImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800",
    category: "Inspirational",
    description: "An empowering Hindi poem celebrating determination, perseverance through hardship, unyielding courage, and achieving victory through honest effort.",
    publishedDate: "2026-07-31",
    rating: 5.0,
    reviewsCount: 210,
    language: "Hindi",
    readingTimeMinutes: 12,
    tags: ["Hindi", "Motivation", "Perseverance", "Chirag Jangid", "Inspirational"],
    featured: true,
    pages: [
      {
        pageNumber: 1,
        chapterTitle: "सफर व संघर्ष",
        text: `❇️ मंज़िल की चाह ❇️

राह में चलते एक मंज़िल दिखी थी मुझे...

राह में चलते एक मंज़िल दिखी थी मुझे,
रास्ते भी काँटों से भरे थे मगर,
जाकर की चाह ने कदम ना रोकने दिए।

हर मोड़ पर परखता रहा मुझे ये सफर,
हर मोड़ पर मिलती रही एक नई तकदीर,
धूप ने जलाया, हवाओं ने आज़माया,
पर दिल ने बस मंज़िल का ही नाम लिया।

काँटें चुभे तो खून बहा, पर हौसला नहीं टूटा,
आँसू गिरे तो भी सपना कभी धुंधला नहीं हुआ,
लोगों ने रोका, लोगों ने टोका,
पर खुद से किया वादा कभी अधूरा नहीं छोड़ा।`
      },
      {
        pageNumber: 2,
        chapterTitle: "हौसला व जीत",
        text: `थक कर बैठने का मन कई बार हुआ,
पर मंज़िल की याद ने फिर खड़ा किया,
अँधेरों ने घेरा जब चारों ओर से,
उम्मीद की एक किरण ने रास्ता दिखा दिया।

चलता रहा, बढ़ता रहा, गिरा तो संभलता रहा,
रुकना नहीं सीखा मैंने, बस चलता रहा,
ज़ख्मों को सीना बनाया अपना,
दर्दों को बना लिया मैंने दुआ अपना।

वक्त ने सिखाया, मेहनत का फल मीठा होता है,
जो खुद पर यकीन रखे, वही जीतता होता है,
मंज़िल किसी को यूँ ही नहीं मिलती,
उसके लिए दिल से लड़ना पड़ता है।

आज जब पीछे मुड़ कर देखता हूँ,
तो वो काँटें भी अब फूल लगते हैं,
क्योंकि उन्हीं काँटों ने मुझे रास्ता दिखाया,
और उन्हीं ने मुझे मंज़िल के लायक बनाया।

ना हासिल आसानी से यहाँ कुछ भी नहीं होता,
जो पसीना बहाता है, वही मुकदर बदलता है,
मेरी कहानी बस एक बात कहती है,
हौसला रखो तो हर सपना सच होता है।

अगर कोई पूछे जीत का राज़ मेरा,
तो बस इतना कहूँगा मैं -
मेहनत मेरी, विश्वास मेरा,
और मंज़िल भी मेरी ही हैं।

✍️ Written by Chirag Jangid`
      }
    ]
  },
  {
    id: "nazm-e-chirag",
    title: "Nazm-e-Chirag",
    subtitle: "A Collection of Heartfelt Verses & Emotions",
    author: "Chirag Jangid",
    authorId: "chirag-01",
    coverImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800",
    category: "Nazm",
    description: "An anthology of soul-stirring Nazms written over late night conversations and quiet Jaipur evenings. Each poem captures unexpressed feelings, love, and life's philosophy.",
    publishedDate: "2026-01-15",
    rating: 4.9,
    reviewsCount: 128,
    language: "Hindi",
    readingTimeMinutes: 25,
    tags: ["Nazm", "Poetry", "Hindi", "Emotions", "Jaipur"],
    pages: [
      {
        pageNumber: 1,
        chapterTitle: "Chapter 1: Pehli Nazm",
        text: `Kagaz Pe Bikhri Hai Syahi Kuch Iss Tarah,
Jaise Shaam Dhal Rahi Ho Pink City Ki Galiyon Mein.

Kharfein Sabhi Chup Hain,
Lekin Jazbaat Bolte Hain.`
      }
    ]
  }
];

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: "poetry-in-age-of-ai",
    title: "Why Poetry Matters More Than Ever in the Age of Artificial Intelligence",
    subtitle: "While algorithms generate syntax, human emotion provides soul.",
    content: `In an era where large language models can draft emails in milliseconds and write syntactically correct code, many ask: What remains uniquely human?

The answer lies in poetry.

Poetry is not merely about rhyming words or adhering to meter. It is about the unspoken weight between two lines. It is the trembling of a hand while holding a pen after a long separation.

When I started developing NazmVerse, my vision was clear: leverage modern web capabilities like React, Three.js, and server-side Gemini AI to elevate the reading experience, while keeping human vulnerability at its core.

AI can assist us—suggesting a missing rhyme or organizing our thoughts—but the heartbeat of a poem comes from real human lived experiences.`,
    author: "Chirag Jangid",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
    authorBio: "Founder of NazmVerse | Poet & Full Stack Architect",
    publishedDate: "2026-07-28",
    category: "Poetry",
    coverImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800",
    readTime: "5 min read",
    likes: 342,
    commentsCount: 29,
    tags: ["Poetry", "AI", "Technology", "Literature", "NazmVerse"],
    featured: true
  },
  {
    id: "building-nazmverse",
    title: "Building NazmVerse: Blending Fine Art, MCA Studies & Modern Web Stack",
    subtitle: "From sketching in Jaipur cafes to architecting a full-stack digital library.",
    content: `My journey started with two passions that seemed completely opposite on the surface: Fine Arts and Computer Applications.

During my BCA and MCA degrees in Jaipur, I spent my days analyzing algorithms and my evenings painting canvases and writing Nazms.

I realized that software design is itself an art form. When you design an interface like NazmVerse, you are crafting a digital sanctuary. Glassmorphism textures, subtle shadows, candle-light ambiance, and 3D page bending physics transform reading from a routine task into a magical ceremony.

Here is how we built NazmVerse to empower writers globally...`,
    author: "Chirag Jangid",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
    authorBio: "Founder of NazmVerse | Poet & Full Stack Architect",
    publishedDate: "2026-07-20",
    category: "Technology",
    coverImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
    readTime: "7 min read",
    likes: 512,
    commentsCount: 45,
    tags: ["Technology", "BCA", "MCA", "Web Development", "Art"],
    featured: true
  },
  {
    id: "art-of-writing-urdu-nazms",
    title: "The Art of Writing Urdu Nazms & Hindi Shayaris: A Beginner's Guide",
    subtitle: "Understanding Meter, Bahr, Kafiya, Radif, and Emotional Flow.",
    content: `Writing classical Nazm and Shayari requires both discipline and freedom.

1. **The Bahr (Meter)**: The rhythmic pulse that gives a ghazal or nazm its musical cadence.
2. **Kafiya (Rhyme)**: The rhyming word before the radif.
3. **Radif (Refrain)**: The repeating word or phrase at the end of couplets.
4. **Khayal (Thought/Emotion)**: The core theme that touches the reader's heart.

With NazmVerse's built-in AI Poetry Editor, poets can instantly check rhyming suggestions and meter symmetry in real-time.`,
    author: "Chirag Jangid",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
    publishedDate: "2026-07-15",
    category: "Nazm",
    coverImage: "https://images.unsplash.com/photo-1474939553093-f4c0be765954?auto=format&fit=crop&q=80&w=800",
    readTime: "6 min read",
    likes: 280,
    commentsCount: 18,
    tags: ["Nazm", "Shayari", "Hindi", "Urdu", "Guide"]
  }
];

export const INITIAL_POETRY: PoetryPiece[] = [
  {
    id: "p-har-ehsaas",
    title: "हर एहसास में ख़ास हो तुम",
    poet: "चिराग (Chirag Arts)",
    category: "Nazm",
    language: "Hindi",
    publishedDate: "2026-07-31",
    likes: 450,
    shares: 112,
    tags: ["Hindi", "Nazm", "Chirag Arts", "Love", "Handwritten Notes"],
    backgroundGradient: "from-amber-950/60 via-red-950/80 to-black",
    body: [
      "~ शुरुआत ~",
      "कुछ रिश्ते लफ़्ज़ों से नहीं, एहसासों से लिखे जाते हैं... ❤️",
      "",
      "हर एहसास में ख़ास हो तुम,",
      "हर साँस मेरे पास हो तुम,",
      "मेरे हर एहसास का लिबाज़ हो तुम,",
      "देखने में सीधी सादी लेकिन",
      "हमसे पूछो कितनी ख़ास हो तुम।",
      "",
      "तुमसे उजागर मेरा संसार है,",
      "तुमse ही मेरा हर एक साल हैं,",
      "भले ही उम्मीद क्यों ना टूट जाए,",
      "तुम्हारी बातें मेरा दिल फिरसे बहलाए।",
      "",
      "हाये कितनी प्यारी हो तुम,",
      "हर एहसास में ख़ास हो तुम। ❤️",
      "",
      "— लिखित : चिराग (Chirag Arts)"
    ]
  },
  {
    id: "p-guzarte-waqt",
    title: "गुज़रते वक्त में...",
    poet: "Chirag Jangid",
    category: "Nazm",
    language: "Hindi",
    publishedDate: "2026-07-31",
    likes: 580,
    shares: 210,
    tags: ["Hindi", "Kavita", "Chirag Jangid", "Life", "Experience"],
    backgroundGradient: "from-zinc-900 via-amber-950/50 to-black",
    body: [
      "गुज़रते वक्त में अकेले ढलना सीख लिया हैं मैंने,",
      "कुछ अपनों से, कुछ बेगानों से,",
      "कुछ दोस्तों से, कुछ दुश्मनों से",
      "जिंदगी को पढ़ना सीख लिया हैं मैंने।",
      "",
      "बातें अक्सर करता हूँ सबसे,",
      "मगर अंदर की खामोशी को",
      "मुस्कानों के पीछे छुपाना सीख लिया हैं मैंने।",
      "",
      "कहने को बहुत कुछ होता है,",
      "मगर हर किसी से कहना ज़रूरी नहीं,",
      "लोगों को चेहरे से नहीं,",
      "वक्त से परखना सीख लिया हैं मैंने।",
      "",
      "वो बचपन कितना हसीन हुआ करता था,",
      "जब हर कोई अपना सा लगता था।",
      "न दुनिया की समझ, न मोह-माया का शोर,",
      "सुबह पाठशाला, शाम गली की ओर।",
      "न कल की फ़िक्र, न हार का डर,",
      "बस छोटी-सी खुशी में पूरा था सफ़र।",
      "",
      "जिंदगी बड़ी लोकतांत्रिक है,",
      "यह हर किसी को एक-सा वक्त देती हैं -",
      "किसी को मुस्कुराने का, तो किसी को टूटकर संभल जाने का।",
      "",
      "और अगर कोई पूछे कि कैसे हो...",
      "तो बस इतना ही कह देता हूँ - \"ठीक हूँ...\"",
      "क्योंकि इस गुज़रते वक्त में अकेले ही संभलना सीख लिया हैं मैंने।",
      "",
      "✍️ Written by Chirag Jangid"
    ]
  },
  {
    id: "p-maa-khwaab",
    title: "माँ, एक ख़्वाब अधूरा...",
    poet: "Chirag",
    category: "Nazm",
    language: "Hindi",
    publishedDate: "2026-07-31",
    likes: 520,
    shares: 190,
    tags: ["Hindi", "Maa", "Emotional", "Chirag"],
    backgroundGradient: "from-rose-950/60 via-zinc-950 to-black",
    body: [
      "कुछ रातें सुलाती नही...",
      "कुछ यादें रुलाती नही...",
      "और कुछ लोग भूल कर भी भुलाए नहीं जाते...",
      "",
      "एक रात जब सो रहा था मैं,",
      "सपने में माँ आई, बोली - \"किधर हो बेटा, कैसे हो तुम?\"",
      "",
      "मैंने भी कह दिया कि,",
      "अँधेरों से भरी लगने लगी है ज़िन्दगानी,",
      "न कोई अपना, ना कोई सच्चा दिखता है यहाँ,",
      "हर चेहरे पर स्वार्थ की परछाई है माँ,",
      "हर रिश्ता जैसे एक दिखावा सा लगता है यहाँ,",
      "",
      "थक गया हूँ माँ...",
      "इस झूठी दुनिया की भीड़ में,",
      "बस एक बार फिर से तेरा आँचल मिल जाये,",
      "तो शायद ये बिखरा हुआ दिल फिर से मुस्कुराना सीख जाये...",
      "",
      "— Written by Chirag"
    ]
  },
  {
    id: "p-manzil-chah",
    title: "मंज़िल की चाह",
    poet: "Chirag Jangid",
    category: "Shayari",
    language: "Hindi",
    publishedDate: "2026-07-31",
    likes: 610,
    shares: 245,
    tags: ["Hindi", "Motivation", "Courage", "HardWork"],
    backgroundGradient: "from-amber-900/50 via-yellow-950/40 to-black",
    body: [
      "राह में चलते एक मंज़िल दिखी थी मुझे,",
      "रास्ते भी काँटों से भरे थे मगर,",
      "जाकर की चाह ने कदम ना रोकने दिए।",
      "",
      "हर मोड़ पर परखता रहा मुझे ये सफर,",
      "धूप ने जलाया, हवाओं ने आज़माया,",
      "पर दिल ने बस मंज़िल का ही नाम लिया।",
      "",
      "काँटें चुभे तो खून बहा, पर हौसला नहीं टूटा,",
      "आँसू गिरे तो भी सपना कभी धुंधला नहीं हुआ।",
      "",
      "वक्त ने सिखाया, मेहनत का फल मीठा होता है,",
      "जो खुद पर यकीन रखे, वही जीतता होता है,",
      "मंज़िल किसी को यूँ ही नहीं मिलती,",
      "उसके लिए दिल से लड़ना पड़ता है।",
      "",
      "अगर कोई पूछे जीत का राज़ मेरा, तो बस इतना कहूँगा मैं -",
      "मेहनत मेरी, विश्वास मेरा, और मंज़िल भी मेरी ही हैं।",
      "",
      "✍️ Written by Chirag Jangid"
    ]
  },
  {
    id: "p1",
    title: "Jaipur Ki Shaam",
    poet: "Chirag Jangid",
    category: "Nazm",
    language: "Hindi",
    publishedDate: "2026-07-29",
    likes: 210,
    shares: 45,
    tags: ["Nazm", "Jaipur", "Romance", "Sunset"],
    backgroundGradient: "from-amber-900/40 via-red-950/60 to-black",
    body: [
      "Hawa Mahal Ke Jharokhon Se Jab Dhalti Hai Shaam,",
      "Toh Dhiire Se Honthon Pe Aata Hai Tumhara Naam.",
      "",
      "Amber Fort Ki Deewaron Par Roshni Muskurati Hai,",
      "Jaise Tumhari Yaadein Dil Ko Behlaati Hai.",
      "",
      "Ek Kulhad Chai, Ek Tumhari Kahani,",
      "Jaipur Ki Shaam Aur Apni Yeh Zindagani."
    ]
  }
];

window.GUIDE_DATA = {
  sections: [
    { id: "all", label: "همه" },
    { id: "structure", label: "۱. ساختار جمله" },
    { id: "du_sie", label: "۲. du و Sie" },
    { id: "name", label: "۳. نام" },
    { id: "age", label: "۴. سن و سال‌ها" },
    { id: "origin", label: "۵. ملیت و شهر" },
    { id: "family", label: "۶. خانواده" },
    { id: "job", label: "۷. شغل" },
    { id: "hobbies", label: "۸. سرگرمی" },
    { id: "exam", label: "۹. آزمون A1" }
  ],
  verbs: [
    {
      pronoun: "ich (من)",
      forms: [
        { verb: "sein", text: "ich bin" },
        { verb: "haben", text: "ich habe" },
        { verb: "kommen", text: "ich komme" },
        { verb: "wohnen", text: "ich wohne" },
        { verb: "heißen", text: "ich heiße" }
      ]
    },
    {
      pronoun: "du (تو - غیررسمی)",
      forms: [
        { verb: "sein", text: "du bist" },
        { verb: "haben", text: "du hast" },
        { verb: "kommen", text: "du kommst" },
        { verb: "wohnen", text: "du wohnst" },
        { verb: "heißen", text: "du heißt" }
      ]
    },
    {
      pronoun: "Sie (شما - رسمی)",
      forms: [
        { verb: "sein", text: "Sie sind" },
        { verb: "haben", text: "Sie haben" },
        { verb: "kommen", text: "Sie kommen" },
        { verb: "wohnen", text: "Sie wohnen" },
        { verb: "heißen", text: "Sie heißen" }
      ]
    }
  ],
  duSieRows: [
    { feat: "کاربرد", du: "دوستان، خانواده، هم‌سن‌ها، بچه‌ها", sie: "غریبه‌ها، محیط کار، ممتحن آزمون A1" },
    { feat: "پایانه فعل", du: "-st (مثل kommst)", sie: "-en (مثل kommen)" },
    { feat: "مالِ تو / شما", du: "dein / deine", sie: "Ihr / Ihre (همیشه با I بزرگ)" }
  ],
  qa: {
    name: [
      {
        title: "روش اول: پرسیدن نام با فعل heißen (نامیده شدن)",
        items: [
          { de: "Wie heißt du?", literal: "چطور نامیده می‌شوی تو؟", fa: "اسمت چیه؟", pron: "وی هایست دو؟", tag: "du", isAnswer: false },
          { de: "Wie heißen Sie?", literal: "چطور نامیده می‌شوید شما؟", fa: "نام شما چیست؟", pron: "وی هایسن زی؟", tag: "Sie", isAnswer: false },
          { de: "Ich heiße Iman.", literal: "من نامیده می‌شوم ایمان.", fa: "اسم من ایمان است.", pron: "ایش هایسه ایمان.", tag: "ans", isAnswer: true }
        ]
      },
      {
        title: "روش دوم: پرسیدن نام با اسم Name (نام)",
        items: [
          { de: "Wie ist dein Name?", literal: "چطور هست مالِ‌تو نام؟", fa: "اسم تو چیه؟", pron: "وی ایست داین نامه؟", tag: "du", isAnswer: false },
          { de: "Wie ist Ihr Name?", literal: "چطور هست مالِ‌شما نام؟", fa: "نام شما چیست؟", pron: "وی ایست ایر نامه؟", tag: "Sie", isAnswer: false },
          { de: "Mein Name ist Nina Müller.", literal: "مالِ‌من نام هست نینا مولر.", fa: "نام من نینا مولر است.", pron: "ماین نامه ایست نینا مولر.", tag: "ans", isAnswer: true }
        ]
      },
      {
        title: "عبارت بعد از آشنایی (تفکیک رسمی و غیررسمی)",
        items: [
          { de: "Freut mich, dich kennenzulernen!", literal: "خوشحال می‌کند مرا، تو را شناختن!", fa: "از آشنایی با تو خوشحالم! (غیررسمی)", pron: "فرویت میش، دیش کنن‌تسو‌لرنن!", tag: "du", isAnswer: false },
          { de: "Freut mich, Sie kennenzulernen!", literal: "خوشحال می‌کند مرا، شما را شناختن!", fa: "از آشنایی با شما خوشحالم! (رسمی / آزمون)", pron: "فرویت میش، زی کنن‌تسو‌لرنن!", tag: "Sie", isAnswer: false }
        ]
      }
    ],
    age: [
      {
        title: "پرسیدن و گفتن سن (مثال ۲۷ سالگی)",
        items: [
          { de: "Wie alt bist du?", literal: "چقدر پیر هستی تو؟", fa: "چند سالته؟", pron: "وی آلت بیست دو؟", tag: "du", isAnswer: false },
          { de: "Wie alt sind Sie?", literal: "چقدر پیر هستید شما؟", fa: "چند سالتان است؟", pron: "وی آلت زیند زی؟", tag: "Sie", isAnswer: false },
          { de: "Ich bin siebenundzwanzig Jahre alt.", literal: "من هستم ۲۷ سال پیر.", fa: "من ۲۷ ساله هستم.", pron: "ایش بین زیبن‌اوند‌تسوانتسیش یاره آلت.", tag: "ans", isAnswer: true }
        ]
      },
      {
        title: "پرسیدن و گفتن سال تولد",
        items: [
          { de: "Wann bist du geboren?", literal: "کِی هستی تو متولد‌شده؟", fa: "کِی به دنیا اومدی؟", pron: "وان بیست دو گبورن؟", tag: "du", isAnswer: false },
          { de: "Wann sind Sie geboren?", literal: "کِی هستید شما متولد‌شده؟", fa: "چه زمانی متولد شدید؟", pron: "وان زیند زی گبورن؟", tag: "Sie", isAnswer: false },
          { de: "Ich bin 1999 geboren.", literal: "من هستم ۱۹۹۹ متولد‌شده.", fa: "من سال ۱۹۹۹ به دنیا آمده‌ام.", pron: "ایش بین نوین‌تسن‌هوندرت‌نوین‌اوند‌نوین‌تسیش گبورن.", tag: "ans", isAnswer: true }
        ]
      }
    ],
    origin: [
      {
        title: "پرسیدن ملیت / زادگاه (Woher = از کجا)",
        items: [
          { de: "Woher kommst du?", literal: "از کجا می‌آیی تو؟", fa: "اهل کجایی؟", pron: "ووهِر کُمست دو؟", tag: "du", isAnswer: false },
          { de: "Woher kommen Sie?", literal: "از کجا می‌آیید شما؟", fa: "شما اهل کجا هستید؟", pron: "ووهِر کُمن زی؟", tag: "Sie", isAnswer: false },
          { de: "Ich komme aus dem Iran.", literal: "من می‌آیم ازِ آن ایران.", fa: "من اهل ایران هستم.", pron: "ایش کُمه آوس دِم ایران.", tag: "ans", isAnswer: true }
        ]
      },
      {
        title: "پرسیدن محل سکونت فعلی (Wo = کجا)",
        items: [
          { de: "Wo wohnst du?", literal: "کجا سکونت داری تو؟", fa: "کجا زندگی می‌کنی؟", pron: "وو وُونست دو؟", tag: "du", isAnswer: false },
          { de: "Wo wohnen Sie?", literal: "کجا سکونت دارید شما؟", fa: "شما کجا زندگی می‌کنید؟", pron: "وو وُونن زی؟", tag: "Sie", isAnswer: false },
          { de: "Ich wohne in Maschhad.", literal: "من سکونت دارم در مشهد.", fa: "من در مشهد زندگی می‌کنم.", pron: "ایش وُونه این مشهد.", tag: "ans", isAnswer: true },
          { de: "Ich wohne in Deutschland, in Hamburg.", literal: "من سکونت دارم در آلمان، در هامبورگ.", fa: "من در آلمان، در هامبورگ زندگی می‌کنم.", pron: "ایش وُونه این دویچلند، این هامبورگ.", tag: "ans", isAnswer: true }
        ]
      }
    ],
    family: [
      {
        title: "وضعیت تأهل (سوال بله/خیر: فعل در جایگاه اول)",
        items: [
          { de: "Bist du verheiratet?", literal: "هستی تو متأهل؟", fa: "متأهلی؟", pron: "بیست دو فِرهایراتت؟", tag: "du", isAnswer: false },
          { de: "Sind Sie verheiratet?", literal: "هستید شما متأهل؟", fa: "آیا متأهل هستید؟", pron: "زیند زی فِرهایراتت؟", tag: "Sie", isAnswer: false },
          { de: "Nein, ich bin ledig.", literal: "نه، من هستم مجرد.", fa: "نه، من مجرد هستم.", pron: "ناین، ایش بین لِدیش.", tag: "ans", isAnswer: true },
          { de: "Ja, ich bin verheiratet.", literal: "بله، من هستم متأهل.", fa: "بله، من متأهل هستم.", pron: "یا، ایش بین فِرهایراتت.", tag: "ans", isAnswer: true }
        ]
      },
      {
        title: "داشتن فرزند",
        items: [
          { de: "Hast du Kinder?", literal: "داری تو بچه‌ها؟", fa: "بچه داری؟", pron: "هاست دو کیندر؟", tag: "du", isAnswer: false },
          { de: "Haben Sie Kinder?", literal: "دارید شما بچه‌ها؟", fa: "آیا فرزند دارید؟", pron: "هابن زی کیندر؟", tag: "Sie", isAnswer: false },
          { de: "Nein, ich habe keine Kinder.", literal: "نه، من دارم هیچ بچه‌ای.", fa: "نه، بچه ندارم.", pron: "ناین، ایش هابه کاینه کیندر.", tag: "ans", isAnswer: true }
        ]
      }
    ],
    job: [
      {
        title: "پرسیدن و گفتن شغل (بدون آرتیکل با Ich bin)",
        items: [
          { de: "Was bist du von Beruf?", literal: "چه هستی تو از لحاظِ شغل؟", fa: "شغلت چیه؟", pron: "واس بیست دو فُن بِروف؟", tag: "du", isAnswer: false },
          { de: "Was sind Sie von Beruf?", literal: "چه هستید شما از لحاظِ شغل؟", fa: "شغل شما چیست؟", pron: "واس زیند زی فُن بِروف؟", tag: "Sie", isAnswer: false },
          { de: "Ich bin Ingenieur.", literal: "من هستم مهندس.", fa: "من مهندس هستم.", pron: "ایش بین اینژنیور.", tag: "ans", isAnswer: true },
          { de: "Ich arbeite als Programmierer.", literal: "من کار می‌کنم به عنوانِ برنامه‌نویس.", fa: "من به عنوان برنامه‌نویس کار می‌کنم.", pron: "ایش آربایته آلس پروگرامیـرر.", tag: "ans", isAnswer: true }
        ]
      }
    ],
    hobbies: [
      {
        title: "پرسیدن و گفتن سرگرمی‌ها (با gern)",
        items: [
          { de: "Was sind deine Hobbys?", literal: "چه هستند مالِ‌تو سرگرمی‌ها؟", fa: "سرگرمی‌هات چیه؟", pron: "واس زیند داینه هابیز؟", tag: "du", isAnswer: false },
          { de: "Was sind Ihre Hobbys?", literal: "چه هستند مالِ‌شما سرگرمی‌ها؟", fa: "سرگرمی‌های شما چیست؟", pron: "واس زیند ایره هابیز؟", tag: "Sie", isAnswer: false },
          { de: "Ich lese gern Bücher und höre gern Musik.", literal: "من می‌خوانم با علاقه کتاب‌ها و گوش می‌دهم با علاقه موسیقی.", fa: "دوست دارم کتاب بخوانم و موسیقی گوش بدهم.", pron: "ایش لِزه گِرن بوشر اوند هُره گِرن موزیک.", tag: "ans", isAnswer: true },
          { de: "Meine Hobbys sind Sport und Reisen.", literal: "مالِ‌من سرگرمی‌ها هستند ورزش و سفر کردن.", fa: "سرگرمی‌های من ورزش و سفر کردن هستند.", pron: "ماینه هابیز زیند اشپورت اوند رایزن.", tag: "ans", isAnswer: true }
        ]
      }
    ]
  },
  years: [
    { year: "1985", de: "neunzehnhundertfünfundachtzig", breakdown: "19 (neunzehn) + 100 (hundert) + 85 (fünfundachtzig)", pron: "نوین‌تسن‌هوندرت‌فونف‌اوند‌آخت‌تسیش" },
    { year: "1995", de: "neunzehnhundertfünfundneunzig", breakdown: "19 (neunzehn) + 100 (hundert) + 95 (fünfundneunzig)", pron: "نوین‌تسن‌هوندرت‌فونف‌اوند‌نوین‌تسیش" },
    { year: "1998", de: "neunzehnhundertachtundneunzig", breakdown: "19 (neunzehn) + 100 (hundert) + 98 (achtundneunzig)", pron: "نوین‌تسن‌هوندرت‌آخت‌اوند‌نوین‌تسیش" },
    { year: "1999", de: "neunzehnhundertneunundneunzig", breakdown: "19 (neunzehn) + 100 (hundert) + 99 (neunundneunzig)", pron: "نوین‌تسن‌هوندرت‌نوین‌اوند‌نوین‌تسیش" },
    { year: "2000", de: "zweitausend", breakdown: "2 (zwei) + 1000 (tausend)", pron: "تسوای‌تاوزند" },
    { year: "2002", de: "zweitausendzwei", breakdown: "2000 (zweitausend) + 2 (zwei)", pron: "تسوای‌تاوزند‌تسوای" },
    { year: "2010", de: "zweitausendzehn", breakdown: "2000 (zweitausend) + 10 (zehn)", pron: "تسوای‌تاوزند‌تسن" },
    { year: "2026", de: "zweitausendsechsundzwanzig", breakdown: "2000 (zweitausend) + 26 (sechsundzwanzig)", pron: "تسوای‌تاوزند‌زکس‌اوند‌تسوانتسیش" }
  ],
  examIntro: [
    { label: "سلام و نام:", de: "Guten Tag! Mein Name ist Iman.", literal: "روز بخیر! مالِ‌من نام هست ایمان.", fa: "روز بخیر! نام من ایمان است." },
    { label: "سن:", de: "Ich bin siebenundzwanzig Jahre alt.", literal: "من هستم ۲۷ سال پیر.", fa: "من ۲۷ ساله هستم." },
    { label: "ملیت:", de: "Ich komme aus dem Iran.", literal: "من می‌آیم ازِ آن ایران.", fa: "من اهل ایران هستم." },
    { label: "محل سکونت:", de: "Ich wohne in Maschhad.", literal: "من سکونت دارم در مشهد.", fa: "من در مشهد زندگی می‌کنم." },
    { label: "زبان‌ها:", de: "Ich spreche Persisch, Englisch und ein bisschen Deutsch.", literal: "من صحبت می‌کنم فارسی، انگلیسی و یک کم آلمانی.", fa: "من فارسی، انگلیسی و کمی آلمانی صحبت می‌کنم." },
    { label: "شغل و هدف:", de: "Ich möchte eine IT-Ausbildung machen.", literal: "من می‌خواهم یک آوسبیلدونگ آی‌تی انجام دهم.", fa: "من می‌خواهم یک آوسبیلدونگ IT انجام دهم." },
    { label: "سرگرمی:", de: "Meine Hobbys sind Sport und Musik.", literal: "مالِ‌من سرگرمی‌ها هستند ورزش و موسیقی.", fa: "سرگرمی‌های من ورزش و موسیقی هستند." }
  ]
};

// Critical A2 -> B1 Bridge Data (weil, dass, wenn, obwohl, Präteritum Modalverben) + B1 80/20 Priority
window.A2_BRIDGE_DATA = {
  storageKey: 'german_a2_bridge_nebensatz_modal_v1',
  units: [
    {
      id: 'weil',
      shortLabel: '۱. weil (چون)',
      kicker: 'بخش ۱ از ۵ • قانون طلایی Nebensatz',
      title: 'حرف ربط weil (زیرا / چون) و تفاوت کلیدی آن با denn',
      desc: 'مهم‌ترین تفاوت زبان A1 و A2/B1: وقتی از weil استفاده می‌کنی، فعل صرف‌شده از جایگاه ۲ به آخرین نقطه جمله می‌رود.',
      callout: {
        tone: 'warn',
        title: 'تله پرتکرار ممتحن در آزمون ÖSD: مقایسه denn با weil',
        html: '• با <span class="de-inline">denn</span> (سطح A1): فعل در جایگاه ۲ می‌ماند ← <span class="de-inline">Ich lerne Deutsch, denn ich möchte in Deutschland arbeiten.</span><br>• با <span class="de-inline">weil</span> (سطح A2/B1): فعل صرف‌شده به <strong>آخرین جایگاه جمله</strong> می‌رود ← <span class="de-inline">Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.</span><br>• همیشه قبل از <span class="de-inline">weil</span> ویرگول (کاما) بگذار!'
      },
      formulas: [
        {
          caption: 'الگوی جمله پیرو با weil (فعل صرف‌شده در آخر)',
          slots: [
            { pos: 'جمله پایه (عادی)', val: 'Ich bleibe zu Hause,' },
            { pos: 'حرف ربط', val: 'weil', cls: 'conj-slot' },
            { pos: 'فاعل + بقیه جمله', val: 'ich heute einen Termin' },
            { pos: 'انتهای جمله (فعل صرف‌شده!)', val: 'habe.', cls: 'end-slot' }
          ]
        },
        {
          caption: 'در Perfekt یا Modalverb (فعل کمکیِ صرف‌شده آخرین کلمه است!)',
          slots: [
            { pos: 'حرف ربط', val: 'weil', cls: 'conj-slot' },
            { pos: 'فاعل + مفعول', val: 'er fleißig' },
            { pos: 'فعل اصلی (Partizip / مصدر)', val: 'gelernt / arbeiten' },
            { pos: 'آخرین کلمه (صرف‌شده)', val: 'hat / möchte.', cls: 'end-slot' }
          ]
        }
      ],
      cardTables: [],
      examples: [
        {
          de: 'Ich lerne jeden Tag Deutsch, weil ich eine Ausbildung im IT-Bereich machen möchte.',
          literal: 'من می‌خوانم هر روز آلمانی، چون من یک آوسبیلدونگ در حوزه IT انجام دادن می‌خواهم.',
          fa: 'هر روز آلمانی می‌خوانم، چون می‌خواهم در حوزه IT آوسبیلدونگ انجام دهم.',
          pron: 'ایش لِرنه یِدن تاگ دویچ، وایل ایش آینه آوسبیلدونگ ایم آی‌تی‌بِرایش ماخن مُشته.',
          tag: 'مصاحبه IT'
        },
        {
          de: 'Ich bleibe heute im Homeoffice, weil ich einen wichtigen Termin habe.',
          literal: 'من می‌مانم امروز در دورکاری، چون من یک قرار مهم دارم.',
          fa: 'امروز دورکاری می‌کنم، چون یک قرار مهم دارم.',
          pron: 'ایش بلایبه هویته ایم هوم‌آفیس، وایل ایش آینن ویشتیگن ترمین هابه.',
          tag: 'محیط کار'
        },
        {
          de: 'Kannst du mir bitte helfen, weil mein Laptop nicht funktioniert?',
          literal: 'می‌توانی تو به من لطفاً کمک کردن، چون مالِ‌من لپ‌تاپ نه کار می‌کند؟',
          fa: 'می‌توانی لطفاً کمکم کنی، چون لپ‌تاپم کار نمی‌کند؟',
          pron: 'کانست دو میر بیته هِلفن، وایل ماین لپ‌تاپ نیشت فونکتسیونیرت؟',
          tag: 'غیررسمی (du)'
        },
        {
          de: 'Ich komme leider zu spät, weil der Zug Verspätung hat.',
          literal: 'من می‌آیم متأسفانه خیلی دیر، چون آن قطار تأخیر دارد.',
          fa: 'متأسفانه دیر می‌رسم، چون قطار تأخیر دارد.',
          pron: 'ایش کُمه لایدر تسو شپِت، وایل دِر تسوگ فِرشپِتونگ هات.',
          tag: 'آزمون ÖSD'
        },
        {
          de: 'Er hat die Prüfung bestanden, weil er sehr fleißig gelernt hat.',
          literal: 'او دارد آن آزمون را قبول‌شده، چون او خیلی پرتلاش خوانده است.',
          fa: 'او در آزمون قبول شد، چون خیلی پرتلاش درس خوانده بود (Perfekt در Nebensatz).',
          pron: 'اِر هات دی پروفونگ بِشتاندن، وایل اِر زِر فلایسیش گِلِرنت هات.',
          tag: 'Perfekt + weil'
        }
      ],
      quizzes: [
        {
          q: '۱. کدام جمله با «weil» کاملاً درست است؟',
          options: [
            'Ich gehe nicht ins Büro, weil ich bin krank.',
            'Ich gehe nicht ins Büro, weil ich krank bin.',
            'Ich gehe nicht ins Büro, weil bin ich krank.'
          ],
          correct: 1,
          explain: 'weil جمله پیرو می‌سازد و فعل صرف‌شده (bin) را دقیقاً به انتهای جمله می‌فرستد.'
        },
        {
          q: '۲. جایگاه فعل در زمان گذشته (Perfekt) پس از «weil» کدام است؟',
          options: [
            '..., weil ich habe das Projekt beendet.',
            '..., weil ich das Projekt habe beendet.',
            '..., weil ich das Projekt beendet habe.'
          ],
          correct: 2,
          explain: 'در جمله پیرو همیشه فعلِ صرف‌شده (habe) آخرین کلمه جمله است و بعد از Partizip II می‌آید.'
        },
        {
          q: '۳. اگر بخواهیم با «weil» و فعل مودال بگوییم «چون باید کار کنم» کدام درست است؟',
          options: [
            '..., weil ich arbeiten muss.',
            '..., weil ich muss arbeiten.',
            '..., weil muss ich arbeiten.'
          ],
          correct: 0,
          explain: 'فعل مودالِ صرف‌شده (muss) به آخر جمله و بعد از مصدر (arbeiten) می‌رود.'
        }
      ],
      checkpoint: [
        'بلند بگو چرا داری زبان آلمانی یاد می‌گیری (با weil و möchte در آخر جمله).',
        'عذرخواهی کن که نمی‌توانی به جلسه بیایی و با weil یک دلیل بیاور.',
        'جمله «Ich bin müde, denn ich habe viel gearbeitet» را به حالت weil تبدیل کن.'
      ]
    },
    {
      id: 'dass',
      shortLabel: '۲. dass (که)',
      kicker: 'بخش ۲ از ۵ • بیان نظر و نقل‌قول',
      title: 'جملات پیرو با dass (که) — قلبِ بخش Sprechen و Schreiben',
      desc: 'برای بیان نظر (Ich denke/glaube/finde, dass...)، آرزو (Ich hoffe, dass...) و نقل‌قول رسمی در نامه‌های آزمون ÖSD.',
      callout: {
        tone: 'gold',
        title: 'نکته طلایی امتیازآور در آزمون ÖSD A2 و B1',
        html: '• تفاوت نگارشی حیاتی: <span class="de-inline">dass</span> (با دو s) یعنی «که» و حرف ربط است (فعل را می‌فرستد آخر). اما <span class="de-inline">das</span> (با یک s) آرتیکل خنثی یا ضمیر اشاره است.<br>• در بخش نظرخواهی آزمون B1، شروع جمله‌ها با <span class="de-inline">Ich finde, dass...</span> یا <span class="de-inline">Ich bin sicher, dass...</span> مستقیم نمره گرامر را بالا می‌برد.'
      },
      formulas: [
        {
          caption: 'الگوی نظر دادن با dass (فعل در انتها)',
          slots: [
            { pos: 'جمله اول (نظر/فکر)', val: 'Ich glaube,' },
            { pos: 'حرف ربط (با دو s)', val: 'dass', cls: 'conj-slot' },
            { pos: 'فاعل + بقیه جمله', val: 'dieses Programm sehr gut' },
            { pos: 'انتهای جمله (فعل)', val: 'funktioniert.', cls: 'end-slot' }
          ]
        }
      ],
      cardTables: [
        {
          accTitle: '۶ شروع آماده برای ساخت جمله با dass در آزمون',
          open: false,
          cards: [
            {
              title: 'عبارات پرتکرار قبل از dass (با پخش صدا)',
              note: 'بعد از همه این‌ها کاما + dass + فعل آخر می‌آید',
              cells: [
                { label: 'فکر می‌کنم که...', val: 'Ich denke, dass...', speak: 'Ich denke, dass Deutsch wichtig ist.' },
                { label: 'باور دارم که...', val: 'Ich glaube, dass...', speak: 'Ich glaube, dass er Recht hat.' },
                { label: 'به نظرم که...', val: 'Ich finde, dass...', speak: 'Ich finde, dass der Kurs toll ist.' },
                { label: 'امیدوارم که...', val: 'Ich hoffe, dass...', speak: 'Ich hoffe, dass Sie Zeit haben.' },
                { label: 'خوشحالم که...', val: 'Ich freue mich, dass...', speak: 'Ich freue mich, dass du kommst.' },
                { label: 'مهم است که...', val: 'Es ist wichtig, dass...', speak: 'Es ist wichtig, dass wir pünktlich sind.' }
              ]
            }
          ]
        }
      ],
      examples: [
        {
          de: 'Ich glaube, dass die deutsche Sprache sehr logisch ist.',
          literal: 'من باور دارم، که آن زبان آلمانی خیلی منطقی است.',
          fa: 'به نظرم زبان آلمانی خیلی منطقی است.',
          pron: 'ایش گلاوبه، داس دی دویچه اشپراخه زِر لوگیش ایست.',
          tag: 'بیان نظر'
        },
        {
          de: 'Mein Chef sagt, dass wir das Projekt bis Freitag fertigstellen müssen.',
          literal: 'مالِ‌من رئیس می‌گوید، که ما آن پروژه را تا جمعه تمام کردن مجبوریم.',
          fa: 'رئیسم می‌گوید باید پروژه را تا جمعه تحویل دهیم.',
          pron: 'ماین شِف زاگت، داس ویر داس پرویِکت بیس فرایتاگ فِرتیش‌شتِلن موسن.',
          tag: 'محیط کار IT'
        },
        {
          de: 'Ich freue mich sehr, dass Sie mich zum Vorstellungsgespräch eingeladen haben.',
          literal: 'من خوشحال می‌شوم خیلی، که شما مرا به آن مصاحبه شغلی دعوت‌کرده دارید.',
          fa: 'خیلی خوشحالم که مرا به مصاحبه شغلی دعوت کردید.',
          pron: 'ایش فرویه میش زِر، داس زی میش تسوم فورشتِلونگس‌گِشپرِش آین‌گِلادن هابن.',
          tag: 'رسمی (Sie)'
        },
        {
          de: 'Es ist wichtig, dass du jeden Tag laut Deutsch sprichst.',
          literal: 'آن هست مهم، که تو هر روز بلند آلمانی صحبت می‌کنی.',
          fa: 'مهم است که هر روز با صدای بلند آلمانی صحبت کنی.',
          pron: 'اِس ایست ویشتیش، داس دو یِدن تاگ لاوت دویچ شپریشست.',
          tag: 'غیررسمی (du)'
        },
        {
          de: 'Ich hoffe, dass ich bald in Deutschland als Entwickler arbeiten kann.',
          literal: 'من امیدوارم، که من به‌زودی در آلمان به‌عنوان توسعه‌دهنده کار کردن می‌توانم.',
          fa: 'امیدوارم به‌زودی بتوانم به‌عنوان برنامه‌نویس در آلمان کار کنم.',
          pron: 'ایش هُفه، داس ایش بالت این دویچلند آلس اِنت‌ویکلر آربایتن کان.',
          tag: 'هدف آوسبیلدونگ'
        }
      ],
      quizzes: [
        {
          q: '۱. کدام گزینه از نظر املا و جایگاه فعل درست است؟',
          options: [
            'Ich hoffe, das du bald kommst.',
            'Ich hoffe, dass du kommst bald.',
            'Ich hoffe, dass du bald kommst.'
          ],
          correct: 2,
          explain: 'حرف ربط «که» با دو s نوشته می‌شود (dass) و فعل صرف‌شده (kommst) به آخر جمله می‌رود.'
        },
        {
          q: '۲. جمله «فکر می‌کنم که او وقت ندارد» کدام است؟',
          options: [
            'Ich denke, dass er hat keine Zeit.',
            'Ich denke, dass er keine Zeit hat.',
            'Ich denke, dass hat er keine Zeit.'
          ],
          correct: 1,
          explain: 'در جمله پیرو با dass، فعل hat دقیقاً آخرین کلمه جمله است.'
        },
        {
          q: '۳. کدام جمله برای پایان ایمیل رسمی آزمون صحیح‌تر است؟',
          options: [
            'Ich freue mich, dass Sie mir helfen können.',
            'Ich freue mich, dass Sie können mir helfen.',
            'Ich freue mich, dass können Sie mir helfen.'
          ],
          correct: 0,
          explain: 'فعل مودالِ صرف‌شده (können) پس از مصدر (helfen) در آخرین جایگاه قرار می‌گیرد.'
        }
      ],
      checkpoint: [
        'با «Ich finde, dass...» نظرت را درباره دورکاری (Homeoffice) بگو.',
        'با «Ich hoffe, dass...» بگو امیدوارم آزمون را با نمره خوب قبول شوم.',
        'جمله «Der Arzt sagt: Ich muss im Bett bleiben» را با dass بازنویسی کن.'
      ]
    },
    {
      id: 'wenn',
      shortLabel: '۳. wenn (اگر)',
      kicker: 'بخش ۳ از ۵ • شرط و قانون Verb-Komma-Verb',
      title: 'جملات شرطی و زمانی با wenn (اگر / هر وقت)',
      desc: 'یادگیری ساختار اگر/هر وقت و قانون طلایی «فعل، کاما، فعل» که در تمام جملات پیرو (weil, wenn, obwohl) کاربرد دارد.',
      callout: {
        tone: 'teal',
        title: 'قانون طلایی «فعل، کاما، فعل» (Verb, Verb) وقتی wenn اول جمله بیاید',
        html: 'اگر جمله پیرو را در <strong>ابتدای جمله</strong> بیاوری، کلِ جمله پیرو نقش «جایگاه ۱» را می‌گیرد؛ بنابراین بلافاصله بعد از کاما، جمله دوم باید مستقیم با <strong>فعل</strong> شروع شود!<br>مثال: <span class="de-inline">Wenn ich Zeit habe, lerne ich Deutsch.</span>'
      },
      formulas: [
        {
          caption: 'حالت الف: wenn وسط جمله (ساده)',
          slots: [
            { pos: 'جمله پایه', val: 'Ich rufe dich an,' },
            { pos: 'حرف ربط', val: 'wenn', cls: 'conj-slot' },
            { pos: 'فاعل + بقیه', val: 'ich fertig' },
            { pos: 'فعل در انتها', val: 'bin.', cls: 'end-slot' }
          ]
        },
        {
          caption: 'حالت ب: wenn اول جمله (قانون فعل، کاما، فعل!)',
          slots: [
            { pos: 'شروع با wenn', val: 'Wenn ich Zeit', cls: 'conj-slot' },
            { pos: 'فعلِ اول + کاما', val: 'habe,', cls: 'end-slot' },
            { pos: 'فعلِ دوم (بلافاصله!)', val: 'lerne', cls: 'verb-slot' },
            { pos: 'فاعل + بقیه', val: 'ich Deutsch.' }
          ]
        }
      ],
      cardTables: [],
      examples: [
        {
          de: 'Ich bin sehr glücklich, wenn mein Code ohne Fehler läuft.',
          literal: 'من هستم خیلی خوشحال، وقتی مالِ‌من کد بدون خطا اجرا می‌شود.',
          fa: 'وقتی کدم بدون خطا اجرا می‌شود خیلی خوشحالم.',
          pron: 'ایش بین زِر گلوکلیش، وِن ماین کود اونه فِلر لویفت.',
          tag: 'کاربرد IT'
        },
        {
          de: 'Wenn ich die B1-Prüfung bestehe, bewerbe ich mich sofort um eine Ausbildung.',
          literal: 'اگر من آن آزمون B1 را قبول شوم، درخواست می‌دهم من خودم را فوراً برای یک آوسبیلدونگ.',
          fa: 'اگر آزمون B1 را قبول شوم، فوراً برای آوسبیلدونگ اپلای می‌کنم (bestehe, bewerbe).',
          pron: 'وِن ایش دی بِ‌آینس‌پروفونگ بِشتِئه، بِوِربه ایش میش زوفورت اوم آینه آوسبیلدونگ.',
          tag: 'Verb, Verb'
        },
        {
          de: 'Wenn Sie noch Fragen haben, können Sie mich jederzeit anrufen.',
          literal: 'اگر شما هنوز سؤال‌ها دارید، می‌توانید شما به من هر زمانی زنگ زدن.',
          fa: 'اگر هنوز سؤالی دارید، می‌توانید هر زمان با من تماس بگیرید (عالی برای پایان ایمیل رسمی).',
          pron: 'وِن زی نُخ فراگن هابن، کُنن زی میش یِدر‌تسایت آن‌روفن.',
          tag: 'رسمی (Sie)'
        },
        {
          de: 'Wenn du Zeit hast, können wir zusammen für den Test lernen.',
          literal: 'اگر تو وقت داری، می‌توانیم ما با هم برای آن آزمون درس خواندن.',
          fa: 'اگر وقت داری، می‌توانیم با هم برای امتحان درس بخوانیم.',
          pron: 'وِن دو تسایت هاست، کُنن ویر تسوزامن فور دِن تِست لِرنن.',
          tag: 'غیررسمی (du)'
        },
        {
          de: 'Wenn es morgen regnet, fahre ich mit der U-Bahn zur Arbeit.',
          literal: 'اگر آن فردا ببارد، می‌روم من با آن مترو به کار.',
          fa: 'اگر فردا باران ببارد، با مترو سر کار می‌روم.',
          pron: 'وِن اِس مورگن رِگنت، فاره ایش میت دِر اوبان تسور آربایت.',
          tag: 'روزمره'
        }
      ],
      quizzes: [
        {
          q: '۱. جمله را با قانون «فعل، کاما، فعل» کامل کنید: Wenn ich Zeit habe, ___',
          options: [
            'ich besuche meine Freunde.',
            'besuche ich meine Freunde.',
            'meine Freunde besuche ich.'
          ],
          correct: 1,
          explain: 'وقتی جمله پیرو (Wenn...) اول می‌آید، جمله اصلی بلافاصله پس از کاما باید با فعل (besuche) شروع شود.'
        },
        {
          q: '۲. کدام جمله برای پایان یک ایمیل رسمی کاملاً بی‌نقص است؟',
          options: [
            'Wenn Sie Fragen haben, Sie können mir schreiben.',
            'Wenn Sie haben Fragen, können Sie mir schreiben.',
            'Wenn Sie Fragen haben, können Sie mir schreiben.'
          ],
          correct: 2,
          explain: 'در جمله اول فعل آخر می‌آید (haben) و بلافاصله بعد از کاما فعل جمله دوم (können) قرار می‌گیرد.'
        },
        {
          q: '۳. اگر wenn وسط جمله باشد کدام ترتیب درست است؟',
          options: [
            'Ich komme zur Party, wenn ich keine Arbeit habe.',
            'Ich komme zur Party, wenn habe ich keine Arbeit.',
            'Komme ich zur Party, wenn ich keine Arbeit habe.'
          ],
          correct: 0,
          explain: 'جمله اول عادی است و در جمله دوم بعد از wenn، فعل (habe) به آخر جمله می‌رود.'
        }
      ],
      checkpoint: [
        'یک جمله با wenn در ابتدای جمله بساز و حواست به Verb, Verb باشد.',
        'جمله رسمی «اگر سؤالی دارید به من ایمیل بزنید» را بدون نگاه کردن بگو.',
        'تفاوت wenn در وسط جمله و اول جمله را با صدای بلند توضیح بده.'
      ]
    },
    {
      id: 'obwohl',
      shortLabel: '۴. obwohl (با وجود)',
      kicker: 'بخش ۴ از ۵ • تضاد و امتیاز (Konzessivsatz)',
      title: 'حرف ربط obwohl (با وجود اینکه / هرچند) — کلید نمره بالا در B1',
      desc: 'بیان تضاد بین دو اتفاق (مثلاً: با وجود اینکه خسته‌ام، درس می‌خوانم). دقیقاً مانند weil و wenn فعل را به آخر جمله می‌فرستد.',
      callout: {
        tone: 'warn',
        title: 'تفاوت ساختاری obwohl با aber',
        html: '• <span class="de-inline">aber</span> (اما): جایگاه صفر دارد و ترتیب جمله را عوض نمی‌کند ← <span class="de-inline">Ich bin müde, aber ich lerne weiter.</span><br>• <span class="de-inline">obwohl</span> (با وجود اینکه): جمله پیرو می‌سازد و فعل را می‌فرستد آخر ← <span class="de-inline">Ich lerne weiter, obwohl ich müde bin.</span>'
      },
      formulas: [
        {
          caption: 'الگوی obwohl در اول جمله (قانون Verb, Verb)',
          slots: [
            { pos: 'شروع با obwohl', val: 'Obwohl Deutsch schwer', cls: 'conj-slot' },
            { pos: 'فعلِ اول + کاما', val: 'ist,', cls: 'end-slot' },
            { pos: 'فعلِ دوم (بلافاصله)', val: 'macht', cls: 'verb-slot' },
            { pos: 'بقیه جمله', val: 'es mir Spaß.' }
          ]
        }
      ],
      cardTables: [],
      examples: [
        {
          de: 'Ich lerne jeden Abend weiter, obwohl ich nach der Arbeit sehr müde bin.',
          literal: 'من می‌خوانم هر شب ادامه، با وجود اینکه من بعد از کار خیلی خسته هستم.',
          fa: 'هر شب به درس خواندن ادامه می‌دهم، با وجود اینکه بعد از کار خیلی خسته‌ام.',
          pron: 'ایش لِرنه یِدن آبنت وایتر، اُپ‌وُول ایش ناخ دِر آربایت زِر موده بین.',
          tag: 'انگیزه مطالعه'
        },
        {
          de: 'Obwohl Deutsch am Anfang schwer ist, macht mir das Lernen Spaß.',
          literal: 'با وجود اینکه آلمانی در ابتدا سخت است، می‌دهد به من آن یادگیری لذت.',
          fa: 'با وجود اینکه آلمانی در ابتدا سخت است، یادگیری‌اش برایم لذت‌بخش است (ist, macht).',
          pron: 'اُپ‌وول دویچ آم آنفانگ شْوِر ایست، ماخت میر داس لِرنن شپاس.',
          tag: 'Verb, Verb'
        },
        {
          de: 'Er geht heute ins Büro, obwohl er starke Kopfschmerzen hat.',
          literal: 'او می‌رود امروز به دفتر، با وجود اینکه او شدید سردردها دارد.',
          fa: 'با اینکه سردرد شدیدی دارد، امروز به دفتر می‌رود.',
          pron: 'اِر گِت هویته اینس بورو، اُپ‌وول اِر شتارکه کُپف‌شمِرتسن هات.',
          tag: 'روزمره'
        },
        {
          de: 'Obwohl ich erst seit drei Monaten lerne, kann ich schon viele Texte verstehen.',
          literal: 'با وجود اینکه من تازه از سه ماه‌ها می‌خوانم، می‌توانم من همین الان خیلی متن‌ها را فهمیدن.',
          fa: 'با وجود اینکه تازه سه ماه است می‌خوانم، همین الان می‌توانم متن‌های زیادی را بفهمم.',
          pron: 'اُپ‌وول ایش اِرست زایت درای موناتن لِرنه، کان ایش شون فیله تِکسته فِرشتِئن.',
          tag: 'مصاحبه / ÖSD'
        },
        {
          de: 'Wir haben das Problem gelöst, obwohl wir sehr wenig Zeit hatten.',
          literal: 'ما داریم آن مشکل را حل‌کرده، با وجود اینکه ما خیلی کم وقت داشتیم.',
          fa: 'مشکل را حل کردیم، با وجود اینکه خیلی کم وقت داشتیم.',
          pron: 'ویر هابن داس پروبلم گِلُست، اُپ‌وُول ویر زِر وِنیش تسایت هاتن.',
          tag: 'محیط کار IT'
        }
      ],
      quizzes: [
        {
          q: '۱. کدام جمله با «obwohl» از نظر جایگاه فعل صحیح است؟',
          options: [
            'Ich gehe spazieren, obwohl es regnet.',
            'Ich gehe spazieren, obwohl regnet es.',
            'Obwohl es regnet, ich gehe spazieren.'
          ],
          correct: 0,
          explain: 'در گزینه اول فعل regnet آخر جمله پیرو آمده؛ گزینه سوم چون obwohl اول آمده باید با فعل (gehe ich) ادامه می‌یافت.'
        },
        {
          q: '۲. کامل کنید: Obwohl das Handy sehr teuer war, ___',
          options: [
            'ich habe es gekauft.',
            'habe ich es gekauft.',
            'es habe ich gekauft.'
          ],
          correct: 1,
          explain: 'بعد از کاما در ساختار Obwohl اول جمله، بلافاصله فعل کمکی جمله اصلی (habe) می‌آید.'
        },
        {
          q: '۳. کدام حرف ربط فعل را به انتهای جمله می‌فرستد؟',
          options: ['aber', 'denn', 'obwohl'],
          correct: 2,
          explain: 'فقط obwohl جمله پیرو می‌سازد و فعل را به انتهای جمله می‌برد؛ aber و denn جایگاه صفر دارند.'
        }
      ],
      checkpoint: [
        'یک جمله درباره خودت بساز که در آن از «obwohl» وسط جمله استفاده شده باشد.',
        'همان جمله را طوری برگردان که با «Obwohl» شروع شود (فعل، کاما، فعل).',
        'تفاوت جایگاه فعل بعد از aber و obwohl را در دو جمله کوتاه مقایسه کن.'
      ]
    },
    {
      id: 'modals_past',
      shortLabel: '۵. مودال گذشته',
      kicker: 'بخش ۵ از ۵ • Präteritum der Modalverben',
      title: 'افعال مودال در گذشته (konnte, musste, wollte, durfte, sollte)',
      desc: 'در آلمانی، مثل haben/sein، برای گذشته افعال مودال تقریباً همیشه از Präteritum (تک‌کلمه‌ای) استفاده می‌کنیم نه Perfekt!',
      callout: {
        tone: 'gold',
        title: 'دو قانون طلایی برای حفظ کردن کل جدول در ۲ دقیقه!',
        html: '۱. <strong>حذف کامل اوملائوت:</strong> در گذشته هیچ‌کدام از افعال مودال اوملائوت ندارند (<span class="de-inline">können → konnte</span>، <span class="de-inline">müssen → musste</span>، <span class="de-inline">dürfen → durfte</span>).<br>۲. <strong>شباهت ich و er/sie/es:</strong> اول‌شخص و سوم‌شخص مفرد دقیقاً یک شکل دارند و همه با <span class="de-inline">-te</span> تمام می‌شوند.'
      },
      formulas: [
        {
          caption: 'الگوی جمله خبری با مودال گذشته (مصدر در انتها)',
          slots: [
            { pos: 'جایگاه ۱', val: 'Gestern' },
            { pos: 'جایگاه ۲ (مودال گذشته)', val: 'musste', cls: 'verb-slot' },
            { pos: 'فاعل + بقیه', val: 'ich lange im Büro' },
            { pos: 'انتهای جمله (مصدر)', val: 'arbeiten.', cls: 'end-slot' }
          ]
        },
        {
          caption: 'ترکیب طلایی A2/B1: مودال گذشته + weil!',
          slots: [
            { pos: 'جمله اول', val: 'Ich konnte nicht kommen,' },
            { pos: 'حرف ربط', val: 'weil', cls: 'conj-slot' },
            { pos: 'فاعل + مصدر', val: 'ich arbeiten' },
            { pos: 'مودال گذشته در آخر!', val: 'musste.', cls: 'end-slot' }
          ]
        }
      ],
      cardTables: [
        {
          accTitle: 'صرف ۵ فعل مودال در گذشته (Präteritum) با پخش صدا',
          open: true,
          cards: [
            {
              title: 'können → konnte (توانستم)',
              note: 'بدون ö — فقط o',
              cells: [
                { label: 'ich / er,sie,es', val: 'konnte', speak: 'Ich konnte nicht kommen.' },
                { label: 'du', val: 'konntest', speak: 'Konntest du das lösen?' },
                { label: 'wir / Sie', val: 'konnten', speak: 'Wir konnten gut schlafen.' }
              ]
            },
            {
              title: 'müssen → musste (مجبور شدم)',
              note: 'بدون ü — فقط u',
              cells: [
                { label: 'ich / er,sie,es', val: 'musste', speak: 'Ich musste lange arbeiten.' },
                { label: 'du', val: 'musstest', speak: 'Musstest du warten?' },
                { label: 'wir / Sie', val: 'mussten', speak: 'Wir mussten umsteigen.' }
              ]
            },
            {
              title: 'wollen → wollte (می‌خواستم)',
              note: 'پایانه -te',
              cells: [
                { label: 'ich / er,sie,es', val: 'wollte', speak: 'Ich wollte Arzt werden.' },
                { label: 'du', val: 'wolltest', speak: 'Wolltest du anrufen?' },
                { label: 'wir / Sie', val: 'wollten', speak: 'Wollten Sie etwas fragen?' }
              ]
            },
            {
              title: 'dürfen → durfte | sollen → sollte',
              note: 'اجازه داشتم / قرار بود',
              cells: [
                { label: 'ich / er (dürfen)', val: 'durfte', speak: 'Ich durfte nicht parken.' },
                { label: 'wir / Sie (dürfen)', val: 'durften', speak: 'Wir durften keine Handys benutzen.' },
                { label: 'ich / er (sollen)', val: 'sollte', speak: 'Ich sollte eine E-Mail schreiben.' }
              ]
            }
          ]
        }
      ],
      examples: [
        {
          de: 'Gestern konnte ich nicht zum Kurs kommen, weil ich arbeiten musste.',
          literal: 'دیروز نتوانستم من به کلاس آمدن، چون من کار کردن مجبور شدم.',
          fa: 'دیروز نتوانستم به کلاس بیایم، چون مجبور شدم کار کنم (ترکیب طلایی A2!).',
          pron: 'گِسترن کُنته ایش نیشت تسوم کورس کُمن، وایل ایش آربایتن موسته.',
          tag: 'آزمون ÖSD'
        },
        {
          de: 'Früher wollte ich Arzt werden, aber heute arbeite ich in der IT.',
          literal: 'قبلاً می‌خواستم من پزشک شدن، اما امروز کار می‌کنم من در آن IT.',
          fa: 'قبلاً می‌خواستم پزشک شوم، اما امروز در حوزه IT کار می‌کنم.',
          pron: 'فروئر وُلته ایش آرتست وِردن، آبر هویته آربایته ایش این دِر آی‌تی.',
          tag: 'مصاحبه'
        },
        {
          de: 'In der Schule durften wir unsere Handys nicht benutzen.',
          literal: 'در آن مدرسه اجازه داشتیم ما مالِ‌ما موبایل‌ها را نه استفاده کردن.',
          fa: 'در مدرسه اجازه نداشتیم از موبایل‌هایمان استفاده کنیم.',
          pron: 'این دِر شوله دورفتن ویر اونزره هَندیز نیشت بِنوتسن.',
          tag: 'durften'
        },
        {
          de: 'Ich sollte gestern eine wichtige E-Mail an den Kunden schreiben.',
          literal: 'من قرار بود دیروز یک ایمیل مهم به آن مشتری نوشتن.',
          fa: 'دیروز قرار بود یک ایمیل مهم برای مشتری بنویسم.',
          pron: 'ایش زُلته گِسترن آینه ویشتیگه ایمیل آن دِن کوندن شرایبن.',
          tag: 'محیط کار'
        },
        {
          de: 'Konntest du das Problem mit dem Server lösen? — Ja, aber ich musste lange suchen.',
          literal: 'توانستی تو آن مشکل را با آن سرور حل کردن؟ — بله، اما من مجبور شدم طولانی گشتن.',
          fa: 'توانستی مشکل سرور را حل کنی؟ — بله، ولی مجبور شدم خیلی بگردم.',
          pron: 'کُنتست دو داس پروبلم میت دِم زِرور لُزن؟ — یا، آبر ایش موسته لانگه زوخن.',
          tag: 'غیررسمی (du)'
        },
        {
          de: 'Wollten Sie den Termin auf Donnerstag verschieben?',
          literal: 'می‌خواستید شما آن قرار را به پنج‌شنبه جابه‌جا کردن؟',
          fa: 'آیا می‌خواستید قرار ملاقات را به پنج‌شنبه منتقل کنید؟',
          pron: 'وُلتن زی دِن ترمین آوف دُنِرستاگ فِرشیبن؟',
          tag: 'رسمی (Sie)'
        }
      ],
      quizzes: [
        {
          q: '۱. شکل صحیح گذشته (Präteritum) فعل «müssen» برای ضمیر «ich» کدام است؟',
          options: ['ich müssten', 'ich musste', 'ich müssete'],
          correct: 1,
          explain: 'در Präteritum افعال مودال، اوملائوت کاملاً حذف می‌شود: müssen → ich musste.'
        },
        {
          q: '۲. کدام جمله برای «دیروز نتوانستم بخوابم» صحیح است؟',
          options: [
            'Gestern ich konnte nicht schlafen.',
            'Gestern konnte ich nicht schlafen.',
            'Gestern konnte ich nicht geschlafen.'
          ],
          correct: 1,
          explain: 'چون Gestern جایگاه ۱ است، فعل (konnte) جایگاه ۲ می‌آید و فعل دوم همیشه به‌صورت مصدر (schlafen) در آخر قرار می‌گیرد.'
        },
        {
          q: '۳. ترکیب مودال گذشته با «weil»: ..., weil er zum Arzt ___',
          options: [
            'musste gehen.',
            'gehen musste.',
            'gegangen musste.'
          ],
          correct: 1,
          explain: 'در جمله پیرو با weil، فعل صرف‌شده (musste) آخرین کلمه است و بعد از مصدر (gehen) می‌آید.'
        }
      ],
      checkpoint: [
        'توضیح بده چرا دیروز نتوانستی بیایی (با konnte و weil ... musste).',
        'بگو در کودکی چه شغلی می‌خواستی داشته باشی (Als Kind wollte ich ... werden).',
        'یک کار که هفته پیش مجبور بودی انجام بدهی را با musste بلند بگو.'
      ]
    }
  ]
};

window.B1_PRIORITY_DATA = {
  traps: [
    'تله اول (پرش بدون پل A2): قبل از Passiv im Nebensatz یا als ob، حتماً پل A2 (weil, dass, wenn, obwohl و مودال‌های گذشته) را مسلط شو تا دچار اضافه‌بار شناختی نشوی.',
    'تله دوم (نسبت ۷۹ به ۱ گرامر و Sprechen): از ماه چهارم کنار گرامر، نمونه آزمون واقعی ÖSD/Goethe B1 (درک شنیداری، ایمیل، نظرنویسی و ارائه ۲ دقیقه‌ای) کار کن.'
  ],
  tiers: [
    {
      badge: 'دسته ۱ • حیاتی (۸۵٪ نمره آزمون)',
      topics: 'weil / da / denn • dass • wenn / falls • obwohl • Temporale Nebensätze • Indirekte Fragen • um...zu • Relativpronomen • Adjektivdeklination • Verben mit Präpositionalobjekt • Konjunktiv II • Passiv (Präsens/Präteritum) • Genitiv',
      note: 'بیش از ۸۵٪ ساختارهای Lesen، Schreiben، Sprechen و مصاحبه کاری همین‌ها هستند.'
    },
    {
      badge: 'دسته ۲ • تقویت‌کننده نمره بالا (B1+)',
      topics: 'entweder...oder / sowohl...als auch • Präpositionaladverbien (darüber, womit) • lassen • brauchen + zu • indem / sodass • Modalpartikel',
      note: 'متن و مکالمه را از حالت خشک خارج کرده و طبیعی‌تر می‌کند.'
    },
    {
      badge: 'دسته ۳ • انتها و بدون وسواس',
      topics: 'Passiv im Plusquamperfekt • als ob • Partizip II als Substantiv • Klassen der unregelmäßigen Verben • Twisters',
      note: 'آشنایی سطحی کافی است؛ روی حفظ تئوری دسته‌ها متوقف نشو و افعال پرتکرار را در جمله یاد بگیر.'
    }
  ],
  phases: [
    'هفته ۱ تا ۸ (ماه ۱ و ۲ — A1.2 + پل A2): جزوه ۷ فصلی + ماژول پل A2→B1 + ~۱۳۰۰ لغت A2 + ۲ نمونه آزمون A2.',
    'هفته ۹ تا ۱۶ (ماه ۳ و ۴ — دوره هدفمند B1): سرفصل‌های دسته ۱ و ۲ (روزی ۱ تا ۲ درس + PDF و دیکته) + ۲۵ تا ۳۰ لغت روزانه (~۲۴۰۰ لغت B1).',
    'هفته ۱۷ تا ۲۰ (ماه ۵ — شکار نمره B1): حل ۶ تا ۸ نمونه آزمون کامل ÖSD/Goethe با زمان‌بندی + قالب‌های Sprechen و تصحیح Schreiben.'
  ]
};

window.TEMPORAL_INDIRECT_DATA = {
  storageKey: 'german_a2_b1_temporal_indirect_v1',
  moduleTitle: 'زمان و سؤال غیرمستقیم (als / bevor / nachdem / ob)',
  units: [
    {
      id: 'als_wenn',
      shortLabel: '۱. als و wenn',
      kicker: 'بخش ۱ از ۵ • تفاوت طلایی گذشته',
      title: 'تفاوت als و wenn (وقتی که در گذشته vs تکرار و حال)',
      desc: 'یکی از پرتکرارترین تله‌های آزمون A2 و B1: چه زمانی برای «وقتی که» از als استفاده کنیم و چه زمانی از wenn؟',
      callout: {
        tone: 'warn',
        title: 'قاعده ۱۰۰٪ قطعی برای تشخیص als از wenn',
        html: '• <strong><span class="ltr-inline">als</span></strong> فقط و فقط برای یک اتفاق <strong>یک‌باره در گذشته</strong> (یا یک دوره تمام‌شده مثل کودکی) به کار می‌رود: <span class="ltr-inline"><strong>Als</strong> ich ein Kind war...</span><br>• <strong><span class="ltr-inline">wenn</span></strong> برای <strong>زمان حال، آینده</strong> و همچنین اتفاقات <strong>تکراری در گذشته</strong> (همراه با <span class="ltr-inline">immer</span> = هر وقت که) استفاده می‌شود.<br>• هر دو حرف ربط جمله پیرو می‌سازند: فعل به انتها می‌رود و اگر اول جمله بیایند، قانون <strong>فعل، کاما، فعل</strong> اجرا می‌شود!'
      },
      formulas: [
        {
          caption: 'یک‌بار در گذشته (als اول جمله ← قانون Verb, Verb)',
          slots: [
            { pos: 'شروع با als', val: 'Als ich 18 Jahre alt', cls: 'conj-slot' },
            { pos: 'فعلِ اول + کاما', val: 'war,', cls: 'end-slot' },
            { pos: 'فعلِ دوم (بلافاصله)', val: 'habe', cls: 'verb-slot' },
            { pos: 'فاعل + بقیه', val: 'ich mein Studium begonnen.' }
          ]
        },
        {
          caption: 'تکرار در گذشته یا زمان حال (immer wenn)',
          slots: [
            { pos: 'شروع با wenn', val: 'Immer wenn ich Zeit', cls: 'conj-slot' },
            { pos: 'فعلِ اول + کاما', val: 'hatte,', cls: 'end-slot' },
            { pos: 'فعلِ دوم', val: 'habe', cls: 'verb-slot' },
            { pos: 'فاعل + بقیه', val: 'ich Deutsch geübt.' }
          ]
        }
      ],
      cardTables: [
        {
          accTitle: 'کارت مقایسه سریع: جدول تصمیم‌گیری als در برابر wenn',
          open: true,
          cards: [
            {
              title: 'چه زمانی als؟ (یک‌بار در گذشته)',
              note: 'هرگز برای حال یا آینده استفاده نکن!',
              cells: [
                { label: 'دوره کودکی', val: 'Als ich klein war,', speak: 'Als ich klein war, hatte ich einen Hund.' },
                { label: 'اولین بار', val: 'Als ich ankam,', speak: 'Als ich in Berlin ankam, regnete es.' },
                { label: 'سن مشخص در گذشته', val: 'Als ich 20 war,', speak: 'Als ich zwanzig war, bin ich umgezogen.' }
              ]
            },
            {
              title: 'چه زمانی wenn؟ (حال، آینده یا تکرار)',
              note: 'برای تکرار در گذشته معمولاً immer wenn می‌آید',
              cells: [
                { label: 'زمان حال / عادت', val: 'Wenn ich arbeite,', speak: 'Wenn ich arbeite, trinke ich Kaffee.' },
                { label: 'آینده / شرط', val: 'Wenn es regnet,', speak: 'Wenn es morgen regnet, bleibe ich zu Hause.' },
                { label: 'تکرار در گذشته', val: 'Immer wenn ich...', speak: 'Immer wenn ich Urlaub hatte, bin ich gereist.' }
              ]
            }
          ]
        }
      ],
      examples: [
        {
          de: 'Als ich ein Kind war, wollte ich Programmierer werden.',
          literal: 'وقتی من یک کودک بودم، می‌خواستم من برنامه‌نویس شدن.',
          fa: 'وقتی بچه بودم، می‌خواستم برنامه‌نویس شوم (یک دوره تمام‌شده در گذشته ← als).',
          pron: 'آلس ایش آین کینت وار، وُلته ایش پروگرامیرر وِردن.',
          tag: 'یک‌بار گذشته',
          tagType: 'exam'
        },
        {
          de: 'Als ich meinen ersten Job bekommen habe, war ich sehr stolz.',
          literal: 'وقتی من مالِ‌من اولین شغل را گرفته دارم، بودم من خیلی مفتخر.',
          fa: 'وقتی اولین شغلم را گرفتم، خیلی افتخار می‌کردم.',
          pron: 'آلس ایش ماینن اِرستن جاب بِکُمن هابه، وار ایش زِر شتُلتس.',
          tag: 'Perfekt + als',
          tagType: 'ans'
        },
        {
          de: 'Immer wenn ich nach der Arbeit müde war, habe ich trotzdem kurz gelernt.',
          literal: 'همیشه هر وقت من بعدِ آن کار خسته بودم، دارم من بااین‌حال کوتاه خوانده.',
          fa: 'هر وقت بعد از کار خسته بودم، بااین‌حال کمی درس می‌خواندم (تکرار در گذشته ← immer wenn).',
          pron: 'ایمر وِن ایش ناخ دِر آربایت موده وار، هابه ایش ترُتسدِم کورتس گِلِرنت.',
          tag: 'تکرار گذشته',
          tagType: 'warn'
        },
        {
          de: 'Ich war sehr nervös, als das Vorstellungsgespräch begann.',
          literal: 'من بودم خیلی مضطرب، وقتی آن مصاحبه شغلی شروع شد.',
          fa: 'وقتی مصاحبه شغلی شروع شد خیلی استرس داشتم.',
          pron: 'ایش وار زِر نِروُس، آلس داس فورشتِلونگس‌گِشپرِش بِگان.',
          tag: 'مصاحبه IT',
          tagType: 'exam'
        },
        {
          de: 'Wenn ich den Vertrag bekomme, sage ich dir sofort Bescheid.',
          literal: 'وقتی من آن قرارداد را بگیرم، می‌گویم من به تو فوراً خبر.',
          fa: 'وقتی قرارداد را بگیرم، فوراً بهت خبر می‌دهم (آینده ← همیشه wenn).',
          pron: 'وِن ایش دِن فِرتراگ بِکُمه، زاگه ایش دیر زوفورت بِشایت.',
          tag: 'غیررسمی (du)',
          tagType: 'du'
        }
      ],
      quizzes: [
        {
          q: '۱. جای خالی را پر کنید: ___ ich letztes Jahr in Wien war, habe ich das Museum besucht.',
          options: ['Wenn', 'Als', 'Ob'],
          correct: 1,
          explain: 'سفر سال گذشته به وین یک اتفاق یک‌باره در گذشته است؛ پس حتماً als می‌آید.'
        },
        {
          q: '۲. کدام جمله برای عادت تکراری در گذشته درست است؟',
          options: [
            'Als ich früher krank war, blieb ich immer im Bett.',
            'Immer wenn ich früher krank war, blieb ich im Bett.',
            'Immer als ich früher krank war, blieb ich im Bett.'
          ],
          correct: 1,
          explain: 'برای اتفاقات تکراری در گذشته (با قیدهایی مثل immer / jedes Mal) از wenn استفاده می‌شود، نه als.'
        },
        {
          q: '۳. کدام جمله برای آینده صحیح است؟',
          options: [
            'Als ich morgen Zeit habe, rufe ich Sie an.',
            'Wenn ich morgen Zeit habe, rufe ich Sie an.',
            'Wenn ich morgen habe Zeit, rufe ich Sie an.'
          ],
          correct: 1,
          explain: 'برای زمان حال و آینده همیشه wenn می‌آید و فعل (habe) دقیقاً قبل از کاما در آخر جمله پیرو قرار می‌گیرد.'
        }
      ],
      checkpoint: [
        'یک خاطره یک‌باره از گذشته خودت با «Als ich ... war, ...» تعریف کن.',
        'یک عادت تکراری زمان مدرسه یا دانشگاه را با «Immer wenn ich ...» بگو.',
        'فرق دقیق als و wenn را در یک جمله کوتاه برای خودت مرور کن.'
      ]
    },
    {
      id: 'bevor_waehrend_bis',
      shortLabel: '۲. bevor/während/bis',
      kicker: 'بخش ۲ از ۵ • ترتیب و هم‌زمانی',
      title: 'جملات پیرو با bevor (قبل از)، während (در حین) و bis (تا وقتی که)',
      desc: 'بیان ترتیب کارها و هم‌زمانی در متن‌های روزمره، کاری و سؤالات شنیداری آزمون ÖSD.',
      callout: {
        tone: 'teal',
        title: 'نکته طلایی افعال جداشدنی در جمله پیرو!',
        html: '• <span class="ltr-inline"><strong>bevor</strong></span> = قبل از اینکه | <span class="ltr-inline"><strong>während</strong></span> = در حالی که / در حین اینکه | <span class="ltr-inline"><strong>bis</strong></span> = تا وقتی که.<br>• <strong>قانون مهم B1:</strong> افعال جداشدنی (مثل <span class="ltr-inline">abschicken, anfangen, aufstehen</span>) در جمله پیرو <strong>دوباره به هم می‌چسبند</strong> و یک‌تکه در آخر جمله می‌آیند! مثال: <span class="ltr-inline">..., bevor ich die E-Mail <strong>abschicke</strong>.</span> (نه schicke...ab!).'
      },
      formulas: [
        {
          caption: 'فعل جداشدنی یک‌تکه در جمله پیرو با bevor',
          slots: [
            { pos: 'حرف ربط', val: 'Bevor', cls: 'conj-slot' },
            { pos: 'فاعل + مفعول', val: 'ich die Bewerbung' },
            { pos: 'فعل جداشدنی یک‌تکه + کاما', val: 'abschicke,', cls: 'end-slot' },
            { pos: 'فعل جمله دوم', val: 'prüfe ich alles.', cls: 'verb-slot' }
          ]
        }
      ],
      cardTables: [
        {
          accTitle: 'کارت مرجع: ۳ حرف ربط زمانی پرتکرار با مثال صوتی',
          open: false,
          cards: [
            {
              title: 'معنی و کاربرد در یک نگاه',
              note: 'هر سه فعل صرف‌شده را به آخر جمله می‌فرستند',
              cells: [
                { label: 'قبل از اینکه', val: 'bevor', speak: 'Bevor ich schlafe, lese ich ein Buch.' },
                { label: 'در حین اینکه', val: 'während', speak: 'Während ich fahre, höre ich Musik.' },
                { label: 'تا وقتی که', val: 'bis', speak: 'Ich warte hier, bis du kommst.' }
              ]
            }
          ]
        }
      ],
      examples: [
        {
          de: 'Bevor ich meine Bewerbung abschicke, prüfe ich alle Dokumente noch einmal.',
          literal: 'قبل از اینکه من مالِ‌من درخواست را ارسال‌کنم، بررسی می‌کنم من همه مدارک را یک بار دیگر.',
          fa: 'قبل از اینکه درخواست کارم را بفرستم، همه مدارک را یک بار دیگر چک می‌کنم (abschicke یک‌تکه!).',
          pron: 'بِفور ایش ماینه بِوِربونگ آپ‌شیکه، پروفه ایش آله دوکومنته نُخ آین‌مال.',
          tag: 'فعل جداشدنی',
          tagType: 'warn'
        },
        {
          de: 'Ich muss noch diesen Bericht fertigstellen, bevor das Meeting beginnt.',
          literal: 'من مجبورم هنوز این گزارش را آماده کردن، قبل از اینکه آن جلسه شروع شود.',
          fa: 'باید قبل از شروع جلسه این گزارش را تمام کنم.',
          pron: 'ایش موس نُخ دیزن بِریشت فِرتیش‌شتِلن، بِفور داس میتینگ بِگینْت.',
          tag: 'محیط کار IT',
          tagType: 'ans'
        },
        {
          de: 'Während ich zur Arbeit fahre, höre ich immer deutsche Podcasts.',
          literal: 'در حین اینکه من به کار می‌روم، گوش می‌دهم من همیشه آلمانی پادکست‌ها.',
          fa: 'وقتی در مسیر رفتن به سر کار هستم، همیشه پادکست آلمانی گوش می‌دهم.',
          pron: 'وِرِنت ایش تسور آربایت فاره، هُره ایش ایمر دویچه پادکستس.',
          tag: 'هم‌زمانی',
          tagType: 'exam'
        },
        {
          de: 'Während ich Deutsch lerne, schalte ich mein Handy auf lautlos.',
          literal: 'در حین اینکه من آلمانی می‌خوانم، می‌گذارم من مالِ‌من موبایل را روی بی‌صدا.',
          fa: 'حین مطالعه آلمانی، گوشی‌ام را روی حالت بی‌صدا می‌گذارم.',
          pron: 'وِرِنت ایش دویچ لِرنه، شالته ایش ماین هَندی آوف لاوت‌لوس.',
          tag: 'روزمره',
          tagType: 'ans'
        },
        {
          de: 'Warten Sie bitte einen Moment, bis der Techniker kommt.',
          literal: 'صبر کنید شما لطفاً یک لحظه، تا وقتی که آن تکنسین بیاید.',
          fa: 'لطفاً یک لحظه صبر کنید تا تکنسین بیاید.',
          pron: 'وارتن زی بیته آینن مومِنت، بیس دِر تِشنیکر کُمت.',
          tag: 'رسمی (Sie)',
          tagType: 'sie'
        },
        {
          de: 'Ich übe jeden Tag, bis ich die Prüfung sicher bestehe.',
          literal: 'من تمرین می‌کنم هر روز، تا وقتی که من آن آزمون را مطمئن قبول شوم.',
          fa: 'هر روز تمرین می‌کنم تا در آزمون با اطمینان قبول شوم.',
          pron: 'ایش اوبه یِدن تاگ، بیس ایش دی پروفونگ زیشر بِشتِئه.',
          tag: 'آزمون ÖSD',
          tagType: 'exam'
        }
      ],
      quizzes: [
        {
          q: '۱. فعل جداشدنی «anfangen» (شروع کردن) بعد از «bevor» چگونه نوشته می‌شود؟',
          options: [
            'Bevor der Kurs fängt an, kaufe ich ein Buch.',
            'Bevor der Kurs anfängt, kaufe ich ein Buch.',
            'Bevor fängt der Kurs an, kaufe ich ein Buch.'
          ],
          correct: 1,
          explain: 'در جمله پیرو، افعال جداشدنی جدا نمی‌شوند و به‌صورت یک‌تکه (anfängt) در آخر جمله می‌آیند.'
        },
        {
          q: '۲. برای بیان دو کارِ هم‌زمان («در حین آشپزی موسیقی گوش می‌دهم») کدام حرف ربط درست است؟',
          options: ['bevor', 'während', 'bis'],
          correct: 1,
          explain: 'während یعنی «در حین اینکه / در حالی که» و هم‌زمانی دو عمل را نشان می‌دهد.'
        },
        {
          q: '۳. جای خالی را پر کنید: Bleib bitte hier, ___ der Regen aufhört.',
          options: ['bis', 'als', 'denn'],
          correct: 0,
          explain: 'bis یعنی «تا وقتی که» و نقطه پایان یک انتظار یا کار را مشخص می‌کند.'
        }
      ],
      checkpoint: [
        'بگو قبل از خوابیدن چه کاری انجام می‌دهی (با Bevor ich schlafe, ...).',
        'بگو در مسیر رفت‌وآمد به سر کار با «Während ich...» چه کار می‌کنی.',
        'یک جمله با «bis» و یک فعل جداشدنی (مثل ankommen یا aufhören) بساز.'
      ]
    },
    {
      id: 'nachdem_seitdem',
      shortLabel: '۳. nachdem/seitdem',
      kicker: 'بخش ۳ از ۵ • تقدم زمانی (B1 کلیدی)',
      title: 'جملات پیرو با nachdem (بعد از اینکه) و seitdem (از وقتی که)',
      desc: 'تسلط ساده و بدون سردرگمی روی قانون تقدم زمانی (Vorzeitigkeit) در nachdem و کاربرد seitdem برای تغییرات زندگی.',
      callout: {
        tone: 'gold',
        title: 'فرمول دوخطی و بی‌خطای nachdem (نمره طلایی B1)',
        html: 'کار داخل جمله <span class="ltr-inline"><strong>nachdem</strong></span> همیشه <strong>یک پله زودتر</strong> از جمله اصلی اتفاق افتاده است؛ پس زمانش هم یک پله عقب‌تر می‌رود:<br>۱. اگر جمله اصلی <strong>حال (Präsens)</strong> است ← جمله <span class="ltr-inline">nachdem</span> می‌شود <strong>Perfekt</strong> (<span class="ltr-inline">habe/bin + Partizip II</span>).<br>۲. اگر جمله اصلی <strong>گذشته (Perfekt/Präteritum)</strong> است ← جمله <span class="ltr-inline">nachdem</span> می‌شود <strong>Plusquamperfekt</strong> (<span class="ltr-inline">hatte/war + Partizip II</span>).'
      },
      formulas: [
        {
          caption: 'جفت زمانی ۱: Perfekt (در nachdem) → زمان حال (در جمله اصلی)',
          slots: [
            { pos: 'شروع با nachdem', val: 'Nachdem ich gegessen', cls: 'conj-slot' },
            { pos: 'habe / bin + کاما', val: 'habe,', cls: 'end-slot' },
            { pos: 'فعل حال (جمله اصلی)', val: 'lerne', cls: 'verb-slot' },
            { pos: 'بقیه جمله', val: 'ich weiter.' }
          ]
        },
        {
          caption: 'جفت زمانی ۲: Plusquamperfekt (hatte/war) → گذشته (Perfekt/Präteritum)',
          slots: [
            { pos: 'شروع با nachdem', val: 'Nachdem ich studiert', cls: 'conj-slot' },
            { pos: 'hatte / war + کاما', val: 'hatte,', cls: 'end-slot' },
            { pos: 'فعل گذشته', val: 'habe / fand', cls: 'verb-slot' },
            { pos: 'بقیه جمله', val: 'ich einen Job.' }
          ]
        }
      ],
      cardTables: [
        {
          accTitle: 'کارت مرجع: جدول جفت‌سازی زمان‌ها در nachdem و seitdem',
          open: false,
          cards: [
            {
              title: 'قانون جفت‌زمانی nachdem',
              note: 'هیچ‌وقت هر دو طرف را یک زمان نگذار!',
              cells: [
                { label: 'جمله اصلی: حال', val: 'nachdem → Perfekt', speak: 'Nachdem ich gearbeitet habe, mache ich Sport.' },
                { label: 'جمله اصلی: گذشته', val: 'nachdem → hatte/war', speak: 'Nachdem ich fertig war, bin ich gegangen.' }
              ]
            },
            {
              title: 'قانون seitdem (از وقتی که... تا الان)',
              note: 'معمولاً هر دو طرف زمان حال هستند',
              cells: [
                { label: 'تغییر ادامه‌دار', val: 'seitdem + Präsens', speak: 'Seitdem ich täglich übe, spreche ich besser.' },
                { label: 'اتفاق شروع‌کننده', val: 'seitdem + Perfekt', speak: 'Seitdem er umgezogen ist, sehen wir ihn selten.' }
              ]
            }
          ]
        }
      ],
      examples: [
        {
          de: 'Nachdem ich die Arbeit beendet habe, gehe ich ins Fitnessstudio.',
          literal: 'بعد از اینکه من آن کار را تمام‌کرده دارم، می‌روم من به باشگاه.',
          fa: 'بعد از اینکه کار را تمام کردم، به باشگاه می‌روم (Perfekt → زمان حال).',
          pron: 'ناخ‌دِم ایش دی آربایت بِ‌اِندِت هابه، گِئه ایش اینس فیتنِس‌شتودیو.',
          tag: 'Perfekt → حال',
          tagType: 'ans'
        },
        {
          de: 'Nachdem du den Vertrag unterschrieben hast, kannst du sofort anfangen.',
          literal: 'بعد از اینکه تو آن قرارداد را امضاکرده داری، می‌توانی تو فوراً شروع کردن.',
          fa: 'بعد از اینکه قرارداد را امضا کردی، می‌توانی فوراً شروع کنی.',
          pron: 'ناخ‌دِم دو دِن فِرتراگ اونتراشریبن هاست، کانست دو زوفورت آن‌فانگن.',
          tag: 'غیررسمی (du)',
          tagType: 'du'
        },
        {
          de: 'Nachdem ich mein Studium abgeschlossen hatte, habe ich als Entwickler gearbeitet.',
          literal: 'بعد از اینکه من مالِ‌من تحصیل را تمام‌کرده داشتم، دارم من به‌عنوان توسعه‌دهنده کارکرده.',
          fa: 'بعد از اینکه تحصیلم را تمام کردم، به‌عنوان برنامه‌نویس کار کردم (Plusquamperfekt → Perfekt).',
          pron: 'ناخ‌دِم ایش ماین اشتودیوم آپ‌گِشلُسن هاته، هابه ایش آلس اِنت‌ویکلر گِ‌آربایتت.',
          tag: 'تقدم زمانی B1',
          tagType: 'exam'
        },
        {
          de: 'Nachdem er in Berlin angekommen war, hat er mich sofort angerufen.',
          literal: 'بعد از اینکه او در برلین رسیده بود، دارد او به من فوراً زنگ‌زده.',
          fa: 'بعد از اینکه به برلین رسید، فوراً به من زنگ زد (فعل حرکتی در Plusquamperfekt ← war).',
          pron: 'ناخ‌دِم اِر این برلین آن‌گِکُمن وار، هات اِر میش زوفورت آن‌گِروفن.',
          tag: 'war + Partizip II',
          tagType: 'warn'
        },
        {
          de: 'Seitdem ich täglich neunzig Minuten lerne, verstehe ich viel mehr.',
          literal: 'از وقتی که من روزانه نود دقیقه می‌خوانم، می‌فهمم من خیلی بیشتر.',
          fa: 'از وقتی روزی ۹۰ دقیقه می‌خوانم، خیلی بیشتر متوجه می‌شوم.',
          pron: 'زایت‌دِم ایش تِگلیش نوین‌تسیش مینوتن لِرنه، فِرشتِئه ایش فیل مِر.',
          tag: 'seitdem',
          tagType: 'exam'
        }
      ],
      quizzes: [
        {
          q: '۱. جمله اصلی در زمان حال است؛ کدام گزینه برای «nachdem» صحیح است؟ Nachdem ich gefrühstückt ___, fahre ich los.',
          options: ['hatte', 'habe', 'bin'],
          correct: 1,
          explain: 'چون جمله اصلی در زمان حال است (fahre)، جمله nachdem باید در Perfekt باشد (gefrühstückt habe).'
        },
        {
          q: '۲. جمله اصلی در زمان گذشته است؛ جای خالی را پر کنید: Nachdem wir den Film gesehen ___, gingen wir essen.',
          options: ['haben', 'hatten', 'waren'],
          correct: 1,
          explain: 'وقتی جمله اصلی گذشته است (gingen)، جمله nachdem باید یک پله عقب‌تر یعنی Plusquamperfekt (hatten) باشد.'
        },
        {
          q: '۳. کدام جمله برای «از وقتی در آلمان زندگی می‌کند، آلمانی‌اش خیلی بهتر شده» درست است؟',
          options: [
            'Seitdem er in Deutschland lebt, ist sein Deutsch viel besser.',
            'Nachdem er in Deutschland lebt, ist sein Deutsch viel besser.',
            'Seitdem lebt er in Deutschland, ist sein Deutsch viel besser.'
          ],
          correct: 0,
          explain: 'seitdem شروع یک وضعیت ادامه‌دار تا الان را بیان می‌کند و فعل (lebt) را به انتهای جمله پیرو می‌فرستد.'
        }
      ],
      checkpoint: [
        'با «Nachdem ich ... habe, ...» بگو بعد از تمام کردن کار روزانه چه می‌کنی.',
        'یک مرحله از رزومه یا زندگی گذشته‌ات را با «Nachdem ich ... hatte, habe ich ...» بگو.',
        'با «Seitdem ich Deutsch lerne, ...» یک تغییر مثبت در خودت را بیان کن.'
      ]
    },
    {
      id: 'indirekt_ob',
      shortLabel: '۴. ob (آیا)',
      kicker: 'بخش ۴ از ۵ • سؤالات غیرمستقیم بله/خیر',
      title: 'سؤالات غیرمستقیم با ob (آیا) — ضروری برای ایمیل و مکالمه رسمی',
      desc: 'در آلمان پرسیدن مستقیم سؤالات از غریبه‌ها یا در ایمیل رسمی کمی خشک است؛ با «Können Sie mir sagen, ob...?» کاملاً حرفه‌ای و مؤدبانه سؤال می‌پرسی.',
      callout: {
        tone: 'teal',
        title: 'تفاوت کلیدی ob با wenn + نکته علامت سؤال (?) یا نقطه (.)',
        html: '• <strong>هرگز</strong> برای «آیا» از <span class="ltr-inline">wenn</span> استفاده نکن! (برخلاف انگلیسی که if هر دو معنی را می‌دهد). در آلمانی «آیا» همیشه <span class="ltr-inline"><strong>ob</strong></span> است.<br>• <strong>نکته نگارشی آزمون Schreiben:</strong> اگر جمله اول خودش سؤال است (<span class="ltr-inline">Können Sie mir sagen, ob...?</span>) آخرش <strong>؟</strong> بگذار. اما اگر جمله اول خبری است (<span class="ltr-inline">Ich weiß nicht, ob...</span> یا <span class="ltr-inline">Ich möchte wissen, ob...</span>) آخرش حتماً <strong>نقطه (.)</strong> بگذار!'
      },
      formulas: [
        {
          caption: 'تبدیل سؤال مستقیم بله/خیر به سؤال غیرمستقیم با ob',
          slots: [
            { pos: 'شروع مؤدبانه / خبری', val: 'Können Sie mir sagen,' },
            { pos: 'حرف ربط (آیا)', val: 'ob', cls: 'conj-slot' },
            { pos: 'فاعل + بقیه', val: 'der Zug heute pünktlich' },
            { pos: 'فعل در انتها', val: 'ankommt?', cls: 'end-slot' }
          ]
        }
      ],
      cardTables: [
        {
          accTitle: 'کارت مرجع: ۵ شروع آماده برای سؤالات غیرمستقیم در ÖSD',
          open: false,
          cards: [
            {
              title: 'با علامت سؤال (?) در انتها',
              note: 'عالی برای تماس تلفنی و بخش Sprechen',
              cells: [
                { label: 'می‌توانید به من بگویید...', val: 'Können Sie mir sagen, ob...?', speak: 'Können Sie mir sagen, ob der Kurs noch frei ist?' },
                { label: 'می‌شود بپرسم...', val: 'Darf ich Sie fragen, ob...?', speak: 'Darf ich Sie fragen, ob man hier zahlen kann?' },
                { label: 'آیا می‌دانید...', val: 'Wissen Sie vielleicht, ob...?', speak: 'Wissen Sie vielleicht, ob heute geöffnet ist?' }
              ]
            },
            {
              title: 'با نقطه (.) در انتها',
              note: 'عالی برای ایمیل‌های رسمی بخش Schreiben',
              cells: [
                { label: 'مایلم بدانم...', val: 'Ich möchte wissen, ob...', speak: 'Ich möchte gerne wissen, ob es freie Plätze gibt.' },
                { label: 'متأسفانه نمی‌دانم...', val: 'Ich weiß leider nicht, ob...', speak: 'Ich weiß leider nicht, ob er heute kommt.' }
              ]
            }
          ]
        }
      ],
      examples: [
        {
          de: 'Könnten Sie mir bitte mitteilen, ob meine Bewerbung angekommen ist?',
          literal: 'آیا می‌توانستید شما به من لطفاً اطلاع دادن، آیا مالِ‌من درخواست رسیده است؟',
          fa: 'ممکن است لطفاً به من اطلاع دهید آیا درخواست کارم به دستتان رسیده است؟',
          pron: 'کُنتن زی میر بیته میت‌تایلن، اُپ ماینه بِوِربونگ آن‌گِکُمن ایست؟',
          tag: 'ایمیل رسمی IT',
          tagType: 'exam'
        },
        {
          de: 'Ich möchte gerne wissen, ob es im nächsten Monat einen B1-Kurs gibt.',
          literal: 'من مایلم با میل دانستن، آیا آن در ماه آینده یک کلاس B1 وجود دارد.',
          fa: 'مایلم بدانم آیا ماه آینده کلاس B1 برگزار می‌شود (انتها نقطه دارد!).',
          pron: 'ایش مُشته گِرنه ویسن، اُپ اِس ایم نِکستن مونات آینن بِ‌آینس‌کورس گیپت.',
          tag: 'آزمون Schreiben',
          tagType: 'exam'
        },
        {
          de: 'Darf ich Sie fragen, ob man hier mit Kreditkarte bezahlen kann?',
          literal: 'اجازه دارم من از شما پرسیدن، آیا آدم اینجا با کارت اعتباری پرداخت کردن می‌تواند؟',
          fa: 'ممکن است بپرسم آیا اینجا می‌توان با کارت اعتباری پرداخت کرد؟',
          pron: 'دارف ایش زی فراگن، اُپ مان هیر میت کرِدیت‌کارته بِتسالن کان؟',
          tag: 'رسمی (Sie)',
          tagType: 'sie'
        },
        {
          de: 'Ich weiß leider nicht, ob der Zug heute pünktlich ankommt.',
          literal: 'من می‌دانم متأسفانه نه، آیا آن قطار امروز به‌موقع می‌رسد.',
          fa: 'متأسفانه نمی‌دانم آیا قطار امروز به‌موقع می‌رسد (ankommt یک‌تکه در آخر).',
          pron: 'ایش وایس لایدر نیشت، اُپ دِر تسوگ هویته پونکتلیش آن‌کُمت.',
          tag: 'فعل جداشدنی',
          tagType: 'warn'
        },
        {
          de: 'Kannst du mir sagen, ob du am Samstag Zeit hast?',
          literal: 'می‌توانی تو به من گفتن، آیا تو روز شنبه وقت داری؟',
          fa: 'می‌توانی بهم بگویی آیا شنبه وقت داری؟',
          pron: 'کانست دو میر زاگن، اُپ دو آم زامستاگ تسایت هاست؟',
          tag: 'غیررسمی (du)',
          tagType: 'du'
        }
      ],
      quizzes: [
        {
          q: '۱. تبدیل سؤال «Gibt es noch freie Zimmer?» به سؤال غیرمستقیم کدام است؟',
          options: [
            'Können Sie mir sagen, wenn es noch freie Zimmer gibt?',
            'Können Sie mir sagen, ob gibt es noch freie Zimmer?',
            'Können Sie mir sagen, ob es noch freie Zimmer gibt?'
          ],
          correct: 2,
          explain: 'برای «آیا» همیشه ob می‌آید (نه wenn) و فعل صرف‌شده (gibt) به انتهای جمله می‌رود.'
        },
        {
          q: '۲. علامت پایان جمله «Ich möchte wissen, ob der Termin morgen stattfindet___» چیست؟',
          options: ['؟ (علامت سؤال)', '. (نقطه)', '! (علامت تعجب)'],
          correct: 1,
          explain: 'چون جمله اصلی خبری است (Ich möchte wissen)، با وجود داشتن سؤال غیرمستقیم در انتها نقطه (.) می‌گذاریم.'
        },
        {
          q: '۳. کدام گزینه از نظر جایگاه فعل و فعل کمکی درست است؟',
          options: [
            'Ich frage mich, ob ich die Prüfung kann bestehen.',
            'Ich frage mich, ob ich die Prüfung bestehen kann.',
            'Ich frage mich, ob kann ich die Prüfung bestehen.'
          ],
          correct: 1,
          explain: 'در جمله پیرو با ob، فعل مودالِ صرف‌شده (kann) دقیقاً آخرین کلمه جمله است.'
        }
      ],
      checkpoint: [
        'سؤال «Ist das Büro heute geöffnet?» را با «Wissen Sie vielleicht, ob...?» غیرمستقیم کن.',
        'با «Ich möchte gerne wissen, ob...» درباره امکان دورکاری در یک شرکت بپرس.',
        'یادآوری کن: چه وقت آخر جمله ob علامت سؤال می‌گذاریم و چه وقت نقطه؟'
      ]
    },
    {
      id: 'indirekt_w',
      shortLabel: '۵. W-Fragen غیرمستقیم',
      kicker: 'بخش ۵ از ۵ • سؤالات غیرمستقیم با کلمات پرسشی',
      title: 'سؤالات غیرمستقیم با کلمات پرسشی (wann, wo, wie viel, warum, welche)',
      desc: 'وقتی سؤال مستقیم خودش کلمه پرسشی (W-Wort) دارد، دیگر ob نمی‌آوریم؛ خود همان کلمه پرسشی جای حرف ربط می‌نشیند و فعل را به آخر جمله می‌فرستد!',
      callout: {
        tone: 'warn',
        title: 'تله رایج زبان‌آموزان: ob و کلمه پرسشی را کنار هم نیاور!',
        html: '• اشتباه: <span class="ltr-inline">...sagen, <strong>ob wann</strong> der Kurs beginnt</span> ❌<br>• درست: <span class="ltr-inline">Können Sie mir sagen, <strong>wann</strong> der Kurs <strong>beginnt</strong>?</span> ✅<br>• تمام کلمات پرسشی (<span class="ltr-inline">wann, wo, woher, wie, wie viel, wie lange, warum, wer, was, welche</span>) دقیقاً مثل <span class="ltr-inline">weil</span> عمل می‌کنند و فعل را به آخرین جایگاه می‌فرستند.'
      },
      formulas: [
        {
          caption: 'تبدیل W-Frage مستقیم به غیرمستقیم (بدون ob!)',
          slots: [
            { pos: 'شروع مؤدبانه', val: 'Könnten Sie mir schreiben,' },
            { pos: 'کلمه پرسشی (جای ربط)', val: 'wie viel / wann', cls: 'conj-slot' },
            { pos: 'فاعل + بقیه', val: 'der Deutschkurs' },
            { pos: 'فعل در انتها', val: 'kostet / beginnt?', cls: 'end-slot' }
          ]
        }
      ],
      cardTables: [
        {
          accTitle: 'کارت مرجع: تبدیل مستقیم به غیرمستقیم (الگوهای ثابت آزمون ÖSD)',
          open: false,
          cards: [
            {
              title: 'سؤالات پرتکرار در نامه‌ها و مصاحبه‌ها',
              note: 'به حرکت فعل به انتهای جمله دقت کن',
              cells: [
                { label: 'Wann beginnt es?', val: '..., wann es beginnt.', speak: 'Können Sie mir sagen, wann der Kurs beginnt?' },
                { label: 'Wie viel kostet es?', val: '..., wie viel es kostet.', speak: 'Ich möchte wissen, wie viel die Prüfung kostet.' },
                { label: 'Wo befindet sich...?', val: '..., wo es sich befindet.', speak: 'Wissen Sie, wo sich das Zentrum befindet?' },
                { label: 'Wie lange dauert es?', val: '..., wie lange es dauert.', speak: 'Ich weiß nicht, wie lange die Reparatur dauert.' }
              ]
            }
          ]
        }
      ],
      examples: [
        {
          de: 'Könnten Sie mir bitte schreiben, wann der nächste Kurs anfängt und wie viel er kostet?',
          literal: 'آیا می‌توانستید شما به من لطفاً نوشتن، کِی آن کلاس بعدی شروع می‌شود و چقدر او هزینه دارد؟',
          fa: 'ممکن است لطفاً برایم بنویسید کلاس بعدی کِی شروع می‌شود و هزینه‌اش چقدر است؟',
          pron: 'کُنتن زی میر بیته شرایبن، وان دِر نِکسته کورس آن‌فِنگت اونت وی فیل اِر کُستت؟',
          tag: 'ایمیل آزمون ÖSD',
          tagType: 'exam'
        },
        {
          de: 'Ich möchte gerne wissen, welche Unterlagen ich zur Prüfung mitbringen muss.',
          literal: 'من مایلم با میل دانستن، کدام مدارک را من به آزمون همراه آوردن مجبورم.',
          fa: 'مایلم بدانم چه مدارکی باید با خودم به آزمون بیاورم.',
          pron: 'ایش مُشته گِرنه ویسن، وِلشه اونترلاگن ایش تسور پروفونگ میت‌برینگن موس.',
          tag: 'مدارک و آزمون',
          tagType: 'exam'
        },
        {
          de: 'Ich weiß nicht genau, wie lange die Reparatur dauert.',
          literal: 'من می‌دانم نه دقیق، چقدر طولانی آن تعمیر طول می‌کشد.',
          fa: 'دقیق نمی‌دانم تعمیر چقدر طول می‌کشد.',
          pron: 'ایش وایس نیشت گِناو، وی لانگه دی رِپاراتور داورت.',
          tag: 'خدمات',
          tagType: 'ans'
        },
        {
          de: 'Entschuldigen Sie, wissen Sie vielleicht, wo sich die nächste U-Bahn-Station befindet?',
          literal: 'ببخشید شما، می‌دانید شما شاید، کجا خودش را آن نزدیک‌ترین ایستگاه مترو قرار دارد؟',
          fa: 'ببخشید، شاید بدانید نزدیک‌ترین ایستگاه مترو کجا قرار دارد؟',
          pron: 'اِنتشولدیگن زی، ویسن زی فیلایشت، وو زیش دی نِکسته اوبان‌شتاتسیون بِفیندت؟',
          tag: 'رسمی (Sie)',
          tagType: 'sie'
        },
        {
          de: 'Mich interessiert, warum Sie sich für diese Ausbildung entschieden haben.',
          literal: 'مرا علاقه‌مند می‌کند، چرا شما خودتان را برای این آوسبیلدونگ تصمیم‌گرفته دارید.',
          fa: 'برایم جالب است بدانم چرا این دوره آوسبیلدونگ را انتخاب کردید (سؤال کلاسیک مصاحبه!).',
          pron: 'میش اینترِسیرت، واروم زی زیش فور دیزه آوسبیلدونگ اِنت‌شیدن هابن.',
          tag: 'مصاحبه IT',
          tagType: 'exam'
        },
        {
          de: 'Kannst du mir erklären, wie diese Funktion funktioniert?',
          literal: 'می‌توانی تو به من توضیح دادن، چطور این تابع کار می‌کند؟',
          fa: 'می‌توانی بهم توضیح بدهی این تابع چطور کار می‌کند؟',
          pron: 'کانست دو میر اِرکلِرن، وی دیزه فونکتسیون فونکتسیونیرت؟',
          tag: 'غیررسمی (du)',
          tagType: 'du'
        }
      ],
      quizzes: [
        {
          q: '۱. تبدیل صحیح «Wo wohnt er?» به سؤال غیرمستقیم کدام است؟',
          options: [
            'Ich weiß nicht, ob wo er wohnt.',
            'Ich weiß nicht, wo wohnt er.',
            'Ich weiß nicht, wo er wohnt.'
          ],
          correct: 2,
          explain: 'وقتی کلمه پرسشی (wo) داریم، ob نمی‌آوریم و خود wo فعل (wohnt) را به آخر جمله می‌فرستد.'
        },
        {
          q: '۲. کدام جمله برای پرسیدن «ساعت چند قطار حرکت می‌کند؟» صحیح است؟',
          options: [
            'Können Sie mir sagen, wann der Zug abfährt?',
            'Können Sie mir sagen, wann fährt der Zug ab?',
            'Können Sie mir sagen, wann der Zug fährt ab?'
          ],
          correct: 0,
          explain: 'در سؤال غیرمستقیم (جمله پیرو)، فعل جداشدنی abfahren یک‌تکه شده و به انتهای جمله می‌رود (abfährt).'
        },
        {
          q: '۳. جای خالی را پر کنید: Ich möchte wissen, welche Dokumente ich ___',
          options: [
            'muss schicken.',
            'schicken muss.',
            'geschickt muss.'
          ],
          correct: 1,
          explain: 'فعل مودالِ صرف‌شده (muss) پس از مصدر (schicken) در آخرین جایگاه جمله قرار می‌گیرد.'
        }
      ],
      checkpoint: [
        'دو سؤال «Wann findet die Prüfung statt?» و «Wie viel kostet sie?» را در یک جمله رسمی غیرمستقیم ترکیب کن.',
        'از یک همکار بپرس آیا می‌داند چرا سرور کار نمی‌کند (با warum در آخر جمله).',
        'با «Ich möchte gerne wissen, welche...» درباره مدارک لازم برای ثبت‌نام بپرس.'
      ]
    }
  ]
};

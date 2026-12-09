window.ROADMAP_DATA = {
  deadlines: [
    { id: 'reserve', label: 'ددلاین رزرو ÖSD B1', date: '2027-03-01', fa: 'اسفند ۱۴۰۵' },
    { id: 'exam', label: 'آزمون رسمی ÖSD B1', date: '2027-06-01', fa: 'خرداد ۱۴۰۶' },
    { id: 'ausbildung', label: 'شروع آوسبیلدونگ', date: '2027-09-01', fa: '۱ سپتامبر ۲۰۲۷' }
  ],
  month1Days: [
    { day: 1, title: 'معرفی، سلام و ضمایر فاعلی', type: 'work', lessonDay: 1 },
    { day: 2, title: 'فعل sein/haben و ساختار جمله', type: 'work', lessonDay: 2 },
    { day: 3, title: 'ملیت، زبان و عددنویسی', type: 'work', lessonDay: 3 },
    { day: 4, title: 'مشاغل، زمان و روزهای هفته', type: 'work', lessonDay: 4 },
    { day: 5, title: 'جمع‌بندی هفته + مینی‌آزمون ÖSD ۱', type: 'exam', lessonDay: 5 },
    { day: 6, title: 'آرتیکل معین و نامعین (der/die/das)', type: 'work', lessonDay: 1 },
    { day: 7, title: 'منفی‌سازی با nicht و kein', type: 'work', lessonDay: 2 },
    { day: 8, title: 'افعال باقاعده و بی‌قاعده پرکاربرد', type: 'work', lessonDay: 3 },
    { day: 9, title: 'خانواده و ضمایر ملکی (mein/dein)', type: 'work', lessonDay: 4 },
    { day: 10, title: 'مرور چانک‌ها + مینی‌آزمون ÖSD ۲', type: 'exam', lessonDay: 5 },
    { day: 11, title: 'خوراکی‌ها، خرید و حالت Akkusativ', type: 'work', lessonDay: 1 },
    { day: 12, title: 'ساعت، برنامه روزانه و افعال جداشدنی', type: 'work', lessonDay: 2 },
    { day: 13, title: 'مسیر، شهر و حمل‌ونقل', type: 'work', lessonDay: 3 },
    { day: 14, title: 'روز آف طلایی ۱: ۳ ساعت مرور + ویس ۱.۵د', type: 'off', lessonDay: 4 },
    { day: 15, title: 'ارزیابی میانی + مینی‌آزمون ÖSD ۳', type: 'exam', lessonDay: 5 },
    { day: 16, title: 'خانه، اتاق و مبلمان', type: 'work', lessonDay: 1 },
    { day: 17, title: 'افعال مُدال (können, müssen, wollen)', type: 'work', lessonDay: 2 },
    { day: 18, title: 'اوقات فراغت، سرگرمی و قرار ملاقات', type: 'work', lessonDay: 3 },
    { day: 19, title: 'حالت Dativ و حروف اضافه مکان', type: 'work', lessonDay: 4 },
    { day: 20, title: 'شبیه‌سازی Lesen/Hören + مینی‌آزمون ÖSD ۴', type: 'exam', lessonDay: 5 },
    { day: 21, title: 'سلامت، بدن و مراجعه به پزشک', type: 'work', lessonDay: 1 },
    { day: 22, title: 'آب‌وهوا، فصل‌ها و لباس', type: 'work', lessonDay: 2 },
    { day: 23, title: 'گذشته ساده (war/hatte) و Perfekt پایه', type: 'work', lessonDay: 3 },
    { day: 24, title: 'ایمیل رسمی/غیررسمی (Schreiben A1)', type: 'work', lessonDay: 4 },
    { day: 25, title: 'آزمون جامع ۴ مهارت + مینی‌آزمون ÖSD ۵', type: 'exam', lessonDay: 5 },
    { day: 26, title: 'مرور تله‌های D-A-CH و اعداد بزرگ', type: 'work', lessonDay: 1 },
    { day: 27, title: 'تثبیت ۵۵۰ لغت کلیدی A1', type: 'work', lessonDay: 2 },
    { day: 28, title: 'روز آف طلایی ۲: تست زمان‌دار کامل A1', type: 'off', lessonDay: 3 },
    { day: 29, title: 'رفع اشکال خطاهای نمره‌سوز', type: 'work', lessonDay: 4 },
    { day: 30, title: 'جشن پایان فاز A1 و آماده‌سازی A2', type: 'work', lessonDay: 5 }
  ],
  months: [
    {
      id: 'm1',
      title: 'ماه ۱ — فاز تثبیت A1',
      period: 'آذر–دی ۱۴۰۵ / Dec 26 – Jan 27',
      nightShare: '۱۰۰٪ زبان (DW Nicos Weg A1 + مینی‌اپ ۴ ماژول + ۲۰ لغت Anki)',
      offDays: 'روزهای ۱۴ و ۲۸: ۳ ساعت مرور + حل تمرین Netzwerk neu A1 + ویس ۱.۵ دقیقه‌ای + تست زمان‌دار Lesen/Hören',
      checklist: [
        { id: 'm1_c1', text: 'اتمام کامل A1 (~۵۵۰ لغت)', critical: false },
        { id: 'm1_c2', text: 'آرشیو دیجیتال اسکن پاسپورت، دیپلم، پیش‌دانشگاهی، دانشنامه و کارت پایان خدمت', critical: true }
      ]
    },
    {
      id: 'm2',
      title: 'ماه ۲ — فاز نیمه اول A2',
      period: 'دی–بهمن ۱۴۰۵ / Jan – Feb 27',
      nightShare: '۱۰۰٪ زبان (نیمه اول A2 + جمله‌سازی + ۲۰ لغت Anki + شناخت واژگان D-A-CH)',
      offDays: 'حل تمرین فصل ۱–۶ Netzwerk neu A2 + ویس ۲ دقیقه‌ای',
      checklist: [
        { id: 'm2_c1', text: 'اتمام ۵۰٪ A2', critical: false },
        { id: 'm2_c2', text: 'رصد تقویم مراکز رسمی آزمون ÖSD در ایران', critical: true }
      ]
    },
    {
      id: 'm3',
      title: 'ماه ۳ — فاز اتمام A2 + استارت فنی',
      period: 'بهمن–اسفند ۱۴۰۵ / Feb – Mar 27',
      nightShare: '۷۵ دقیقه نیمه دوم A2 + از نیمه ماه ۱۵ دقیقه کدنویسی دستی بدون AI (مبانی پایتون/جاوا)',
      offDays: '۲ ساعت جمع‌بندی و نمونه آزمون A2 + ۱ ساعت تمرین دستی حلقه/شرط/تابع روی کاغذ',
      checklist: [
        { id: 'm3_c1', text: 'اتمام کامل A2', critical: false },
        { id: 'm3_c2', text: 'خط قرمز مطلق: رزرو قطعی نوبت آزمون ÖSD B1 برای اردیبهشت/خرداد ۱۴۰۶', critical: true }
      ]
    },
    {
      id: 'm4',
      title: 'ماه ۴ — فاز نیمه اول B1',
      period: 'اسفند ۱۴۰۵–فروردین ۱۴۰۶ / Mar – Apr 27',
      nightShare: '۷۵ دقیقه نیمه اول B1 (تمرکز روی ماژول‌های ۴گانه ÖSD) + ۱۵ دقیقه کدنویسی دستی و مبانی SQL',
      offDays: '۱.۵ ساعت کتاب Netzwerk neu B1 + ۱.۵ ساعت مبانی شبکه (Network+) و لینوکس پایه',
      checklist: [
        { id: 'm4_c1', text: 'اتمام ۵۰٪ B1', critical: false },
        { id: 'm4_c2', text: 'تسلط پایه روی کوئری‌های SQL و کد ساده بدون AI', critical: false }
      ]
    },
    {
      id: 'm5',
      title: 'ماه ۵ — فاز اتمام B1 + موج اول اپلای',
      period: 'فروردین–اردیبهشت ۱۴۰۶ / Apr – May 27',
      nightShare: '۷۰ دقیقه نیمه دوم B1 و شبیه‌سازی ÖSD + ۲۰ دقیقه تکمیل ۲ پروژه کوچک و ۱۰۰٪ قابل توضیح در GitHub',
      offDays: '۲ ساعت شبیه‌سازی کامل ۴ ماژول ÖSD B1 با زمان‌سنج + ۱ ساعت نهایی‌سازی Lebenslauf و Anschreiben',
      checklist: [
        { id: 'm5_c1', text: 'اتمام کامل B1', critical: false },
        { id: 'm5_c2', text: 'ارسال موج اول رزومه به شرکت‌های سپتامبر ۲۰۲۷ (N3, Kjellberg و شرق آلمان) با ذکر تاریخ آزمون', critical: true }
      ]
    },
    {
      id: 'm6',
      title: 'ماه ۶ — فاز آزمون ÖSD B1 و مصاحبه‌ها',
      period: 'اردیبهشت–خرداد ۱۴۰۶ / May – Jun 27',
      nightShare: '۶۰ دقیقه حل تست‌های ÖSD B1 و تمرین مصاحبه شفاهی به آلمانی + ۳۰ دقیقه پیگیری ایمیل‌ها و اپلای Restplätze',
      offDays: '۳ ساعت شبیه‌سازی مصاحبه HR و فنی در اتاق ممتحن + پیگیری فرصت‌های خالی شرق آلمان',
      checklist: [
        { id: 'm6_c1', text: 'شرکت و قبولی در آزمون ÖSD B1 (حداقل ۶۰٪ در هر ۴ ماژول)', critical: true },
        { id: 'm6_c2', text: 'دریافت دعوت به مصاحبه آنلاین', critical: false }
      ]
    },
    {
      id: 'm7',
      title: 'ماه ۷ — فاز قرارداد و مسیر سریع ویزا',
      period: 'خرداد–تیر ۱۴۰۶ / Jun – Jul 27',
      nightShare: '۶۰ دقیقه تمرین مصاحبه و شروع واژگان B2 + ۳۰ دقیقه انجام مصاحبه‌ها و مکاتبه با کارفرما',
      offDays: 'آماده‌سازی اصل مدارک، گواهی کار (در صورت نیاز) و هماهنگی دارالترجمه',
      checklist: [
        { id: 'm7_c1', text: 'امضای قرارداد (Ausbildungsvertrag)', critical: true },
        { id: 'm7_c2', text: 'خط قرمز مطلق: درخواست فوری Vorabzustimmung (§ 81a) از کارفرما برای ویزای تسریع‌شده', critical: true }
      ]
    },
    {
      id: 'm8',
      title: 'ماه ۸ — فاز سفارت و ویزا',
      period: 'تیر–مرداد ۱۴۰۶ / Jul – Aug 27',
      nightShare: '۶۰ دقیقه مکالمه روزمره و تمرین دفاع منطقی در مصاحبه سفارت + ۳۰ دقیقه کارهای اداری ویزا',
      offDays: 'چک‌لیست نهایی مدارک ترجمه و لگالایز (دادگستری/خارجه) و بیمه مسافرتی',
      checklist: [
        { id: 'm8_c1', text: 'تکمیل ترجمه رسمی و تأییدات', critical: false },
        { id: 'm8_c2', text: 'ثبت پرونده و حضور در مصاحبه سفارت آلمان در تهران', critical: true }
      ]
    },
    {
      id: 'm9',
      title: 'ماه ۹ — فاز استقرار و پرواز',
      period: 'مرداد–شهریور ۱۴۰۶ / Aug – Sep 27',
      nightShare: '۶۰ دقیقه آلمانی محیط کار و مدرسه فنی (Berufsschule) + ۳۰ دقیقه جست‌وجوی اتاق (WG)',
      offDays: 'لجستیک سفر، آماده کردن ذخیره نقدی ۲ ماه اول (۲۰۰۰–۲۵۰۰ یورو) و تسویه کار فعلی',
      checklist: [
        { id: 'm9_c1', text: 'دریافت ویزا', critical: true },
        { id: 'm9_c2', text: 'نهایی کردن اتاق (WG)', critical: false },
        { id: 'm9_c3', text: 'شروع آوسبیلدونگ در ۱ سپتامبر ۲۰۲۷', critical: true }
      ]
    },
    {
      id: 'm10',
      title: 'بافر امن — حاشیه امن Späteinstieg',
      period: 'مهر–آبان ۱۴۰۶ / Oct – Nov 27',
      nightShare: 'ادامه مکالمه B2 و آمادگی کامل محیط کار آلمان',
      offDays: 'در صورت تأخیر ویزا: هماهنگی الحاقیه تاریخ شروع با کارفرما و IHK برای ورود قانونی تا ۲–۳ ماه بدون سوختن قرارداد',
      checklist: [
        { id: 'm10_c1', text: 'هماهنگی الحاقیه Späteinstieg با کارفرما و IHK (فقط در صورت نیاز)', critical: false }
      ]
    }
  ]
};

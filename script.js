const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((el) => observer.observe(el));

const translations = {
  en: {
    meta: {
      title: 'AutoSub - AI Subtitle Media Player for Movies and Videos',
      description:
        'AutoSub is an AI-powered media player that generates instant subtitles in your chosen language for movies and videos. Download for Mac and Windows.',
      ogTitle: 'AutoSub - AI Subtitle Media Player',
      ogDescription: 'Upload your movie, choose a language, and get subtitles in seconds. Available for Mac and Windows.',
      twitterTitle: 'AutoSub - AI Subtitle Media Player',
      twitterDescription: 'Generate instant subtitles for your movies and videos in your chosen language.'
    },
    a11y: {
      brandHome: 'AutoSub homepage',
      mainNav: 'Main navigation',
      languageSelector: 'Language selector',
      download: 'Download AutoSub',
      downloadOptions: 'Download options',
      downloadMac: 'Download for Mac',
      downloadWindows: 'Download for Windows',
      previewArea: 'Product preview area',
      languageExamples: 'Language examples',
      workflowPreview: 'AutoSub workflow preview',
      salesDownloads: 'Sales section download options',
      backToTop: 'Back to top'
    },
    nav: {
      product: 'Product',
      useCases: 'Use Cases',
      how: 'How It Works',
      pricing: 'Pricing',
      faq: 'FAQ',
      language: 'Language',
      download: 'Download'
    },
    hero: {
      eyebrow: 'AI Subtitle Engine',
      title: 'Upload Your Movie. Choose a Language. Watch with Instant Subtitles.',
      copy:
        'AutoSub analyzes your movie or video inside a native media player and generates highly accurate subtitles in your selected language. From install to first subtitle, the full workflow takes only minutes.',
      downloadMac: 'Download for Mac',
      downloadWin: 'Download for Windows',
      nowPlaying: 'Now Playing',
      movie: 'Interstellar (2014)',
      language: 'Language: Turkish'
    },
    features: {
      speed: {
        title: 'Native Desktop Speed',
        copy: 'Smooth playback, low latency, and stable subtitle processing on both Mac and Windows.'
      },
      languages: {
        title: 'Multi-Language Support',
        copy: 'Generate subtitles across languages to make every movie easier to watch together.'
      },
      workflow: {
        title: 'One-Click Workflow',
        copy: 'Upload video, choose language, and apply subtitles without complex settings.'
      }
    },
    stories: {
      eyebrow: 'Real-Life Subtitle Use Cases',
      title: 'Watch Together Even If You Speak Different Languages',
      copy:
        'AutoSub helps couples and friends enjoy the same movie without pausing for translation. Each person can follow in a familiar language while keeping the same story flow.',
      blockTitle: 'No More Language Friction in Relationships',
      blockCopy:
        'AutoSub helps an Asian man and a Russian woman watch the same movie with synchronized subtitles in their preferred language. Upload once, pick your output language, and watch together without breaks.',
      b1: 'One movie stream, two language-friendly experiences',
      b2: 'No manual subtitle search before movie night',
      b3: 'Continuous viewing for international couples',
      imageAlt: 'An Asian man and a Russian woman watching the same movie with subtitle support',
    },
    how: {
      eyebrow: 'How It Works',
      title: 'AutoSub Works in 5 Steps',
      copy:
        'Inspired by clear process flows, this section shows everything on one screen: upload your video, choose a language, run AI sync, and watch with instant subtitles.',
      visualLabel: 'Workflow Preview',
      visualApp: 'AutoSub Desktop',
      windowTitle: 'Movie: Before Sunrise (1995)',
      windowMeta: 'Audio: English · Subtitle Output: Turkish',
      line1: '00:12:44 - Sometimes we just want to understand the same film together.',
      line2: '00:12:47 - Context stays accurate across two languages in one scene.',
      line3: '00:12:52 - AutoSub syncs each subtitle line with playback timing.',
      tag1: 'Step 3 · AI Sync',
      tag2: 'Subtitle Ready',
      tag3: 'SRT / VTT Export',
      s1t: 'Upload your video',
      s1c: 'Drag and drop your movie or video into the AutoSub player.',
      s2t: 'Choose subtitle language',
      s2c: 'Select source audio and target subtitle language to start processing.',
      s3t: 'Run AI sync',
      s3c: 'The model detects speech, aligns timestamps, and creates natural subtitle lines.',
      s4t: 'Use subtitles while watching',
      s4c: 'Adjust subtitle size, style, and delay instantly during playback.',
      s5t: 'Save or export',
      s5c: 'Export subtitles as SRT/VTT or save for your next watch session.'
    },
    pricing: {
      eyebrow: 'Sales & Pricing',
      title: 'Flexible Plans for Everyone',
      copy:
        'Pay for one movie when needed, or switch to monthly unlimited for frequent use. Both plans use the same subtitle engine and quality.',
      single: {
        name: 'Single Movie',
        price: '<span>$3</span> / movie',
        b1: 'Subtitle generation for 1 video',
        b2: 'Multiple language options',
        b3: 'Standard processing speed',
        cta: 'Buy Single Movie'
      },
      unlimited: {
        name: 'Monthly Unlimited',
        price: '<span>$12</span> / month',
        b1: 'Unlimited video processing',
        b2: 'Priority subtitle generation',
        b3: 'Early access to new language updates',
        cta: 'Get Monthly Plan'
      }
    },
    faq: {
      title: 'Frequently Asked Questions',
      q1: 'Can AutoSub work offline?',
      a1: 'Core player functions work offline; internet is recommended for subtitle generation.',
      q2: 'Can I export generated subtitles?',
      a2: 'Yes, you can export subtitles in common formats and use them on other platforms.',
      q3: 'Do you offer team licenses?',
      a3: 'Yes, we provide custom licensing and pricing support for teams.'
    },
    footer: {
      tagline: 'AI subtitle desktop app for multilingual movie nights.',
      copy: '© 2026 AutoSub. All rights reserved.',
      top: 'Back to top'
    }
  },
  tr: {
    meta: {
      title: 'AutoSub - Film ve Videolar İçin Yapay Zeka Altyazı Media Player',
      description:
        'AutoSub, film ve videolar için seçtiğiniz dilde anında altyazı üreten yapay zeka destekli bir media playerdır. Mac ve Windows için indirin.',
      ogTitle: 'AutoSub - Yapay Zeka Altyazı Media Player',
      ogDescription: 'Filmini yükle, dilini seç, saniyeler içinde altyazını al. Mac ve Windows desteği.',
      twitterTitle: 'AutoSub - Yapay Zeka Altyazı Media Player',
      twitterDescription: 'Film ve videolarınız için seçtiğiniz dilde anında altyazı üretin.'
    },
    a11y: {
      brandHome: 'AutoSub ana sayfa',
      mainNav: 'Ana menü',
      languageSelector: 'Dil seçici',
      download: 'AutoSub indir',
      downloadOptions: 'İndirme seçenekleri',
      downloadMac: 'Mac için indir',
      downloadWindows: 'Windows için indir',
      previewArea: 'Ürün önizleme alanı',
      languageExamples: 'Dil örnekleri',
      workflowPreview: 'AutoSub işlem akışı önizlemesi',
      salesDownloads: 'Satış bölümü indirme seçenekleri',
      backToTop: 'Yukarı çık'
    },
    nav: {
      product: 'Ürün',
      useCases: 'Senaryolar',
      how: 'Nasıl Çalışır',
      pricing: 'Fiyatlandırma',
      faq: 'SSS',
      language: 'Dil',
      download: 'İndir'
    },
    hero: {
      eyebrow: 'Yapay Zeka Altyazı Motoru',
      title: 'Filmini Yükle. Dilini Seç. Altyazıyla Anında İzle.',
      copy:
        'AutoSub, videonuzu yerel media player içinde analiz eder ve seçtiğiniz dilde yüksek doğruluklu altyazı üretir. Kurulumdan ilk altyazıya kadar tüm süreç birkaç dakika sürer.',
      downloadMac: 'Mac için indir',
      downloadWin: 'Windows için indir',
      nowPlaying: 'Şimdi Oynatılıyor',
      movie: 'Interstellar (2014)',
      language: 'Dil: Türkçe'
    },
    features: {
      speed: {
        title: 'Yerel Uygulama Hızı',
        copy: 'Mac ve Windows üzerinde akıcı oynatma, düşük gecikme ve stabil altyazı işleme.'
      },
      languages: {
        title: 'Çoklu Dil Desteği',
        copy: 'Filmleri birden fazla dilde altyazılayarak birlikte izlemeyi kolaylaştırın.'
      },
      workflow: {
        title: 'Tek Tık İş Akışı',
        copy: 'Videoyu yükleyin, dili seçin ve karmaşık ayarlar olmadan altyazıyı uygulayın.'
      }
    },
    stories: {
      eyebrow: 'Gerçek Hayat Kullanım Senaryoları',
      title: 'Farklı Diller Konuşsanız da Birlikte İzleyin',
      copy:
        'AutoSub, çiftlerin ve arkadaşların çeviri için duraklatmadan aynı filmi izlemesine yardımcı olur. Herkes kendi dilinde takip ederken hikaye akışı bozulmaz.',
      blockTitle: 'İlişkilerde Dil Engeli Sorun Olmasın',
      blockCopy:
        'AutoSub, örneğin Asyalı bir erkek ve Rus bir kadının aynı filmi tercih ettikleri dilde senkron altyazıyla izlemesini sağlar. Bir kez yükleyin, dili seçin ve kesintisiz izleyin.',
      b1: 'Tek film akışı, iki dilde rahat takip',
      b2: 'Film öncesi manuel altyazı arama yok',
      b3: 'Uluslararası çiftler için kesintisiz izleme',
      imageAlt: 'Altyazı desteğiyle aynı filmi izleyen Asyalı bir erkek ve Rus bir kadın',
    },
    how: {
      eyebrow: 'Nasıl Çalışır',
      title: 'AutoSub 5 Adımda Çalışır',
      copy:
        'Net süreç akışından ilhamla her şey tek ekranda: videoyu yükleyin, dili seçin, yapay zekayı çalıştırın ve altyazıyla anında izleyin.',
      visualLabel: 'İş Akışı Önizleme',
      visualApp: 'AutoSub Desktop',
      windowTitle: 'Film: Before Sunrise (1995)',
      windowMeta: 'Ses: İngilizce · Altyazı Çıkışı: Türkçe',
      line1: '00:12:44 - Bazen sadece aynı filmi birlikte anlamak isteriz.',
      line2: '00:12:47 - Aynı sahnede iki dilde bağlam korunur.',
      line3: '00:12:52 - AutoSub altyazıları oynatma zamanına göre senkronlar.',
      tag1: 'Adım 3 · AI Senkron',
      tag2: 'Altyazı Hazır',
      tag3: 'SRT / VTT Dışa Aktar',
      s1t: 'Videoyu yükle',
      s1c: 'Film veya videonu AutoSub oynatıcıya sürükleyip bırak.',
      s2t: 'Altyazı dilini seç',
      s2c: 'Kaynak ses ve hedef altyazı dilini seçerek işlemi başlat.',
      s3t: 'AI senkronu çalıştır',
      s3c: 'Model konuşmayı algılar, zaman kodlarını hizalar ve doğal satırlar üretir.',
      s4t: 'İzlerken anında kullan',
      s4c: 'Oynatma sırasında boyut, stil ve gecikme ayarını hızlıca güncelle.',
      s5t: 'Kaydet veya dışa aktar',
      s5c: 'Altyazıları SRT/VTT olarak dışa aktar veya bir sonraki izleme için sakla.'
    },
    pricing: {
      eyebrow: 'Satış ve Fiyatlandırma',
      title: 'Herkes İçin Esnek Planlar',
      copy:
        'İhtiyacınız olduğunda tek film ödeyin veya sık kullanım için aylık sınırsıza geçin. Her iki plan da aynı altyazı motorunu kullanır.',
      single: {
        name: 'Tek Film',
        price: '<span>$3</span> / film',
        b1: '1 video için altyazı üretimi',
        b2: 'Çoklu dil seçeneği',
        b3: 'Standart işlem hızı',
        cta: 'Tek Film Satın Al'
      },
      unlimited: {
        name: 'Aylık Sınırsız',
        price: '<span>$12</span> / ay',
        b1: 'Sınırsız video işleme',
        b2: 'Öncelikli altyazı üretimi',
        b3: 'Yeni dillere erken erişim',
        cta: 'Aylık Planı Al'
      }
    },
    faq: {
      title: 'Sık Sorulan Sorular',
      q1: 'AutoSub çevrimdışı çalışır mı?',
      a1: 'Temel oynatıcı işlevleri çevrimdışı çalışır; altyazı üretimi için internet önerilir.',
      q2: 'Üretilen altyazıları dışa aktarabilir miyim?',
      a2: 'Evet, altyazıları yaygın formatlarda dışa aktarabilir ve başka platformlarda kullanabilirsiniz.',
      q3: 'Ekip lisansı sunuyor musunuz?',
      a3: 'Evet, ekipler için özel lisanslama ve fiyatlandırma desteği sağlıyoruz.'
    },
    footer: {
      tagline: 'Çok dilli film geceleri için AI altyazı masaüstü uygulaması.',
      copy: '© 2026 AutoSub. Tüm hakları saklıdır.',
      top: 'Yukarı çık'
    }
  },
  ru: {
    meta: {
      title: 'AutoSub - AI медиаплеер с субтитрами для фильмов и видео',
      description:
        'AutoSub — медиаплеер с ИИ, который мгновенно создает субтитры на выбранном языке для фильмов и видео. Скачайте для Mac и Windows.',
      ogTitle: 'AutoSub - AI медиаплеер с субтитрами',
      ogDescription: 'Загрузите фильм, выберите язык и получите субтитры за секунды. Поддержка Mac и Windows.',
      twitterTitle: 'AutoSub - AI медиаплеер с субтитрами',
      twitterDescription: 'Создавайте мгновенные субтитры для фильмов и видео на выбранном языке.'
    },
    a11y: {
      brandHome: 'Домашняя страница AutoSub',
      mainNav: 'Главная навигация',
      languageSelector: 'Выбор языка',
      download: 'Скачать AutoSub',
      downloadOptions: 'Варианты скачивания',
      downloadMac: 'Скачать для Mac',
      downloadWindows: 'Скачать для Windows',
      previewArea: 'Область предпросмотра продукта',
      languageExamples: 'Примеры языков',
      workflowPreview: 'Предпросмотр процесса AutoSub',
      salesDownloads: 'Варианты скачивания в разделе продаж',
      backToTop: 'Наверх'
    },
    nav: {
      product: 'Продукт',
      useCases: 'Сценарии',
      how: 'Как это работает',
      pricing: 'Цены',
      faq: 'FAQ',
      language: 'Язык',
      download: 'Скачать'
    },
    hero: {
      eyebrow: 'AI-движок субтитров',
      title: 'Загрузите фильм. Выберите язык. Смотрите с мгновенными субтитрами.',
      copy:
        'AutoSub анализирует ваш фильм или видео в нативном медиаплеере и создает точные субтитры на выбранном языке. От установки до первых субтитров — всего несколько минут.',
      downloadMac: 'Скачать для Mac',
      downloadWin: 'Скачать для Windows',
      nowPlaying: 'Сейчас воспроизводится',
      movie: 'Interstellar (2014)',
      language: 'Язык: Турецкий'
    },
    features: {
      speed: {
        title: 'Скорость нативного приложения',
        copy: 'Плавное воспроизведение, низкая задержка и стабильная обработка субтитров на Mac и Windows.'
      },
      languages: {
        title: 'Поддержка нескольких языков',
        copy: 'Создавайте субтитры на разных языках, чтобы смотреть фильмы вместе было проще.'
      },
      workflow: {
        title: 'Рабочий процесс в один клик',
        copy: 'Загрузите видео, выберите язык и примените субтитры без сложных настроек.'
      }
    },
    stories: {
      eyebrow: 'Реальные сценарии использования',
      title: 'Смотрите вместе, даже если говорите на разных языках',
      copy:
        'AutoSub помогает парам и друзьям смотреть один фильм без пауз на перевод. Каждый следит за сюжетом на привычном языке.',
      blockTitle: 'Больше никаких языковых барьеров в отношениях',
      blockCopy:
        'AutoSub помогает, например, азиатскому мужчине и русской женщине смотреть один и тот же фильм с синхронизированными субтитрами на нужном языке. Загрузите один раз, выберите язык и смотрите без пауз.',
      b1: 'Один поток фильма, комфорт на двух языках',
      b2: 'Без ручного поиска субтитров перед просмотром',
      b3: 'Непрерывный просмотр для международных пар',
      imageAlt: 'Азиатский мужчина и русская женщина смотрят один фильм с поддержкой субтитров',
    },
    how: {
      eyebrow: 'Как это работает',
      title: 'AutoSub работает в 5 шагов',
      copy:
        'Вся логика процесса на одном экране: загрузите видео, выберите язык, запустите AI-синхронизацию и смотрите с мгновенными субтитрами.',
      visualLabel: 'Предпросмотр процесса',
      visualApp: 'AutoSub Desktop',
      windowTitle: 'Фильм: Before Sunrise (1995)',
      windowMeta: 'Аудио: Английский · Субтитры: Турецкий',
      line1: '00:12:44 - Иногда нам просто нужно понимать один и тот же фильм вместе.',
      line2: '00:12:47 - Контекст сохраняется на двух языках в одной сцене.',
      line3: '00:12:52 - AutoSub синхронизирует каждую строку субтитров с таймингом.',
      tag1: 'Шаг 3 · AI синхронизация',
      tag2: 'Субтитры готовы',
      tag3: 'Экспорт SRT / VTT',
      s1t: 'Загрузите видео',
      s1c: 'Перетащите фильм или видео в плеер AutoSub.',
      s2t: 'Выберите язык субтитров',
      s2c: 'Выберите язык исходного аудио и целевой язык субтитров.',
      s3t: 'Запустите AI-синхронизацию',
      s3c: 'Модель распознает речь, выравнивает таймкоды и создает естественные строки.',
      s4t: 'Используйте во время просмотра',
      s4c: 'Меняйте размер, стиль и задержку субтитров прямо во время просмотра.',
      s5t: 'Сохраните или экспортируйте',
      s5c: 'Экспортируйте субтитры в SRT/VTT или сохраните для следующего просмотра.'
    },
    pricing: {
      eyebrow: 'Продажи и цены',
      title: 'Гибкие тарифы для всех',
      copy:
        'Оплачивайте один фильм при необходимости или переходите на безлимитный месячный план. Оба тарифа используют один и тот же движок субтитров.',
      single: {
        name: 'Один фильм',
        price: '<span>$3</span> / фильм',
        b1: 'Генерация субтитров для 1 видео',
        b2: 'Поддержка нескольких языков',
        b3: 'Стандартная скорость обработки',
        cta: 'Купить для одного фильма'
      },
      unlimited: {
        name: 'Безлимит на месяц',
        price: '<span>$12</span> / месяц',
        b1: 'Безлимитная обработка видео',
        b2: 'Приоритетная генерация субтитров',
        b3: 'Ранний доступ к новым языкам',
        cta: 'Оформить месячный план'
      }
    },
    faq: {
      title: 'Часто задаваемые вопросы',
      q1: 'Работает ли AutoSub офлайн?',
      a1: 'Базовые функции плеера работают офлайн; для генерации субтитров рекомендуется интернет.',
      q2: 'Можно ли экспортировать субтитры?',
      a2: 'Да, вы можете экспортировать субтитры в распространенных форматах и использовать на других платформах.',
      q3: 'Есть ли лицензии для команд?',
      a3: 'Да, мы предоставляем индивидуальные лицензии и цены для команд.'
    },
    footer: {
      tagline: 'ИИ-приложение с субтитрами для многоязычных кино-вечеров.',
      copy: '© 2026 AutoSub. Все права защищены.',
      top: 'Наверх'
    }
  },
  de: {
    meta: {
      title: 'AutoSub - KI-Subtitle-Mediaplayer für Filme und Videos',
      description:
        'AutoSub ist ein KI-gestützter Mediaplayer, der sofort Untertitel in Ihrer gewählten Sprache für Filme und Videos erstellt. Download für Mac und Windows.',
      ogTitle: 'AutoSub - KI-Subtitle-Mediaplayer',
      ogDescription: 'Film hochladen, Sprache wählen und in Sekunden Untertitel erhalten. Verfügbar für Mac und Windows.',
      twitterTitle: 'AutoSub - KI-Subtitle-Mediaplayer',
      twitterDescription: 'Erstellen Sie sofort Untertitel für Filme und Videos in Ihrer gewünschten Sprache.'
    },
    a11y: {
      brandHome: 'AutoSub Startseite',
      mainNav: 'Hauptnavigation',
      languageSelector: 'Sprachauswahl',
      download: 'AutoSub herunterladen',
      downloadOptions: 'Download-Optionen',
      downloadMac: 'Für Mac herunterladen',
      downloadWindows: 'Für Windows herunterladen',
      previewArea: 'Produktvorschau',
      languageExamples: 'Sprachbeispiele',
      workflowPreview: 'AutoSub Workflow-Vorschau',
      salesDownloads: 'Download-Optionen im Verkaufsbereich',
      backToTop: 'Nach oben'
    },
    nav: {
      product: 'Produkt',
      useCases: 'Anwendungsfälle',
      how: 'So funktioniert es',
      pricing: 'Preise',
      faq: 'FAQ',
      language: 'Sprache',
      download: 'Download'
    },
    hero: {
      eyebrow: 'KI-Untertitel-Engine',
      title: 'Film hochladen. Sprache wählen. Sofort mit Untertiteln ansehen.',
      copy:
        'AutoSub analysiert Ihren Film oder Ihr Video im nativen Mediaplayer und erstellt präzise Untertitel in der gewählten Sprache. Von Installation bis zum ersten Untertitel dauert es nur wenige Minuten.',
      downloadMac: 'Für Mac herunterladen',
      downloadWin: 'Für Windows herunterladen',
      nowPlaying: 'Jetzt läuft',
      movie: 'Interstellar (2014)',
      language: 'Sprache: Türkisch'
    },
    features: {
      speed: {
        title: 'Native Desktop-Geschwindigkeit',
        copy: 'Flüssige Wiedergabe, geringe Latenz und stabile Untertitelverarbeitung auf Mac und Windows.'
      },
      languages: {
        title: 'Mehrsprachige Unterstützung',
        copy: 'Erstellen Sie Untertitel in mehreren Sprachen, um gemeinsam einfacher zu schauen.'
      },
      workflow: {
        title: 'One-Click-Workflow',
        copy: 'Video hochladen, Sprache wählen und Untertitel ohne komplexe Einstellungen anwenden.'
      }
    },
    stories: {
      eyebrow: 'Praxisnahe Untertitel-Anwendungsfälle',
      title: 'Gemeinsam schauen, auch bei unterschiedlichen Sprachen',
      copy:
        'AutoSub hilft Paaren und Freunden, denselben Film ohne Pausen für Übersetzungen zu sehen. Jede Person folgt der Story in ihrer vertrauten Sprache.',
      blockTitle: 'Keine Sprachbarrieren mehr in Beziehungen',
      blockCopy:
        'AutoSub hilft zum Beispiel einem asiatischen Mann und einer russischen Frau, denselben Film mit synchronen Untertiteln in ihrer bevorzugten Sprache zu schauen. Einmal hochladen, Sprache wählen und ohne Unterbrechung ansehen.',
      b1: 'Ein Filmstream, zwei sprachfreundliche Erlebnisse',
      b2: 'Kein manuelles Untertitelsuchen vor dem Filmabend',
      b3: 'Kontinuierliches Schauen für internationale Paare',
      imageAlt: 'Ein asiatischer Mann und eine russische Frau schauen denselben Film mit Untertiteln',
    },
    how: {
      eyebrow: 'So funktioniert es',
      title: 'AutoSub funktioniert in 5 Schritten',
      copy:
        'Der gesamte Ablauf auf einem Bildschirm: Video hochladen, Sprache wählen, KI-Sync starten und sofort mit Untertiteln schauen.',
      visualLabel: 'Workflow-Vorschau',
      visualApp: 'AutoSub Desktop',
      windowTitle: 'Film: Before Sunrise (1995)',
      windowMeta: 'Audio: Englisch · Untertitel-Ausgabe: Türkisch',
      line1: '00:12:44 - Manchmal wollen wir einfach denselben Film gemeinsam verstehen.',
      line2: '00:12:47 - Der Kontext bleibt in einer Szene über zwei Sprachen hinweg erhalten.',
      line3: '00:12:52 - AutoSub synchronisiert jede Untertitelzeile mit dem Playback-Timing.',
      tag1: 'Schritt 3 · KI-Sync',
      tag2: 'Untertitel bereit',
      tag3: 'SRT / VTT Export',
      s1t: 'Video hochladen',
      s1c: 'Film oder Video per Drag-and-drop in den AutoSub-Player ziehen.',
      s2t: 'Untertitelsprache wählen',
      s2c: 'Quell-Audio und Zielsprache für Untertitel auswählen.',
      s3t: 'KI-Sync starten',
      s3c: 'Das Modell erkennt Sprache, richtet Zeitcodes aus und erstellt natürliche Zeilen.',
      s4t: 'Beim Schauen direkt nutzen',
      s4c: 'Größe, Stil und Verzögerung der Untertitel während der Wiedergabe anpassen.',
      s5t: 'Speichern oder exportieren',
      s5c: 'Untertitel als SRT/VTT exportieren oder für die nächste Sitzung speichern.'
    },
    pricing: {
      eyebrow: 'Verkauf & Preise',
      title: 'Flexible Tarife für alle',
      copy:
        'Bei Bedarf pro Film zahlen oder für häufige Nutzung auf monatlich unbegrenzt wechseln. Beide Tarife nutzen dieselbe Untertitel-Engine.',
      single: {
        name: 'Einzelfilm',
        price: '<span>$3</span> / Film',
        b1: 'Untertitelgenerierung für 1 Video',
        b2: 'Mehrere Sprachoptionen',
        b3: 'Standard-Verarbeitungsgeschwindigkeit',
        cta: 'Einzelfilm kaufen'
      },
      unlimited: {
        name: 'Monatlich unbegrenzt',
        price: '<span>$12</span> / Monat',
        b1: 'Unbegrenzte Videoverarbeitung',
        b2: 'Priorisierte Untertitelgenerierung',
        b3: 'Frühzugang zu neuen Sprachen',
        cta: 'Monatsplan starten'
      }
    },
    faq: {
      title: 'Häufig gestellte Fragen',
      q1: 'Kann AutoSub offline arbeiten?',
      a1: 'Die Kernfunktionen des Players funktionieren offline; für Untertitelgenerierung wird Internet empfohlen.',
      q2: 'Kann ich erzeugte Untertitel exportieren?',
      a2: 'Ja, Sie können Untertitel in gängigen Formaten exportieren und auf anderen Plattformen nutzen.',
      q3: 'Bieten Sie Team-Lizenzen an?',
      a3: 'Ja, wir bieten individuelle Lizenz- und Preisoptionen für Teams.'
    },
    footer: {
      tagline: 'KI-Untertitel-Desktop-App für mehrsprachige Filmabende.',
      copy: '© 2026 AutoSub. Alle Rechte vorbehalten.',
      top: 'Nach oben'
    }
  },
  es: {
    meta: {
      title: 'AutoSub - Reproductor con subtítulos IA para películas y videos',
      description:
        'AutoSub es un reproductor multimedia con IA que genera subtítulos instantáneos en el idioma que elijas para películas y videos. Descarga para Mac y Windows.',
      ogTitle: 'AutoSub - Reproductor con subtítulos IA',
      ogDescription: 'Sube tu película, elige idioma y obtén subtítulos en segundos. Disponible para Mac y Windows.',
      twitterTitle: 'AutoSub - Reproductor con subtítulos IA',
      twitterDescription: 'Genera subtítulos instantáneos para películas y videos en el idioma que prefieras.'
    },
    a11y: {
      brandHome: 'Inicio de AutoSub',
      mainNav: 'Navegación principal',
      languageSelector: 'Selector de idioma',
      download: 'Descargar AutoSub',
      downloadOptions: 'Opciones de descarga',
      downloadMac: 'Descargar para Mac',
      downloadWindows: 'Descargar para Windows',
      previewArea: 'Área de vista previa del producto',
      languageExamples: 'Ejemplos de idioma',
      workflowPreview: 'Vista previa del flujo AutoSub',
      salesDownloads: 'Opciones de descarga en la sección de ventas',
      backToTop: 'Volver arriba'
    },
    nav: {
      product: 'Producto',
      useCases: 'Casos de uso',
      how: 'Cómo funciona',
      pricing: 'Precios',
      faq: 'FAQ',
      language: 'Idioma',
      download: 'Descargar'
    },
    hero: {
      eyebrow: 'Motor de subtítulos con IA',
      title: 'Sube tu película. Elige idioma. Mira con subtítulos al instante.',
      copy:
        'AutoSub analiza tu película o video en un reproductor nativo y genera subtítulos precisos en el idioma seleccionado. Desde la instalación hasta el primer subtítulo, todo toma solo minutos.',
      downloadMac: 'Descargar para Mac',
      downloadWin: 'Descargar para Windows',
      nowPlaying: 'Reproduciendo ahora',
      movie: 'Interstellar (2014)',
      language: 'Idioma: Turco'
    },
    features: {
      speed: {
        title: 'Velocidad nativa de escritorio',
        copy: 'Reproducción fluida, baja latencia y procesamiento estable de subtítulos en Mac y Windows.'
      },
      languages: {
        title: 'Soporte multilingüe',
        copy: 'Genera subtítulos en varios idiomas para ver películas juntos más fácilmente.'
      },
      workflow: {
        title: 'Flujo en un clic',
        copy: 'Sube el video, elige idioma y aplica subtítulos sin configuraciones complejas.'
      }
    },
    stories: {
      eyebrow: 'Casos reales de uso de subtítulos',
      title: 'Miren juntos aunque hablen distintos idiomas',
      copy:
        'AutoSub ayuda a parejas y amigos a disfrutar la misma película sin pausas para traducir. Cada persona puede seguir la historia en un idioma familiar.',
      blockTitle: 'Sin fricción de idioma en relaciones',
      blockCopy:
        'AutoSub ayuda, por ejemplo, a un hombre asiático y una mujer rusa a ver la misma película con subtítulos sincronizados en su idioma preferido. Sube una vez, elige idioma y miren sin interrupciones.',
      b1: 'Una película, dos experiencias cómodas por idioma',
      b2: 'Sin buscar subtítulos manualmente antes de ver',
      b3: 'Visualización continua para parejas internacionales',
      imageAlt: 'Un hombre asiático y una mujer rusa viendo la misma película con subtítulos',
    },
    how: {
      eyebrow: 'Cómo funciona',
      title: 'AutoSub funciona en 5 pasos',
      copy:
        'Todo el proceso en una sola pantalla: sube tu video, elige idioma, ejecuta la sincronización IA y mira con subtítulos instantáneos.',
      visualLabel: 'Vista previa del flujo',
      visualApp: 'AutoSub Desktop',
      windowTitle: 'Película: Before Sunrise (1995)',
      windowMeta: 'Audio: Inglés · Subtítulo de salida: Turco',
      line1: '00:12:44 - A veces solo queremos entender la misma película juntos.',
      line2: '00:12:47 - El contexto se mantiene preciso en dos idiomas en una misma escena.',
      line3: '00:12:52 - AutoSub sincroniza cada línea con el tiempo de reproducción.',
      tag1: 'Paso 3 · Sincronización IA',
      tag2: 'Subtítulo listo',
      tag3: 'Exportar SRT / VTT',
      s1t: 'Sube tu video',
      s1c: 'Arrastra y suelta tu película o video en el reproductor AutoSub.',
      s2t: 'Elige el idioma de subtítulos',
      s2c: 'Selecciona audio de origen e idioma de subtítulo de destino para iniciar.',
      s3t: 'Ejecuta sincronización IA',
      s3c: 'El modelo detecta voz, alinea tiempos y crea líneas naturales de subtítulos.',
      s4t: 'Úsalo mientras miras',
      s4c: 'Ajusta tamaño, estilo y retraso de subtítulos al instante durante la reproducción.',
      s5t: 'Guarda o exporta',
      s5c: 'Exporta subtítulos en SRT/VTT o guárdalos para la próxima sesión.'
    },
    pricing: {
      eyebrow: 'Ventas y precios',
      title: 'Planes flexibles para todos',
      copy:
        'Paga por una sola película cuando lo necesites o cambia al plan mensual ilimitado para uso frecuente. Ambos planes usan el mismo motor de subtítulos.',
      single: {
        name: 'Película única',
        price: '<span>$3</span> / película',
        b1: 'Generación de subtítulos para 1 video',
        b2: 'Múltiples opciones de idioma',
        b3: 'Velocidad de procesamiento estándar',
        cta: 'Comprar película única'
      },
      unlimited: {
        name: 'Mensual ilimitado',
        price: '<span>$12</span> / mes',
        b1: 'Procesamiento de video ilimitado',
        b2: 'Generación prioritaria de subtítulos',
        b3: 'Acceso anticipado a nuevos idiomas',
        cta: 'Obtener plan mensual'
      }
    },
    faq: {
      title: 'Preguntas frecuentes',
      q1: '¿AutoSub funciona sin conexión?',
      a1: 'Las funciones básicas del reproductor funcionan sin conexión; se recomienda internet para generar subtítulos.',
      q2: '¿Puedo exportar los subtítulos generados?',
      a2: 'Sí, puedes exportar subtítulos en formatos comunes y usarlos en otras plataformas.',
      q3: '¿Ofrecen licencias para equipos?',
      a3: 'Sí, ofrecemos soporte de licencias y precios personalizados para equipos.'
    },
    footer: {
      tagline: 'App de escritorio con subtítulos IA para noches de cine multilingües.',
      copy: '© 2026 AutoSub. Todos los derechos reservados.',
      top: 'Volver arriba'
    }
  }
};

const supportedLanguages = ['en', 'tr', 'ru', 'de', 'es'];
const languageStorageKey = 'autosub_language';

function getNestedValue(obj, keyPath) {
  return keyPath.split('.').reduce((value, key) => (value && value[key] !== undefined ? value[key] : undefined), obj);
}

function getTranslation(lang, key) {
  const langPack = translations[lang] || translations.en;
  return getNestedValue(langPack, key) ?? getNestedValue(translations.en, key) ?? null;
}

function updateMeta(lang) {
  const title = getTranslation(lang, 'meta.title');
  const description = getTranslation(lang, 'meta.description');
  const ogTitle = getTranslation(lang, 'meta.ogTitle');
  const ogDescription = getTranslation(lang, 'meta.ogDescription');
  const twitterTitle = getTranslation(lang, 'meta.twitterTitle');
  const twitterDescription = getTranslation(lang, 'meta.twitterDescription');

  if (title) {
    document.title = title;
    const pageTitle = document.getElementById('page-title');
    if (pageTitle) pageTitle.textContent = title;
  }

  const setMetaContent = (id, value) => {
    if (!value) return;
    const el = document.getElementById(id);
    if (el) el.setAttribute('content', value);
  };

  setMetaContent('meta-description', description);
  setMetaContent('og-title', ogTitle);
  setMetaContent('og-description', ogDescription);
  setMetaContent('twitter-title', twitterTitle);
  setMetaContent('twitter-description', twitterDescription);
}

function applyTranslations(lang) {
  const normalizedLang = supportedLanguages.includes(lang) ? lang : 'en';

  document.documentElement.setAttribute('lang', normalizedLang);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = getTranslation(normalizedLang, key);
    if (value !== null) {
      el.textContent = value;
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    const value = getTranslation(normalizedLang, key);
    if (value !== null) {
      el.innerHTML = value;
    }
  });

  const attrMap = [
    ['data-i18n-alt', 'alt'],
    ['data-i18n-title', 'title'],
    ['data-i18n-aria-label', 'aria-label']
  ];

  attrMap.forEach(([dataAttr, attrName]) => {
    document.querySelectorAll(`[${dataAttr}]`).forEach((el) => {
      const key = el.getAttribute(dataAttr);
      const value = getTranslation(normalizedLang, key);
      if (value !== null) {
        el.setAttribute(attrName, value);
      }
    });
  });

  updateMeta(normalizedLang);
  window.dispatchEvent(new CustomEvent('autosub:langchange', { detail: { lang: normalizedLang } }));
}

function getInitialLanguage() {
  try {
    const stored = localStorage.getItem(languageStorageKey);
    if (stored && supportedLanguages.includes(stored)) {
      return stored;
    }
  } catch (error) {
    // Ignore localStorage read errors and keep English default.
  }

  return 'en';
}

function persistLanguage(lang) {
  try {
    localStorage.setItem(languageStorageKey, lang);
  } catch (error) {
    // Ignore localStorage write errors.
  }
}

const languageSwitcher = document.getElementById('lang-switcher');
const initialLanguage = getInitialLanguage();

if (languageSwitcher) {
  languageSwitcher.value = initialLanguage;
  languageSwitcher.addEventListener('change', (event) => {
    const nextLanguage = event.target.value;
    applyTranslations(nextLanguage);
    persistLanguage(nextLanguage);
  });
}

applyTranslations(initialLanguage);

function setupHowStepCarousel() {
  const steps = Array.from(document.querySelectorAll('.how-step'));
  if (!steps.length) return;

  const previewTitle = document.getElementById('how-preview-title');
  const previewMeta = document.getElementById('how-preview-meta');
  const previewImage = document.getElementById('how-step-image');
  const progressFill = document.querySelector('.how-progress span');
  const stepTag = document.getElementById('how-tag-step');
  const statusTag = document.getElementById('how-tag-status');
  const outputTag = document.getElementById('how-tag-output');

  if (!previewTitle || !previewMeta || !previewImage || !progressFill || !stepTag || !statusTag || !outputTag) return;

  const stepImages = [
    'assets/how-step-1-upload.svg',
    'assets/how-step-2-language.svg',
    'assets/how-step-3-sync.svg',
    'assets/how-step-4-watch.svg',
    'assets/how-step-5-export.svg'
  ];

  const activeLabelByLang = {
    en: 'Active',
    tr: 'Aktif',
    ru: 'Активно',
    de: 'Aktiv',
    es: 'Activo'
  };

  let activeIndex = 0;
  let timerId = null;

  const animatePreview = () => {
    [previewTitle, previewMeta, previewImage, stepTag, statusTag, outputTag].forEach((el) => {
      el.classList.remove('how-animate');
      // Restart keyframe animation cleanly on each step change.
      void el.offsetWidth;
      el.classList.add('how-animate');
    });
  };

  const updateActiveStep = (nextIndex, force = false) => {
    const boundedIndex = ((nextIndex % steps.length) + steps.length) % steps.length;
    if (!force && boundedIndex === activeIndex) return;

    activeIndex = boundedIndex;

    steps.forEach((step, index) => {
      const isActive = index === activeIndex;
      step.classList.toggle('step-active', isActive);
      step.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    const title = steps[activeIndex].querySelector('h3')?.textContent?.trim() || '';
    const description = steps[activeIndex].querySelector('p')?.textContent?.trim() || '';

    previewTitle.textContent = title;
    previewMeta.textContent = description;
    previewImage.setAttribute('src', stepImages[activeIndex] || stepImages[0]);

    const progressValue = ((activeIndex + 1) / steps.length) * 100;
    progressFill.style.width = `${progressValue}%`;

    stepTag.textContent = `${activeIndex + 1}`;
    const currentLang = document.documentElement.getAttribute('lang') || 'en';
    statusTag.textContent = activeLabelByLang[currentLang] || activeLabelByLang.en;
    outputTag.textContent = `${activeIndex + 1} / ${steps.length}`;

    animatePreview();
  };

  const stopAutoCycle = () => {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  };

  const startAutoCycle = () => {
    stopAutoCycle();
    timerId = setInterval(() => {
      updateActiveStep(activeIndex + 1);
    }, 3500);
  };

  steps.forEach((step, index) => {
    step.style.cursor = 'pointer';
    step.addEventListener('click', () => {
      updateActiveStep(index);
      startAutoCycle();
    });
    step.addEventListener('mouseenter', stopAutoCycle);
    step.addEventListener('mouseleave', startAutoCycle);
  });

  window.addEventListener('autosub:langchange', () => {
    updateActiveStep(activeIndex, true);
  });

  updateActiveStep(0, true);
  startAutoCycle();
}

setupHowStepCarousel();

function setupSmoothSectionScroll() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2);

  const animateScroll = (targetY, duration = 680) => {
    const startY = window.scrollY;
    const distance = targetY - startY;

    if (Math.abs(distance) < 2) return;

    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);

      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  document.querySelectorAll('a[href^=\"#\"]').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || href === '#') return;

    link.addEventListener('click', (event) => {
      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();

      const header = document.querySelector('.site-header');
      const headerOffset = header ? header.offsetHeight + 12 : 0;
      const targetY = href === '#top' ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);

      if (prefersReducedMotion) {
        window.scrollTo(0, targetY);
      } else {
        animateScroll(targetY);
      }

      if (history.pushState) {
        history.pushState(null, '', href);
      }
    });
  });
}

setupSmoothSectionScroll();

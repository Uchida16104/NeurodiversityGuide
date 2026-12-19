/* global htmx, Alpine, Vue, Chart, mermaid */
(() => {
  'use strict';

  const dictionaries = {
    en: {
      skip:'Skip to content', brandSub:'A clear, inclusive learning guide', language:'Language', design:'Design', theme:'Theme', font:'Typeface', textSize:'Text size', textStyle:'Text style', density:'Layout density', reset:'Reset design', settingsHint:'These controls change the reading interface only. They do not change the meaning of the content.',
      eyebrow:'LEARN · UNDERSTAND · INCLUDE', heroTitle:'Understanding developmental, mental health, and intellectual disabilities', heroLede:'A structured guide to definitions, differences, overlap, assessment, and practical support — written to be clear without reducing people to labels.', tagEvidence:'Evidence-informed', tagAccessible:'Accessibility-first', tagMultilingual:'Multilingual-ready', contents:'CONTENTS',
      navOverview:'Overview', navDevelopmental:'Developmental disabilities', navMental:'Mental health conditions', navIntellectual:'Intellectual disability', navOverlap:'How they relate', navAssessment:'Assessment', navSupport:'Support & accommodations', navGlossary:'Glossary & sources',
      sidebarNote:'Start with the overview, then explore each topic. You can change the visual settings at any time.', breadcrumb:'LEARNING GUIDE / START HERE', startHere:'Start here', readingHelp:'Reading help', readingHelpTitle:'A note about language', readingHelpText:'Terms can vary by country, diagnostic system, and community. This guide explains common clinical concepts; it does not diagnose anyone. A person’s preferences for identity-first or person-first language should be respected.',
      welcomeEyebrow:'A MAP BEFORE THE DETAILS', welcomeTitle:'Three related ideas. Three different meanings.', welcomeText:'Developmental disabilities describe a broad group of conditions that begin during development and may affect everyday functioning. Neurodevelopmental disorders are a clinical grouping. Mental health conditions concern clinically significant changes in thinking, emotion, or behaviour. Intellectual disability is one specific neurodevelopmental condition.', beginOverview:'Begin with the overview', readingTime:'About 15–20 minutes', quickOneTitle:'Developmental', quickOneText:'When a condition begins and how it affects development and daily life.', quickTwoTitle:'Mental health', quickTwoText:'How clinically significant changes in mood, thought, or behaviour affect wellbeing.', quickThreeTitle:'Intellectual', quickThreeText:'Intellectual functioning and adaptive skills considered together.', importantLabel:'Important:', welcomeFootnote:'These descriptions are educational. People are individuals, and support needs cannot be inferred from a diagnosis or a diagram alone.', loading:'Loading topic…', footerText:'An educational, non-diagnostic resource', footerUpdated:'Content reviewed: December 2026',
      fallback:'This topic is currently available in English. A translated version for this language has not yet been added.', fallbackShort:'Some interface labels are translated, but this article is currently shown in English.'
    },
    ja: {
      skip:'本文へ移動', brandSub:'分かりやすく、誰もが学べるガイド', language:'言語', design:'デザイン', theme:'テーマ', font:'書体', textSize:'文字サイズ', textStyle:'文字スタイル', density:'表示密度', reset:'デザインを初期化', settingsHint:'ここで変更できるのは表示方法のみです。記事の意味や内容は変わりません。',
      eyebrow:'学ぶ · 理解する · 共に生きる', heroTitle:'発達障害、精神疾患・精神障害、知的障害を理解する', heroLede:'定義、違い、併存、評価、具体的な支援を整理したガイドです。人を診断名だけで捉えず、分かりやすく説明します。', tagEvidence:'根拠に基づく情報', tagAccessible:'アクセシビリティ重視', tagMultilingual:'多言語対応', contents:'目次',
      navOverview:'全体の概要', navDevelopmental:'発達障害・発達上の障害', navMental:'精神健康・精神疾患', navIntellectual:'知的障害', navOverlap:'3つの領域の関係', navAssessment:'評価と診断', navSupport:'支援と合理的配慮', navGlossary:'用語集・参考資料',
      sidebarNote:'まず全体の概要を読み、その後、各テーマを確認してください。表示設定はいつでも変更できます。', breadcrumb:'学習ガイド / はじめに', startHere:'はじめに', readingHelp:'読み方のヒント', readingHelpTitle:'用語について', readingHelpText:'用語の意味は、国、診断体系、当事者コミュニティによって異なる場合があります。本ガイドは一般的な臨床概念を説明するもので、診断を行うものではありません。本人が希望する呼称や表現を尊重してください。',
      welcomeEyebrow:'詳細を学ぶ前に全体像を確認', welcomeTitle:'関連する3つの概念。それぞれ意味は異なります。', welcomeText:'発達障害・発達上の障害は、発達期に始まり日常生活に影響する状態を広く表す言葉です。神経発達症群は臨床上の分類です。精神疾患・精神障害は、思考、感情、行動に臨床的に重要な変化が生じる状態です。知的障害は特定の神経発達症です。', beginOverview:'全体の概要から読む', readingTime:'読了目安：約15〜20分', quickOneTitle:'発達', quickOneText:'状態がいつ始まり、発達や日常生活にどう影響するか。', quickTwoTitle:'精神健康', quickTwoText:'気分、思考、行動の臨床的に重要な変化が健康にどう影響するか。', quickThreeTitle:'知的機能', quickThreeText:'知的機能と適応技能の両方を考慮すること。', importantLabel:'重要：', welcomeFootnote:'ここに記載した内容は教育目的です。人は一人ひとり異なり、診断名や図だけから支援ニーズを判断することはできません。', loading:'トピックを読み込み中…', footerText:'診断を目的としない教育用資料', footerUpdated:'内容確認：2026年12月',
      fallback:'このトピックは現在、英語で提供されています。この言語の翻訳版はまだ追加されていません。', fallbackShort:'一部の画面表示は翻訳されていますが、記事は現在英語で表示されています。'
    },
    zh: {
      skip:'跳到正文', brandSub:'清晰、包容的学习指南', language:'语言', design:'设计', theme:'主题', font:'字体', textSize:'字号', textStyle:'文字样式', density:'布局密度', reset:'重置设计', settingsHint:'这些设置仅改变阅读界面，不改变内容含义。', eyebrow:'学习 · 理解 · 包容', heroTitle:'理解发育障碍、心理健康状况与智力障碍', heroLede:'介绍定义、区别、共存、评估与实际支持的结构化指南。', tagEvidence:'循证信息', tagAccessible:'优先考虑无障碍', tagMultilingual:'支持多语言', contents:'目录',
      navOverview:'概览', navDevelopmental:'发育障碍', navMental:'心理健康状况', navIntellectual:'智力障碍', navOverlap:'它们之间的关系', navAssessment:'评估', navSupport:'支持与合理便利', navGlossary:'术语与来源', sidebarNote:'先阅读概览，再探索各个主题。可随时更改视觉设置。', breadcrumb:'学习指南 / 从这里开始', startHere:'从这里开始', readingHelp:'阅读帮助', readingHelpTitle:'关于术语', readingHelpText:'不同国家、诊断系统和社群使用的术语可能不同。本指南解释常见临床概念，但不提供诊断。应尊重当事人偏好的称呼。',
      welcomeEyebrow:'先了解整体框架', welcomeTitle:'三个相关概念，三种不同含义。', welcomeText:'发育障碍是一个广义概念，指在发育期开始并可能影响日常生活的状况。神经发育障碍是一种临床分类。心理健康状况涉及思维、情绪或行为方面具有临床意义的变化。智力障碍是其中一种特定的神经发育状况。', beginOverview:'阅读概览', readingTime:'阅读约需 15–20 分钟', quickOneTitle:'发育', quickOneText:'状况何时开始，以及它如何影响发育和日常生活。', quickTwoTitle:'心理健康', quickTwoText:'情绪、思维或行为变化如何影响身心健康。', quickThreeTitle:'智力', quickThreeText:'需要同时考虑智力功能与适应技能。', importantLabel:'重要：', welcomeFootnote:'这些内容仅用于教育。每个人都是独特的，不能仅凭诊断或图表推断其支持需求。', loading:'正在加载主题…', footerText:'教育用途，不能用于诊断', footerUpdated:'内容审阅：2026年12月', fallback:'本主题目前仅提供英文版本，尚未添加此语言的完整翻译。', fallbackShort:'部分界面文字已翻译，但本文目前以英文显示。'
    },
    ko: {
      skip:'본문으로 건너뛰기', brandSub:'명확하고 포용적인 학습 안내서', language:'언어', design:'디자인', theme:'테마', font:'서체', textSize:'글자 크기', textStyle:'글자 스타일', density:'레이아웃 밀도', reset:'디자인 초기화', settingsHint:'이 설정은 읽기 화면만 변경하며 내용의 의미는 바꾸지 않습니다.', eyebrow:'배우기 · 이해하기 · 포용하기', heroTitle:'발달장애, 정신건강 상태 및 지적장애 이해하기', heroLede:'정의, 차이, 공존, 평가 및 실질적인 지원을 체계적으로 설명하는 안내서입니다.', tagEvidence:'근거 기반 정보', tagAccessible:'접근성 우선', tagMultilingual:'다국어 지원', contents:'목차',
      navOverview:'개요', navDevelopmental:'발달장애', navMental:'정신건강 상태', navIntellectual:'지적장애', navOverlap:'상호 관계', navAssessment:'평가', navSupport:'지원 및 편의 제공', navGlossary:'용어 및 출처', sidebarNote:'먼저 개요를 읽고 각 주제를 살펴보세요. 시각 설정은 언제든 변경할 수 있습니다.', breadcrumb:'학습 안내서 / 시작하기', startHere:'시작하기', readingHelp:'읽기 도움말', readingHelpTitle:'용어에 관하여', readingHelpText:'용어는 국가, 진단 체계 및 공동체에 따라 다를 수 있습니다. 이 안내서는 일반적인 임상 개념을 설명하며 진단을 제공하지 않습니다.',
      welcomeEyebrow:'세부 내용에 앞서 전체 지도 보기', welcomeTitle:'서로 관련되어 있지만 의미는 다른 세 가지 개념.', welcomeText:'발달장애는 발달기에 시작되어 일상생활에 영향을 줄 수 있는 상태를 포괄하는 넓은 용어입니다. 신경발달장애는 임상적 분류입니다. 정신건강 상태는 사고, 감정 또는 행동의 임상적으로 중요한 변화를 다룹니다. 지적장애는 특정 신경발달 상태 중 하나입니다.', beginOverview:'개요부터 읽기', readingTime:'읽는 데 약 15~20분', quickOneTitle:'발달', quickOneText:'상태가 언제 시작되고 발달과 일상생활에 어떻게 영향을 미치는지.', quickTwoTitle:'정신건강', quickTwoText:'기분, 사고 또는 행동의 변화가 건강에 미치는 영향.', quickThreeTitle:'지적 기능', quickThreeText:'지적 기능과 적응 기술을 함께 고려합니다.', importantLabel:'중요:', welcomeFootnote:'이 설명은 교육 목적입니다. 사람마다 다르며 진단명이나 도표만으로 지원 필요를 추론할 수 없습니다.', loading:'주제를 불러오는 중…', footerText:'교육용 자료이며 진단 목적이 아닙니다.', footerUpdated:'내용 검토: 2026년 12월', fallback:'이 주제는 현재 영어로 제공됩니다. 이 언어의 번역본은 아직 추가되지 않았습니다.', fallbackShort:'일부 인터페이스는 번역되었지만 본문은 현재 영어로 표시됩니다.'
    },
    es: {
      skip:'Saltar al contenido', brandSub:'Una guía de aprendizaje clara e inclusiva', language:'Idioma', design:'Diseño', theme:'Tema', font:'Tipografía', textSize:'Tamaño del texto', textStyle:'Estilo del texto', density:'Densidad', reset:'Restablecer diseño', settingsHint:'Estos controles solo cambian la interfaz de lectura, no el significado del contenido.', eyebrow:'APRENDER · COMPRENDER · INCLUIR', heroTitle:'Comprender las discapacidades del desarrollo, la salud mental y la discapacidad intelectual', heroLede:'Una guía estructurada sobre definiciones, diferencias, coexistencia, evaluación y apoyos prácticos.', tagEvidence:'Información basada en evidencia', tagAccessible:'Accesibilidad primero', tagMultilingual:'Preparada para varios idiomas', contents:'CONTENIDO',
      navOverview:'Resumen', navDevelopmental:'Discapacidades del desarrollo', navMental:'Condiciones de salud mental', navIntellectual:'Discapacidad intelectual', navOverlap:'Cómo se relacionan', navAssessment:'Evaluación', navSupport:'Apoyo y ajustes', navGlossary:'Glosario y fuentes', sidebarNote:'Empiece por el resumen y después explore cada tema. Puede cambiar los ajustes visuales en cualquier momento.', breadcrumb:'GUÍA DE APRENDIZAJE / COMENZAR', startHere:'Comenzar aquí', readingHelp:'Ayuda de lectura', readingHelpTitle:'Una nota sobre el lenguaje', readingHelpText:'Los términos pueden variar según el país, el sistema diagnóstico y la comunidad. Esta guía explica conceptos clínicos comunes; no diagnostica.',
      welcomeEyebrow:'UN MAPA ANTES DE LOS DETALLES', welcomeTitle:'Tres ideas relacionadas. Tres significados distintos.', welcomeText:'Las discapacidades del desarrollo son un término amplio para condiciones que comienzan durante el desarrollo y pueden afectar la vida diaria. Los trastornos del neurodesarrollo son una agrupación clínica. Las condiciones de salud mental implican cambios clínicamente significativos en el pensamiento, las emociones o la conducta. La discapacidad intelectual es una condición específica del neurodesarrollo.', beginOverview:'Empezar por el resumen', readingTime:'Lectura aproximada: 15–20 minutos', quickOneTitle:'Desarrollo', quickOneText:'Cuándo comienza una condición y cómo afecta el desarrollo y la vida diaria.', quickTwoTitle:'Salud mental', quickTwoText:'Cómo los cambios en el estado de ánimo, el pensamiento o la conducta afectan el bienestar.', quickThreeTitle:'Intelectual', quickThreeText:'Se consideran conjuntamente el funcionamiento intelectual y las habilidades adaptativas.', importantLabel:'Importante:', welcomeFootnote:'Estas descripciones son educativas. Cada persona es distinta y sus necesidades no pueden deducirse solo de un diagnóstico o un diagrama.', loading:'Cargando tema…', footerText:'Recurso educativo, no diagnóstico', footerUpdated:'Contenido revisado: diciembre de 2026', fallback:'Este tema está disponible actualmente en inglés. Aún no se ha añadido una traducción completa a este idioma.', fallbackShort:'Algunas etiquetas están traducidas, pero el artículo se muestra actualmente en inglés.'
    },
    ne: {
      skip:'मुख्य सामग्रीमा जानुहोस्', brandSub:'स्पष्ट र समावेशी सिकाइ मार्गदर्शिका', language:'भाषा', design:'डिजाइन', theme:'थिम', font:'लिपि', textSize:'अक्षरको आकार', textStyle:'अक्षर शैली', density:'लेआउट घनत्व', reset:'डिजाइन पूर्ववत्', settingsHint:'यी सेटिङले पढ्ने दृश्य मात्र बदल्छन्, सामग्रीको अर्थ बदल्दैनन्।', eyebrow:'सिक्नुहोस् · बुझ्नुहोस् · समावेश गर्नुहोस्', heroTitle:'विकासात्मक, मानसिक स्वास्थ्य र बौद्धिक अपाङ्गता बुझ्नुहोस्', heroLede:'परिभाषा, भिन्नता, सह-अवस्थिति, मूल्याङ्कन र व्यावहारिक सहयोगबारे व्यवस्थित मार्गदर्शिका।', tagEvidence:'प्रमाणमा आधारित', tagAccessible:'पहुँचयोग्यतालाई प्राथमिकता', tagMultilingual:'बहुभाषिक तयारी', contents:'विषयसूची',
      navOverview:'सारांश', navDevelopmental:'विकासात्मक अपाङ्गता', navMental:'मानसिक स्वास्थ्य अवस्था', navIntellectual:'बौद्धिक अपाङ्गता', navOverlap:'आपसी सम्बन्ध', navAssessment:'मूल्याङ्कन', navSupport:'सहयोग र समायोजन', navGlossary:'शब्दावली र स्रोत', sidebarNote:'पहिले सारांश पढ्नुहोस्, त्यसपछि प्रत्येक विषय अन्वेषण गर्नुहोस्। दृश्य सेटिङ कुनै पनि समयमा बदल्न सकिन्छ।', breadcrumb:'अध्ययन मार्गदर्शिका / यहाँबाट सुरु गर्नुहोस्', startHere:'यहाँबाट सुरु गर्नुहोस्', readingHelp:'पढ्ने सहयोग', readingHelpTitle:'शब्दावलीबारे सूचना', readingHelpText:'देश, निदान प्रणाली र समुदायअनुसार शब्द फरक हुन सक्छन्। यो मार्गदर्शिकाले सामान्य चिकित्सकीय अवधारणा व्याख्या गर्छ; निदान गर्दैन।',
      welcomeEyebrow:'विवरणअघि समग्र नक्सा', welcomeTitle:'सम्बन्धित तीन विचार, तर तीन फरक अर्थ।', welcomeText:'विकासात्मक अपाङ्गता विकास अवधिमा सुरु हुने र दैनिक जीवनमा असर पार्न सक्ने अवस्थाहरूको व्यापक शब्द हो। स्नायु-विकाससम्बन्धी विकार चिकित्सकीय वर्गीकरण हो। मानसिक स्वास्थ्य अवस्थाले सोच, भावना वा व्यवहारमा चिकित्सकीय रूपमा महत्त्वपूर्ण परिवर्तन जनाउँछ। बौद्धिक अपाङ्गता एक विशिष्ट स्नायु-विकास अवस्था हो।', beginOverview:'सारांशबाट सुरु गर्नुहोस्', readingTime:'पढ्न करिब १५–२० मिनेट', quickOneTitle:'विकास', quickOneText:'अवस्था कहिले सुरु हुन्छ र विकास तथा दैनिक जीवनमा कसरी असर गर्छ।', quickTwoTitle:'मानसिक स्वास्थ्य', quickTwoText:'मूड, सोच वा व्यवहारका परिवर्तनले स्वास्थ्यमा पार्ने असर।', quickThreeTitle:'बौद्धिक', quickThreeText:'बौद्धिक कार्यक्षमता र अनुकूलन सीपलाई सँगै विचार गरिन्छ।', importantLabel:'महत्त्वपूर्ण:', welcomeFootnote:'यी विवरण शैक्षिक उद्देश्यका लागि हुन्। प्रत्येक व्यक्ति फरक हुन्छ; निदान वा चित्रबाट मात्र सहयोगको आवश्यकता अनुमान गर्न सकिँदैन।', loading:'विषय लोड हुँदैछ…', footerText:'शैक्षिक स्रोत, निदान होइन', footerUpdated:'सामग्री समीक्षा: डिसेम्बर २०२६', fallback:'यो विषय हाल अंग्रेजीमा उपलब्ध छ। यस भाषाको अनुवाद अझै थपिएको छैन।', fallbackShort:'केही इन्टरफेस अनुवाद गरिएका छन्, तर लेख हाल अंग्रेजीमा देखाइएको छ।'
    }
  };

  const pageKeys = {
    overview:'navOverview', developmental:'navDevelopmental', 'mental-health':'navMental', intellectual:'navIntellectual',
    overlap:'navOverlap', assessment:'navAssessment', support:'navSupport', glossary:'navGlossary'
  };

  const englishTerms = [
    ['Adaptive behaviour','Everyday conceptual, social, and practical skills used to meet ordinary life demands.'],
    ['Co-occurrence','When two or more conditions are present in the same person; it does not prove that one caused another.'],
    ['Developmental period','The stage of life during which developmental abilities emerge; the exact age range depends on the diagnostic framework.'],
    ['Executive functions','Mental processes involved in planning, initiating, organising, remembering, monitoring, and switching tasks.'],
    ['Intellectual functioning','Reasoning, learning, problem-solving, planning, and related cognitive abilities.'],
    ['Neurodevelopmental disorder','A clinical grouping of conditions whose core features involve development of intellectual, motor, language, attention, or social functions.'],
    ['Reasonable accommodation','A context-specific adjustment that helps a person access education, work, services, or participation on an equitable basis.'],
    ['Diagnostic overshadowing','When a new symptom or health concern is incorrectly attributed to an existing disability or diagnosis.'],
    ['Sensory processing','How a person detects, organises, and responds to sensory information such as sound, light, touch, and movement.'],
    ['Supported decision-making','Assistance that helps a person understand options and express their own will and preferences.'],
    ['Working memory','The limited-capacity system used to hold and work with information for a short period.'],
    ['Person-centred support','Support planned around an individual’s goals, preferences, context, strengths, and needs.']
  ].map(([term, definition]) => ({ term, definition }));

  const japaneseTerms = [
    ['適応行動','日常生活を送るために用いる概念的、社会的、実用的な技能。'],
    ['併存','一人の人に2つ以上の状態が存在すること。一方が他方の原因である証拠にはならない。'],
    ['発達期','発達に関する能力が形成される時期。具体的な年齢範囲は診断体系によって異なる。'],
    ['実行機能','計画、着手、整理、記憶、確認、作業の切り替えなどに関係する認知機能。'],
    ['知的機能','推論、学習、問題解決、計画などに関係する認知能力。'],
    ['神経発達症','知的、運動、言語、注意、社会的機能などの発達が中心的に関係する臨床上の分類。'],
    ['合理的配慮','教育、仕事、サービス、社会参加を公平に利用できるようにする個別の調整。'],
    ['診断の影に隠すこと','新しい症状や健康問題を、既存の障害や診断のせいだと誤って判断すること。'],
    ['感覚処理','音、光、触覚、動きなどの感覚情報を受け取り、整理し、反応する過程。'],
    ['意思決定支援','本人が選択肢を理解し、自分の意思や希望を表現できるようにする支援。'],
    ['ワーキングメモリ','短時間、情報を保持しながら処理するための容量に限りのある記憶機能。'],
    ['本人中心の支援','本人の目標、希望、生活環境、強み、ニーズを中心に計画する支援。']
  ].map(([term, definition]) => ({ term, definition }));

  function appShell() {
    return { settingsOpen: false };
  }
  window.appShell = appShell;

  function currentLocale() {
    const select = document.getElementById('language');
    return select ? select.value : 'en';
  }

  function articleLocale(locale) {
    return locale === 'ja' ? 'ja' : 'en';
  }

  function urlForPage(page) {
    return `content/${articleLocale(currentLocale())}/${page}.html`;
  }

  function translateInterface() {
    const locale = currentLocale();
    const dict = dictionaries[locale] || dictionaries.en;
    document.documentElement.lang = locale === 'zh' ? 'zh-Hans' : locale;

    document.querySelectorAll('[data-i18n]:not(a[data-page])').forEach((element) => {
      const key = element.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) element.textContent = dict[key];
    });

    document.querySelectorAll('a[data-page]').forEach((link) => {
      const page = link.dataset.page;
      const key = pageKeys[page];
      if (!key) return;
      const number = link.querySelector('span');
      const numberText = number ? number.textContent : null;
      link.setAttribute('href', urlForPage(page));
      link.setAttribute('hx-get', urlForPage(page));
      if (link.closest('#topic-nav')) {
        link.replaceChildren();
        const index = document.createElement('span');
        index.textContent = numberText || '';
        link.append(index, document.createTextNode(dict[key]));
      } else {
        link.replaceChildren(document.createTextNode(`${dict[key]} `));
        const arrow = document.createElement('span');
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '→';
        link.append(arrow);
      }
      if (link.closest('#topic-nav')) {
        if (window.activePage === page) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      }
    });

    const label = document.getElementById('current-section-label');
    if (label && window.activePage && pageKeys[window.activePage]) label.textContent = dict[pageKeys[window.activePage]];
    if (window.activePage && document.getElementById('content')?.querySelector('.article-header')) {
      const pagePath = urlForPage(window.activePage);
      if (window.htmx) {
        window.htmx.ajax('GET', pagePath, { target: '#content', swap: 'innerHTML' });
      }
    }
  }

  function setActivePage(page) {
    window.activePage = page;
    document.querySelectorAll('#topic-nav a[data-page]').forEach((link) => {
      const active = link.dataset.page === page;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    const label = document.getElementById('current-section-label');
    const dict = dictionaries[currentLocale()] || dictionaries.en;
    if (label && pageKeys[page]) label.textContent = dict[pageKeys[page]];
  }

  function addFallbackNotice(container) {
    const locale = currentLocale();
    if (locale === 'en' || locale === 'ja') return;
    const dict = dictionaries[locale] || dictionaries.en;
    const notice = document.createElement('aside');
    notice.className = 'locale-fallback';
    notice.textContent = dict.fallback;
    container.prepend(notice);
  }

  function renderMermaid(container) {
    if (!window.mermaid) return;
    const nodes = [...container.querySelectorAll('.mermaid')];
    if (!nodes.length) return;
    try {
      window.mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'base', flowchart: { htmlLabels: false, curve: 'basis' } });
      window.mermaid.run({ nodes }).catch((error) => console.warn('Mermaid rendering issue:', error));
    } catch (error) {
      console.warn('Mermaid could not render this diagram:', error);
    }
  }

  function renderCharts(container) {
    const canvas = container.querySelector('#adaptiveDomainsChart');
    if (!canvas || !window.Chart) return;
    if (window.adaptiveChart) {
      window.adaptiveChart.destroy();
      window.adaptiveChart = null;
    }
    const locale = currentLocale();
    const labels = locale === 'ja'
      ? ['概念的領域', '社会的領域', '実用的領域']
      : ['Conceptual', 'Social', 'Practical'];
    window.adaptiveChart = new window.Chart(canvas, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{
          data: [1, 1, 1],
          backgroundColor: ['#547bd0', '#6aa58d', '#d5a04d'],
          borderColor: ['#ffffff', '#ffffff', '#ffffff'],
          borderWidth: 3,
          hoverOffset: 7
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '62%',
        animation: { duration: 450 },
        plugins: {
          legend: { position: 'bottom', labels: { color: getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#192437', padding: 16, usePointStyle: true, pointStyle: 'circle' } },
          tooltip: { callbacks: { label: (context) => `${context.label}: illustrative category (not a score)` } }
        }
      }
    });
  }

  function renderGlossary(container) {
    const root = container.querySelector('#glossary-vue');
    if (!root || !window.Vue || root.dataset.mounted === 'true') return;
    root.dataset.mounted = 'true';
    const terms = currentLocale() === 'ja' ? japaneseTerms : englishTerms;
    if (window.glossaryApp) window.glossaryApp.unmount();
    const app = window.Vue.createApp({
      data() { return { query: '', terms }; },
      computed: {
        filteredTerms() {
          const query = this.query.toLocaleLowerCase();
          if (!query) return this.terms;
          return this.terms.filter((term) => `${term.term} ${term.definition}`.toLocaleLowerCase().includes(query));
        }
      }
    });
    app.mount(root);
    window.glossaryApp = app;
  }

  function enhanceContent(container) {
    if (!container) return;
    addFallbackNotice(container);
    renderMermaid(container);
    renderCharts(container);
    renderGlossary(container);
    const heading = container.querySelector('.article-header h2');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }

  function applyDesignSettings() {
    const root = document.documentElement;
    const pairs = [
      ['theme', 'data-theme'], ['font-family', 'data-font'], ['font-style', 'data-font-style'],
      ['text-size', 'data-text-size'], ['density', 'data-density']
    ];
    pairs.forEach(([id, attribute]) => {
      const control = document.getElementById(id);
      if (control) root.setAttribute(attribute, control.value);
    });
    const themeColor = getComputedStyle(root).getPropertyValue('--page').trim();
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta && themeColor) themeMeta.setAttribute('content', themeColor);
  }

  function init() {
    const language = document.getElementById('language');
    if (language) language.addEventListener('change', translateInterface);

    ['theme', 'font-family', 'font-style', 'text-size', 'density'].forEach((id) => {
      const control = document.getElementById(id);
      if (control) control.addEventListener('change', applyDesignSettings);
    });

    const reset = document.getElementById('reset-design');
    if (reset) reset.addEventListener('click', () => {
      const defaults = { theme: 'light', 'font-family': 'sans', 'font-style': 'normal', 'text-size': 'normal', density: 'comfortable' };
      Object.entries(defaults).forEach(([id, value]) => { document.getElementById(id).value = value; });
      applyDesignSettings();
    });

    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[data-page]');
      if (link) setActivePage(link.dataset.page);
    });

    document.addEventListener('htmx:beforeSwap', (event) => {
      if (event.detail?.target?.id === 'content') {
        if (window.adaptiveChart) { window.adaptiveChart.destroy(); window.adaptiveChart = null; }
        if (window.glossaryApp) { window.glossaryApp.unmount(); window.glossaryApp = null; }
      }
    });
    document.addEventListener('htmx:beforeRequest', (event) => {
      const target = event.detail?.target;
      if (target?.id === 'content') target.setAttribute('aria-busy', 'true');
    });
    document.addEventListener('htmx:afterSwap', (event) => {
      const target = event.detail?.target;
      if (target?.id === 'content') {
        target.setAttribute('aria-busy', 'false');
        enhanceContent(target);
      }
    });
    document.addEventListener('htmx:responseError', (event) => {
      const target = event.detail?.target;
      if (target?.id === 'content') {
        target.setAttribute('aria-busy', 'false');
        target.innerHTML = '<div class="caution-card"><strong>Unable to load this topic.</strong><p>Check that the project is being served from a local web server and that the content file exists. Do not open index.html directly with a file:// URL.</p></div>';
      }
    });

    if (window.htmx) {
      window.htmx.config.defaultSwapStyle = 'innerHTML';
      window.htmx.config.historyCacheSize = 10;
    }
    translateInterface();
    applyDesignSettings();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

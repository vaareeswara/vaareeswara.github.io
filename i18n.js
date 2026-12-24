// Language switching: English text lives in the HTML; other languages are listed here by key.
// Each translatable element carries data-i18n="key". Missing keys fall back to English.
(() => {
  const STORAGE_KEY = 'vaareeswara-lang';
  const DEFAULT_LANG = 'en';

  const translations = {
    te: {
      // Navigation and footer
      'nav.home': 'హోమ్',
      'nav.about': 'మా గురించి',
      'nav.members': 'ట్రస్ట్ సభ్యులు',
      'nav.team': 'సహాయక బృందం',
      'nav.work': 'మా సేవలు',
      'nav.events': 'కార్యక్రమాలు & దాతృత్వం',
      'nav.contact': 'సంప్రదించండి',
      'header.blessing': '<span class="blessing-name">శ్రీ శ్రీ రాజయోగి<br>సిద్ధేశ్వర మహారాజ్</span> <span class="blessing-lead">వారి ఆశీస్సులతో</span>',
      'footer.tagline': 'ఆధ్యాత్మికత · సేవ · సమాజం',

      // Home: hero and carousel
      'hero.eyebrow': '<span></span> విశ్వాసంతో, లక్ష్యంతో సేవ',
      'hero.title': 'మానవ సేవకు<br><em>పవిత్ర మార్గం.</em>',
      'hero.lead': 'నైతిక విలువలతో, ఆధ్యాత్మిక వికాసానికి, కరుణతో కూడిన సేవకు, సమాజ శ్రేయస్సుకు మార్గాలను ఏర్పరుస్తున్నాము.',
      'initiatives.title': 'ఆచరణలో సేవ',
      'work.temples': 'ఆలయాల పునరుద్ధరణ',
      'work.ponds': 'చెరువుల పునరుద్ధరణ',
      'work.pooja': '“నిత్య పూజా విధానం”పై ఉచిత శిక్షణా తరగతులు',
      'work.yoga': 'ఉచిత యోగా తరగతులు',
      'work.education': 'ఉచిత విద్యకు చేయూత',

      // Home: about, work, members, events, contact
      'about.eyebrow': '<span></span> మా గురించి',
      'about.title': 'మన మూలాలు. మన బలం.<br>మన కర్తవ్యం.',
      'about.summary': 'మన సంస్కృతిని, ఆచారాలను కాపాడి, వాటిని సజీవంగా, అర్థవంతంగా భావి తరాలకు అందించడమే వారీశ్వర ఆధ్యాత్మిక ట్రస్ట్ ధ్యేయం.',
      'about.more': 'మా పూర్తి కథ చదవండి <span>→</span>',
      'work.eyebrow': '<span></span> మా సేవలు',
      'work.title': 'కార్యరూపంలో సేవ.',
      'work.caption': 'గుంటి గంగ వద్ద కోనేరు పునరుద్ధరణ',
      'members.eyebrow': '<span></span> ట్రస్ట్ సభ్యులు',
      'members.title': 'మా ధర్మకర్తలు',
      'team.eyebrow': '<span></span> సహాయక బృందం',
      'team.title': 'మా సహాయక బృందం',
      // Member names
      'name.nagarjunaReddy': 'మారం నాగార్జున రెడ్డి',
      'name.jayaramiReddy': 'మారం జయరామి రెడ్డి',
      'name.brahmaReddy': 'మారం బ్రహ్మ రెడ్డి',
      'name.peddiReddy': 'మారం పెద్ది రెడ్డి',
      'name.mallikarjunaReddy': 'మారం మల్లికార్జున రెడ్డి',
      'name.rajasekharaReddy': 'మారం రాజశేఖర రెడ్డి',
      'name.chandrasekharaReddy': 'మేడగం చంద్రశేఖర రెడ్డి',
      'name.jagadeeswari': 'మారం జగదీశ్వరి',
      'name.anuradha': 'మారం అనురాధ',
      'name.rajani': 'మారం రజని',
      'name.jyothi': 'మారం జ్యోతి',
      'name.venkateswaraReddy': 'కైపు వెంకటేశ్వర రెడ్డి',
      'name.guravaReddy': 'ఇడమకంటి గురవా రెడ్డి',
      'name.nagalakshmi': 'తూము నాగలక్ష్మి',
      'name.anjiReddy': 'బొడ్డు అంజి రెడ్డి',
      'role.managingTrustee': 'మేనేజింగ్ ట్రస్టీ (ఛైర్మన్)',
      'role.treasurer': 'కోశాధికారి',
      'role.workIncharge': 'పనుల ఇన్‌చార్జ్',
      'role.member': 'సభ్యులు',
      'role.itSocial': 'ఐటీ & సోషల్ మీడియా',
      'role.construction': 'నిర్మాణం',
      'role.revenue': 'రెవెన్యూ',
      'role.design': 'డిజైన్ & అలంకరణ',
      'role.interior': 'ఇంటీరియర్',
      'role.coTreasurer': 'సహ కోశాధికారి',
      'role.civilEngineer': 'సివిల్ ఇంజనీర్',
      'role.itPromotions': 'ఐటీ & ప్రచారం',
      'role.poojaEvents': 'ఇన్‌చార్జ్ – పూజా కార్యక్రమాలు',
      'role.healthEnvironment': 'ఆరోగ్యం & పర్యావరణం',
      'events.eyebrow': '<span></span> కార్యక్రమాలు & దాతృత్వం',
      'events.soon': 'త్వరలో',
      'contact.eyebrow': '<span></span> సంప్రదించండి',
      'contact.email': 'ఇమెయిల్ పంపండి <span>→</span>',
      'contact.facebook': 'ఫేస్‌బుక్ <span>↗</span>',

      // About page
      'about.pageTitle': 'మా గురించి | Vaareeswara',
      'about.purpose': 'వారీశ్వర ఆధ్యాత్మిక ట్రస్ట్ ఉన్నది ఒకే ఒక లక్ష్యం కోసం: <strong>మన సంస్కృతిని, ఆచారాలను కాపాడి, వాటిని సజీవంగా, అర్థవంతంగా భావి తరాలకు అందించడం.</strong>',
      'about.why': 'మనం ఎందుకు కాపాడాలి',
      'about.why1': 'మన పూర్వీకులు మనకు కట్టడాలు, జ్ఞాపకాల కంటే ఎక్కువే ఇచ్చారు. వారు మనకు ఒక జీవన విధానాన్ని ఇచ్చారు.',
      'about.why2': 'తెల్లవారుజామున వెలిగించే దీపంలో వారు మనకు శాంతిని ఇచ్చారు. యోగాలో, క్రమశిక్షణతో కూడిన జీవనంలో ఆరోగ్యాన్ని ఇచ్చారు. మన కథలు, పండుగలు, ప్రార్థనలలో జీవితంలోని ప్రతి దశకు స్ఫూర్తిని ఇచ్చారు.',
      'about.why3': 'ఒక సంప్రదాయం ఒక్క రోజులో కనుమరుగవదు. ఒక తరం తర్వాతి తరానికి నేర్పడం మరచిపోయినప్పుడు అది మసకబారుతుంది. మేము గుర్తుంచుకోవడానికి, ఆచరించడానికి, నేర్పడానికి సంకల్పించాము.',
      'about.what': 'మేము ఏమి చేస్తాము',
      'about.temples': 'మేము ఆలయాలు నిర్మిస్తాము.',
      'about.templesText': 'ఆలయం అంటే ఒక సమాజం కలిసి ప్రార్థించే, కలిసే, కలిసి ఎదిగే చోటు. రాబోయే తరాలకు సేవ చేసే పవిత్ర స్థలాలను నిర్మించడానికి మేము కృషి చేస్తున్నాము.',
      'about.culture': 'మేము సంస్కృతిని ప్రజల వద్దకు తీసుకువెళ్తాము.',
      'about.verse1': 'మాతృదేవో భవ। పితృదేవో భవ। ఆచార్యదేవో భవ। అతిథిదేవో భవ॥',
      'about.verse1Meaning': 'తల్లిని, తండ్రిని, గురువును, అతిథిని దైవంగా గౌరవించండి.',
      'about.cultureText': 'సేవ, ఆధ్యాత్మిక ప్రవచనాల ద్వారా మన విలువలను నిత్య జీవితంలోకి తీసుకువెళ్లి, దాని సవాళ్లను ఎదుర్కొనే ధైర్యాన్ని మేల్కొలుపుతాము.',
      'about.body': 'మేము శరీరాన్ని, మనస్సును బలపరుస్తాము.',
      'about.verse2': 'అహింసా పరమో ధర్మః। ధర్మహింసా తథైవ చ॥',
      'about.verse2Meaning': 'అహింసయే పరమ ధర్మం; ధర్మ రక్షణ కోసం బలప్రయోగం కూడా అంతే ధర్మం.',
      'about.bodyText': 'మా యోగా తరగతులు ఆరోగ్యాన్ని, అంతరంగ ప్రశాంతతను పెంపొందిస్తాయి. మా ఆత్మరక్షణ శిక్షణ ఆత్మవిశ్వాసాన్ని, క్రమశిక్షణను, ధర్మం కోసం పోరాట స్ఫూర్తిని పెంపొందిస్తుంది.',
      'about.walk': 'మాతో కలిసి నడవండి',
      'about.walkText': 'మీ సమయాన్ని, మీ నైపుణ్యాలను లేదా మీ సహకారాన్ని అందించండి. మీరు ఎవరైనా, ఇక్కడ మీకు స్థానం ఉంది.',
      'about.closing': '<strong>మన పూర్వీకులు మన కోసం కాపాడిన దానిని, మన పిల్లల కోసం మనం కాపాడుదాం.</strong>',
    },
  };

  const elements = [...document.querySelectorAll('[data-i18n]')];
  elements.forEach((element) => {
    element.dataset.i18nEn = element.innerHTML;
    element.dataset.i18nEnLang = element.getAttribute('lang') || '';
  });
  const buttons = [...document.querySelectorAll('.lang-switch [data-lang]')];

  const applyLanguage = (lang) => {
    const strings = translations[lang] || {};
    elements.forEach((element) => {
      const translated = strings[element.dataset.i18n];
      element.innerHTML = translated ?? element.dataset.i18nEn;
      // Text whose language differs from the page (e.g. Sanskrit in Telugu script) names it in data-i18n-lang.
      const elementLang = translated !== undefined && element.dataset.i18nLang ? element.dataset.i18nLang : element.dataset.i18nEnLang;
      if (elementLang) element.setAttribute('lang', elementLang); else element.removeAttribute('lang');
    });
    document.documentElement.lang = lang;
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
  };

  const savedLanguage = () => {
    try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const lang = button.dataset.lang;
      applyLanguage(lang);
      try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* storage unavailable: choice lasts for this page only */ }
    });
  });

  const initial = savedLanguage();
  if (initial && initial !== DEFAULT_LANG && translations[initial]) applyLanguage(initial);
})();

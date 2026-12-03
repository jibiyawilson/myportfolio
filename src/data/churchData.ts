export type Language = 'ml' | 'en';

export const STITCH_IMAGES = {
  heavenlyCloudsHero:
    'https://lh3.googleusercontent.com/aida/ALJJyrDG-FV_V8mQ_yCJVbpjR66yLTTB4V9Wjcm_0ylK9GUGIpO3ZmFnw_yry8kVewKZPM1S7iCsBm9wUpl-g3fJ6ebtH1NC4MOxQkrszNLO2V63Wx1IndXfAAOHxvsY3nhNYa7JmaTaZDlIgrbL5Fo0jGPqzw4-Sar9x2r38zTyDxHBZhwoNdJi32JRH3ugMdRclzoE_UixdHmBLu_xa5HNhaeEX8fw4g39v2t8VAngZ8plHt8eZHrJ6wSce5fcQw0h',
  softCloudVeil:
    'https://lh3.googleusercontent.com/aida/ALJJyrAaY9PUM7NK1tzB1wZ8zot3-nUgwKshCSDKXV-Q49W148OTxvrKITwV2L_ar6O68nMSDg74u6QKrLkSv06IsiO0UwmpKlGNCQ1V8d0R-Y4HXa4AoicNPi1azH6iv5SfIIsOLlS9I0tUycK0aePi6bNSWqoHfa7ZU_tCeUqPaHaN0GCV63w9-hNuLUaQ0RtiWmmDzAAajzqBbEXLBzHpgeTtCj6xSBWPFURAdJNU-y4Jbq9kiJ-ADB8eWw',
  sacredAltarLight:
    'https://lh3.googleusercontent.com/aida/ALJJyrBcTEVisax5hOfkhoTGhaW1QNup9ujm1Dtd-pNWX2xsLR2npLH9cQGB0aHrZpUeBg7gv9h0RECAoaTOYjzrHwcWPiBqo1MjsOkWumhwPAfPgxT0XOJnsygiwsTAAVVTBfPrhvncbDP1eimaeT4CEZosuZAai1OpDstNgzcUZNfKAwYOcokq7IyB20LhFxydSmXtXm8VgkSRrywLtz6NAizBEMl9m-RjP1Fl3kiYvWWLwWFIUL_GGkU_D-Xr',
  keralaFeastLight:
    'https://lh3.googleusercontent.com/aida/ALJJyrD6HGSS1OYr0uvKXJ-kvVcHW11sTVCTGyObZ9p9Rt-Hvudbv42mWvyxdUVccFA-lpzw8fdMNxF0prKk9C-vjB6kbjnHGWVbyE-9VORdLoBwngkClPsfQOfATZOTqEBli4LkQ3otScmWKyOs9ZjszsOFHlB-1Bd1j0rJe7Ez5n8ljAZ0N99tYLpczDVPy8sA2Is6jo7HxmXWQJDBsDQ1CMmRltWQDmJFgQuiEX9BW8KNIFYGXswq5Bn6ai1JJw',
  cloudOverlayPng: '/images/cloud-overlay.png',
} as const;

export interface TranslationDictionary {
  navBrandTitle: string;
  navBrandSubtitle: string;
  navHome: string;
  navLeadership: string;
  navQurbana: string;
  navOrgs: string;
  navGallery: string;
  navContact: string;
  heroBadge: string;
  heroTitle: string;
  heroLocation: string;
  heroTagline: string;
  heroBtnDiscover: string;
  heroBtnContact: string;
  heroPhotoTitle: string;
  heroPhotoNote: string;
  heroPhotoCaption: string;
  scrollCue: string;
  welcomeEyebrow: string;
  welcomeHeading: string;
  welcomePara1: string;
  welcomePara2: string;
  welcomeCard1Title: string;
  welcomeCard1Desc: string;
  welcomeCard2Title: string;
  welcomeCard2Desc: string;
  aboutEyebrow: string;
  aboutHeading: string;
  aboutIntro: string;
  timeline1Tag: string;
  timeline1Title: string;
  timeline1Desc: string;
  timeline2Tag: string;
  timeline2Title: string;
  timeline2Desc: string;
  timeline3Tag: string;
  timeline3Title: string;
  timeline3Desc: string;
  aboutPhotoCaption: string;
  aboutPillarTitle: string;
  aboutPillar1: string;
  aboutPillar2: string;
  aboutPillar3: string;
  leadershipEyebrow: string;
  leadershipHeading: string;
  leadershipSub: string;
  photoPlaceholderLabel: string;
  roleVicar: string;
  nameVicar: string;
  descVicar: string;
  roleTrustee: string;
  nameTrustee: string;
  descTrustee: string;
  roleSecretary: string;
  nameSecretary: string;
  descSecretary: string;
  roleCommittee: string;
  nameCommittee: string;
  descCommittee: string;
  qurbanaEyebrow: string;
  qurbanaHeading: string;
  qurbanaNote: string;
  qurbanaEditBtn: string;
  scheduleEditorTitle: string;
  scheduleResetBtn: string;
  scheduleSaveBtn: string;
  orgsEyebrow: string;
  orgsHeading: string;
  orgsSub: string;
  eventsEyebrow: string;
  eventsHeading: string;
  eventsSub: string;
  contactEyebrow: string;
  contactHeading: string;
  contactChurchName: string;
  contactAddressLabel: string;
  contactAddressValue: string;
  contactPhoneLabel: string;
  contactPhoneValue: string;
  contactWhatsappLabel: string;
  contactWhatsappValue: string;
  contactEmailLabel: string;
  contactEmailValue: string;
  contactDirectionsBtn: string;
  contactMapTitle: string;
  contactMapDesc: string;
  officeHoursTitle: string;
  officeHoursDesc: string;
  galleryEyebrow: string;
  galleryHeading: string;
  footerChurchName: string;
  footerLocation: string;
  footerDesc: string;
  footerTagline: string;
  footerQuickLinks: string;
  footerConnectTitle: string;
  footerContactPlaceholder: string;
  footerCopyright: string;
  footerCraftNote: string;
  modalCloseBtn: string;
  readMore: string;
  moreInfo: string;
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  ml: {
    navBrandTitle: 'ബെത്‌ലഹേം സെന്റ് മർത്ത മറിയം സുറിയാനി പള്ളി',
    navBrandSubtitle: 'തളക്കോട്, കേരളം',
    navHome: 'ഹോം',
    navLeadership: 'ആത്മീയ നേതൃത്വം',
    navQurbana: 'വിശുദ്ധ കുർബാന',
    navOrgs: 'സംഘടനകൾ',
    navGallery: 'ഗാലറി',
    navContact: 'ബന്ധപ്പെടുക',
    heroBadge: 'ബെത്‌ലഹേം സെന്റ് മർത്ത മറിയം സുറിയാനി പള്ളി, തളക്കോട്',
    heroTitle: 'ബെത്‌ലഹേം സെന്റ് മർത്ത മറിയം സുറിയാനി പള്ളി',
    heroLocation: 'തളക്കോട്, കേരളം',
    heroTagline:
      'വിശ്വാസത്തിലും സ്നേഹത്തിലും കൂട്ടായ്മയിലും ഒരുമിച്ച്. സ്വർഗ്ഗീയ സമാധാനത്തിന്റെയും പ്രാർത്ഥനയുടെയും വിശുദ്ധ കൂട്ടായ്മയിലേക്ക് സ്വാഗതം.',
    heroBtnDiscover: 'ഞങ്ങളുടെ പള്ളിയെ അറിയാം',
    heroBtnContact: 'ബന്ധപ്പെടുക',
    heroPhotoTitle: 'ഔദ്യോഗിക പള്ളി ചിത്രം',
    heroPhotoNote:
      'ബെത്‌ലഹേം സെന്റ് മർത്ത മറിയം സുറിയാനി പള്ളി, തളക്കോടിന്റെ യഥാർത്ഥ ചിത്രം ഇവിടെ നൽകുന്നതാണ്.',
    heroPhotoCaption: 'ബെത്‌ലഹേം സെന്റ് മർത്ത മറിയം സുറിയാനി പള്ളി, തളക്കോട്',
    scrollCue: 'വിവരങ്ങൾക്കായി താഴേക്ക് സ്ക്രോൾ ചെയ്യുക',
    welcomeEyebrow: 'സ്വാഗതം • Peace Be With You',
    welcomeHeading: 'ഞങ്ങളുടെ ദേവാലയത്തിലേക്ക് സ്വാഗതം',
    welcomePara1:
      'ബെത്‌ലഹേം സെന്റ് മർത്ത മറിയം സുറിയാനി പള്ളി, തളക്കോടിന്റെ ഔദ്യോഗിക വെബ്സൈറ്റിലേക്ക് ഏവർക്കും ഹൃദയം നിറഞ്ഞ സ്വാഗതം. പരിശുദ്ധ ദൈവമാതാവിന്റെ മദ്ധ്യസ്ഥതയിലും പ്രാർത്ഥനയുടെ അന്തരീക്ഷത്തിലും ആത്മീയ സമാധാനം കണ്ടെത്തുന്ന ഒരു വിശ്വാസ സമൂഹമാണ് ഞങ്ങളുടേത്.',
    welcomePara2:
      'പ്രാർത്ഥനയിലും വിശുദ്ധ കുർബാനയിലും സ്നേഹകൂട്ടായ്മയിലും ഒത്തുചേർന്ന്, തലമുറകളിലൂടെ കൈമാറി വന്ന പൗരാണിക വിശ്വാസ പാരമ്പര്യം തളക്കോട് ഇടവക കാത്തുസൂക്ഷിക്കുന്നു.',
    welcomeCard1Title: 'ആത്മീയ കൂട്ടായ്മ',
    welcomeCard1Desc: 'പ്രാർത്ഥനയിലും സ്നേഹത്തിലും ഒന്നിച്ച ഇടവക കുടുംബം.',
    welcomeCard2Title: 'പരിശുദ്ധ മർത്ത മറിയം',
    welcomeCard2Desc: 'ഇടവകയുടെ മദ്ധ്യസ്ഥയും അഭയസ്ഥാനവുമായ ദൈവമാതാവ്.',
    aboutEyebrow: 'പാരമ്പര്യവും വിശ്വാസവും',
    aboutHeading: 'ഞങ്ങളുടെ പള്ളിയെക്കുറിച്ച്',
    aboutIntro:
      'ബെത്‌ലഹേം സെന്റ് മർത്ത മറിയം സുറിയാനി പള്ളി, തളക്കോടിന്റെ വിശ്വാസ പാരമ്പര്യവും ആത്മീയ യാത്രയും.',
    timeline1Tag: 'സ്ഥാപനവും ചരിത്രവും • ചരിത്രരേഖ',
    timeline1Title: 'ഇടവകയുടെ സ്ഥാപനവും പൈതൃകവും',
    timeline1Desc:
      '[ഇടവകയുടെ സ്ഥാപിത വർഷം, പൂർവ്വികരുടെ ത്യാഗപൂർണ്ണമായ ചരിത്രം, ദേവാലയ നിർമ്മാണ നാഴികക്കല്ലുകൾ എന്നിവയുടെ ഔദ്യോഗിക ചരിത്ര വിവരങ്ങൾ ഇടവക ഓഫീസിൽ നിന്നും ലഭിക്കുന്ന മുറയ്ക്ക് ഇവിടെ ചേർക്കുന്നതാണ്.]',
    timeline2Tag: 'വിശ്വാസ പാരമ്പര്യം • ആരാധനാ ക്രമം',
    timeline2Title: 'പരിശുദ്ധ ദൈവമാതാവും വിശ്വാസ പാരമ്പര്യവും',
    timeline2Desc:
      'പരിശുദ്ധ മർത്ത മറിയത്തിന്റെ നാമധേയത്തിൽ പ്രതിഷ്ഠിക്കപ്പെട്ട ഈ ദേവാലയം, വിശുദ്ധ ആരാധനാ ക്രമങ്ങളും പൗരാണിക വിശ്വാസ പാരമ്പര്യങ്ങളും ഭക്ത്യാദരപൂർവ്വം പിന്തുടരുന്നു.',
    timeline3Tag: 'ദൗത്യവും ദർശനവും',
    timeline3Title: 'ദൗത്യം, ദർശനം & ഇടവക സമൂഹം',
    timeline3Desc:
      'ക്രിസ്തുവിന്റെ സ്നേഹത്തിലും സമാധാനത്തിലും അധിഷ്ഠിതമായ ആത്മീയ വളർച്ച, ജീവകാരുണ്യ പ്രവർത്തനങ്ങൾ, യുവജന-കുടുംബ ശാക്തീകരണം എന്നിവയിലൂടെ സമൂഹത്തിന് വെളിച്ചമായി നിലകൊള്ളുക എന്നതാണ് ഞങ്ങളുടെ ദൗത്യം.',
    aboutPhotoCaption: 'ആത്മീയ പാരമ്പര്യത്തിന്റെയും ഭക്തിയുടെയും പ്രതീകങ്ങൾ',
    aboutPillarTitle: 'പ്രധാന ആത്മീയ സ്തംഭങ്ങൾ',
    aboutPillar1: 'വിശുദ്ധ കുർബാനയും സുറിയാനി ആരാധനാ ക്രമങ്ങളും',
    aboutPillar2: 'പരിശുദ്ധ മർത്ത മറിയത്തിന്റെ മദ്ധ്യസ്ഥ പ്രാർത്ഥന',
    aboutPillar3: 'ഇടവകാംഗങ്ങളുടെ സ്നേഹകൂട്ടായ്മയും സേവനവും',
    leadershipEyebrow: 'ഇടവക ഭരണസമിതി • Parish Administration',
    leadershipHeading: 'ആത്മീയ നേതൃത്വം',
    leadershipSub:
      'ഇടവകയുടെ ആത്മീയവും ഭരണപരവുമായ കാര്യങ്ങൾക്ക് നേതൃത്വം നൽകുന്ന ഭാരവാഹികൾ. (ഔദ്യോഗിക പേരുകളും ചിത്രങ്ങളും ഉടൻ ചേർക്കുന്നതാണ്.)',
    photoPlaceholderLabel: 'ചിത്രം ഉടൻ ചേർക്കും',
    roleVicar: 'വികാരി • Vicar',
    nameVicar: '[വികാരിയുടെ പേര്]',
    descVicar:
      'ഇടവകയുടെ ആത്മീയ നേതൃത്വവും വിശുദ്ധ കൂദാശകളുടെയും പ്രാർത്ഥനകളുടെയും മുഖ്യ കാർമ്മികത്വവും.',
    roleTrustee: 'ട്രസ്റ്റി • Church Trustee',
    nameTrustee: '[ട്രസ്റ്റിയുടെ പേര്]',
    descTrustee:
      'ഇടവകയുടെ സാമ്പത്തിക കാര്യങ്ങളുടെയും വികസന പ്രവർത്തനങ്ങളുടെയും ചുമതലക്കാരൻ.',
    roleSecretary: 'സെക്രട്ടറി • Church Secretary',
    nameSecretary: '[സെക്രട്ടറിയുടെ പേര്]',
    descSecretary: 'ഇടവക ഓഫീസ് ഏകോപനം, രേഖകൾ, ഭരണസമിതി യോഗങ്ങളുടെ നിർവ്വഹണം.',
    roleCommittee: 'ഭരണസമിതി • Committee',
    nameCommittee: '[ഭരണസമിതി അംഗങ്ങൾ]',
    descCommittee:
      'ഇടവകയുടെ വിവിധ വാർഡുകളെ പ്രതിനിധീകരിക്കുന്ന തിരഞ്ഞെടുക്കപ്പെട്ട ഭരണസമിതി അംഗങ്ങൾ.',
    qurbanaEyebrow: 'ആരാധനാ ക്രമം • Worship Timings',
    qurbanaHeading: 'വിശുദ്ധ കുർബാനയും പ്രാർത്ഥനാ സമയവും',
    qurbanaNote:
      'ഔദ്യോഗിക സമയക്രമം ഇടവക ഓഫീസിൽ നിന്നും സ്ഥിരീകരിച്ച് താഴെ എഡിറ്റ് ചെയ്യാവുന്നതാണ്.',
    qurbanaEditBtn: 'സമയം തിരുത്തുക',
    scheduleEditorTitle: 'ആരാധനാ സമയം പുതുക്കുക (Parish Office)',
    scheduleResetBtn: 'പഴയപടിയാക്കുക',
    scheduleSaveBtn: 'സേവ് ചെയ്യുക',
    orgsEyebrow: 'ഭക്തസംഘടനകൾ',
    orgsHeading: 'ഇടവക സംഘടനകൾ',
    orgsSub:
      'കുട്ടികൾ മുതൽ മുതിർന്നവർ വരെ വിശ്വാസത്തിലും സേവനത്തിലും വളരുവാൻ സഹായിക്കുന്ന ഇടവകയിലെ ആത്മീയ സംഘടനകൾ.',
    eventsEyebrow: 'പെരുന്നാളുകളും അറിയിപ്പുകളും',
    eventsHeading: 'പ്രധാന പരിപാടികളും അറിയിപ്പുകളും',
    eventsSub:
      'ഇടവക പെരുന്നാൾ, ക്രിസ്തുമസ്, വലിയ നോമ്പ്, ഈസ്റ്റർ, പൊതുയോഗം എന്നിവയുടെ വിവരങ്ങൾ.',
    contactEyebrow: 'സമ്പർക്ക വിവരങ്ങൾ',
    contactHeading: 'ബന്ധപ്പെടുക & ദേവാലയ വിലാസം',
    contactChurchName: 'ബെത്‌ലഹേം സെന്റ് മർത്ത മറിയം സുറിയാനി പള്ളി, തളക്കോട്',
    contactAddressLabel: 'വിലാസം',
    contactAddressValue:
      'തളക്കോട്, കേരളം, ഇന്ത്യ — [ഔദ്യോഗിക പിൻകോഡും പൂർണ്ണ വിലാസവും ചേർക്കേണ്ടതാണ്]',
    contactPhoneLabel: 'ഫോൺ നമ്പർ',
    contactPhoneValue: '[ഔദ്യോഗിക ഫോൺ നമ്പർ ചേർക്കേണ്ടതാണ്]',
    contactWhatsappLabel: 'വാട്സാപ്പ് / ഓഫീസ്',
    contactWhatsappValue: '[വാട്സാപ്പ് നമ്പർ ചേർക്കേണ്ടതാണ്]',
    contactEmailLabel: 'ഇമെയിൽ',
    contactEmailValue: '[ഔദ്യോഗിക ഇമെയിൽ വിലാസം ചേർക്കേണ്ടതാണ്]',
    contactDirectionsBtn: 'വഴി കണ്ടെത്തുക',
    contactMapTitle: 'Google Maps Integration',
    contactMapDesc:
      'തളക്കോട് പള്ളിയുടെ കൃത്യമായ ലൊക്കേഷൻ കോർഡിനേറ്റുകൾ ലഭ്യമാകുമ്പോൾ ഇവിടെ Google Map ഉൾപ്പെടുത്തുന്നതാണ്.',
    officeHoursTitle: 'ഇടവക ഓഫീസ് സമയം',
    officeHoursDesc: '[പ്രവൃത്തി ദിവസങ്ങളും ഓഫീസ് സമയവും ഇടവക ഓഫീസിൽ നിന്നും ചേർക്കേണ്ടതാണ്.]',
    galleryEyebrow: 'ഓർമ്മച്ചിത്രങ്ങൾ • Sacred Moments',
    galleryHeading: 'ഫോട്ടോ ഗാലറി',
    footerChurchName: 'ബെത്‌ലഹേം സെന്റ് മർത്ത മറിയം സുറിയാനി പള്ളി',
    footerLocation: 'തളക്കോട്, കേരളം',
    footerDesc: 'ബെത്‌ലഹേം സെന്റ് മർത്ത മറിയം സുറിയാനി പള്ളി, തളക്കോട് — പ്രാർത്ഥനയുടെയും സ്നേഹകൂട്ടായ്മയുടെയും ദേവാലയം.',
    footerTagline: 'വിശ്വാസം, കൂട്ടായ്മ, ക്രിസ്തുവിലുള്ള സ്നേഹം.',
    footerQuickLinks: 'പ്രധാന ലിങ്കുകൾ',
    footerConnectTitle: 'ബന്ധപ്പെടുക',
    footerContactPlaceholder: 'തളക്കോട്, കേരളം, ഇന്ത്യ',
    footerCopyright: '© 2026 ബെത്‌ലഹേം സെന്റ് മർത്ത മറിയം സുറിയാനി പള്ളി, തളക്കോട്.',
    footerCraftNote: 'വിശ്വാസം • പ്രത്യാശ • സ്നേഹം',
    modalCloseBtn: 'അടയ്ക്കുക',
    readMore: 'കൂടുതൽ വായിക്കുക',
    moreInfo: 'കൂടുതൽ വിവരങ്ങൾ',
  },
  en: {
    navBrandTitle: 'Bethlehem St. Martha Mariyam Syrian Church',
    navBrandSubtitle: 'Thalakode, Kerala',
    navHome: 'Home',
    navLeadership: 'Spiritual Leadership',
    navQurbana: 'Holy Qurbana',
    navOrgs: 'Organizations',
    navGallery: 'Gallery',
    navContact: 'Contact',
    heroBadge: 'Bethlehem St. Martha Mariyam Syrian Church, Thalakode',
    heroTitle: 'Bethlehem St. Martha Mariyam Syrian Church',
    heroLocation: 'Thalakode, Kerala.',
    heroTagline:
      'United in Faith, Love and Fellowship. Welcome to a sacred sanctuary of heavenly peace, prayer, and living tradition.',
    heroBtnDiscover: 'Discover Our Church',
    heroBtnContact: 'Contact Us',
    heroPhotoTitle: 'Official Church Photograph',
    heroPhotoNote:
      'The actual photograph of Bethlehem St. Martha Mariyam Syrian Church, Thalakode will be placed here.',
    heroPhotoCaption: 'Bethlehem St. Martha Mariyam Syrian Church, Thalakode',
    scrollCue: 'Scroll down for parish details',
    welcomeEyebrow: 'Welcome • Peace Be With You',
    welcomeHeading: 'Welcome to Our Church',
    welcomePara1:
      'We warmly welcome you to the digital home of Bethlehem St. Martha Mariyam Syrian Church, Thalakode. Guided by the intercession of St. Martha Mariyam, our parish is a peaceful sanctuary of worship, prayer, and spiritual renewal.',
    welcomePara2:
      'Rooted in ancient Christian faith and prayer, our parish family gathers in Holy Qurbana, fellowship, and compassionate service across generations.',
    welcomeCard1Title: 'Spiritual Fellowship',
    welcomeCard1Desc: 'A parish family united in prayer, love, and mutual care.',
    welcomeCard2Title: 'Patron Saint St. Martha Mariyam',
    welcomeCard2Desc: 'Sheltered under the intercession of the Holy Mother of God.',
    aboutEyebrow: 'Heritage & Faith',
    aboutHeading: 'About Our Church',
    aboutIntro:
      'The spiritual journey, heritage, and living faith of Bethlehem St. Martha Mariyam Syrian Church, Thalakode.',
    timeline1Tag: 'Establishment & Heritage • Placeholder',
    timeline1Title: 'Establishment and Parish Heritage',
    timeline1Desc:
      '[Official founding year, pioneering parish history, and church construction milestones will be added here once verified by the parish office.]',
    timeline2Tag: 'Spiritual Tradition • Sacred Liturgy',
    timeline2Title: 'Patron Saint St. Martha Mariyam & Sacred Tradition',
    timeline2Desc:
      'Dedicated to St. Martha Mariyam, the church faithfully preserves sacred liturgy, prayer, and cherished spiritual traditions across generations.',
    timeline3Tag: 'Mission & Vision',
    timeline3Title: 'Mission, Vision & Parish Community',
    timeline3Desc:
      'Our mission is to nurture Christ-centered spiritual growth, charitable outreach, and vibrant family and youth fellowship in Thalakode and beyond.',
    aboutPhotoCaption: 'Symbols of devotion and Kerala Christian heritage',
    aboutPillarTitle: 'Pillars of Parish Life',
    aboutPillar1: 'Sacred Holy Qurbana and traditional liturgy',
    aboutPillar2: 'Intercessory prayers through St. Martha Mariyam',
    aboutPillar3: 'Compassionate parish fellowship and community care',
    leadershipEyebrow: 'Parish Administration',
    leadershipHeading: 'Spiritual Leadership',
    leadershipSub:
      'Servants guiding the spiritual and administrative life of our parish. (Official names and portraits will be updated soon.)',
    photoPlaceholderLabel: 'Photo Coming Soon',
    roleVicar: 'Vicar',
    nameVicar: '[Parish Vicar Name]',
    descVicar:
      'Spiritual shepherd of the parish and chief celebrant of the Holy Qurbana and sacraments.',
    roleTrustee: 'Church Trustee',
    nameTrustee: '[Church Trustee Name]',
    descTrustee: 'Steward of parish finances, stewardship, and church development initiatives.',
    roleSecretary: 'Church Secretary',
    nameSecretary: '[Church Secretary Name]',
    descSecretary:
      'Coordinator of parish records, correspondence, and managing committee affairs.',
    roleCommittee: 'Managing Committee',
    nameCommittee: '[Managing Committee Members]',
    descCommittee:
      'Elected parish representatives serving across all church wards and ministries.',
    qurbanaEyebrow: 'Worship Schedule',
    qurbanaHeading: 'Holy Qurbana & Prayer Schedule',
    qurbanaNote:
      'Timings below are placeholders and can be dynamically edited by the parish office.',
    qurbanaEditBtn: 'Edit Timings',
    scheduleEditorTitle: 'Update Worship Schedule (Parish Office)',
    scheduleResetBtn: 'Reset',
    scheduleSaveBtn: 'Save Timings',
    orgsEyebrow: 'Parish Ministries',
    orgsHeading: 'Church Organizations',
    orgsSub:
      'Spiritual organizations nurturing faith, music, youth leadership, and service across every generation.',
    eventsEyebrow: 'Feasts & News',
    eventsHeading: 'Events & Announcements',
    eventsSub:
      'Upcoming parish feasts, Christmas, Holy Week, Easter, conventions, and community gatherings.',
    contactEyebrow: 'Reach Us',
    contactHeading: 'Contact & Location',
    contactChurchName: 'Bethlehem St. Martha Mariyam Syrian Church, Thalakode',
    contactAddressLabel: 'Address',
    contactAddressValue:
      'Thalakode, Kerala, India — [Official full address & PIN code to be added]',
    contactPhoneLabel: 'Official Phone',
    contactPhoneValue: '[Official contact number to be added]',
    contactWhatsappLabel: 'WhatsApp / Office',
    contactWhatsappValue: '[WhatsApp number to be added]',
    contactEmailLabel: 'Email',
    contactEmailValue: '[Official email address to be added]',
    contactDirectionsBtn: 'Get Directions',
    contactMapTitle: 'Google Maps Integration',
    contactMapDesc:
      'Exact map coordinates will be embedded here once confirmed by the parish office.',
    officeHoursTitle: 'Parish Office Hours',
    officeHoursDesc: '[Working days and office hours will be added once confirmed by the parish office.]',
    galleryEyebrow: 'Sacred Moments',
    galleryHeading: 'Photo Gallery',
    footerChurchName: 'Bethlehem St. Martha Mariyam Syrian Church',
    footerLocation: 'Thalakode, Kerala',
    footerDesc: 'Bethlehem St. Martha Mariyam Syrian Church, Thalakode — a sanctuary of prayer, worship, and fellowship.',
    footerTagline: 'Faith, Fellowship and Love in Christ.',
    footerQuickLinks: 'Quick Navigation',
    footerConnectTitle: 'Connect',
    footerContactPlaceholder: 'Thalakode, Kerala, India',
    footerCopyright: '© 2026 Bethlehem St. Martha Mariyam Syrian Church, Thalakode.',
    footerCraftNote: 'Faith • Hope • Love',
    modalCloseBtn: 'Close',
    readMore: 'Read More',
    moreInfo: 'More Information',
  },
};

export interface ScheduleItem {
  id: string;
  icon: string;
  mlTitle: string;
  enTitle: string;
  mlTime: string;
  enTime: string;
  mlDesc: string;
  enDesc: string;
}

export const DEFAULT_SCHEDULES: ScheduleItem[] = [
  {
    id: 'sunday',
    icon: 'church',
    mlTitle: 'ഞായറാഴ്ച വിശുദ്ധ കുർബാന',
    enTitle: 'Sunday Holy Qurbana',
    mlTime: '[പ്രഭാത നമസ്കാരം & വിശുദ്ധ കുർബാന — സമയം ചേർക്കേണ്ടത്]',
    enTime: '[Morning Prayer & Holy Qurbana — Official time pending]',
    mlDesc: 'എല്ലാ ഞായറാഴ്ചകളിലും പ്രഭാത നമസ്കാരവും തുടർന്ന് വിശുദ്ധ മൂന്നിന്മേൽ / ഏക കുർബാനയും.',
    enDesc: 'Weekly Sunday Morning Prayer followed by the Holy Qurbana celebration.',
  },
  {
    id: 'weekday',
    icon: 'schedule',
    mlTitle: 'ആഴ്ചദിവസങ്ങളിലെ പ്രാർത്ഥന',
    enTitle: 'Weekday Prayers',
    mlTime: '[സന്ധ്യാനമസ്കാരം & കുർബാന — സമയം ചേർക്കേണ്ടത്]',
    enTime: '[Evening Prayer & Weekday Qurbana — Official time pending]',
    mlDesc: 'നിശ്ചിത ആഴ്ചദിവസങ്ങളിലെ സന്ധ്യാനമസ്കാരവും മദ്ധ്യസ്ഥ പ്രാർത്ഥനകളും.',
    enDesc: 'Scheduled weekday evening prayers and intercessory devotions.',
  },
  {
    id: 'feast',
    icon: 'auto_awesome',
    mlTitle: 'പ്രത്യേക പെരുന്നാൾ ദിനങ്ങൾ',
    enTitle: 'Special Feast Celebrations',
    mlTime: '[പെരുന്നാൾ ശുശ്രൂഷാ സമയം — അറിയിപ്പ് പ്രകാരം]',
    enTime: '[Feast Day Liturgy — As announced]',
    mlDesc: 'പരിശുദ്ധ മർത്ത മറിയത്തിന്റെ പെരുന്നാളുകളും മറ്റ് സഭാ തിരുനാളുകളും.',
    enDesc: 'Feast of St. Martha Mariyam and major parish liturgical feasts.',
  },
  {
    id: 'holyweek',
    icon: 'calendar_month',
    mlTitle: 'വലിയ നോമ്പും കഷ്ടാനുഭവ ആഴ്ചയും',
    enTitle: 'Holy Week Services',
    mlTime: '[കഷ്ടാനുഭവ ആഴ്ച ശുശ്രൂഷകൾ — സമയം ചേർക്കേണ്ടത്]',
    enTime: '[Holy Week Services — Official schedule pending]',
    mlDesc: 'ഓശാന ഞായർ, പെസഹാ വ്യാഴം, ദുഃഖ വെള്ളി, ശനിയാഴ്ച വിശുദ്ധ ശുശ്രൂഷകൾ.',
    enDesc: 'Palm Sunday, Maundy Thursday, Good Friday, and Holy Saturday services.',
  },
  {
    id: 'christmas_easter',
    icon: 'wb_sunny',
    mlTitle: 'ക്രിസ്തുമസ് & ഈസ്റ്റർ ശുശ്രൂഷകൾ',
    enTitle: 'Christmas & Easter Services',
    mlTime: '[രാത്രികാല ശുശ്രൂഷ — സമയം ചേർക്കേണ്ടത്]',
    enTime: '[Vigil & Midnight Qurbana — Official schedule pending]',
    mlDesc: 'യൽദോ (ക്രിസ്തുമസ്), ക്യംത (ഈസ്റ്റർ) വിശുദ്ധ രാത്രി ശുശ്രൂഷകളും കുർബാനയും.',
    enDesc: 'Yaldo (Christmas) and Kyamtha (Easter) vigil prayers and Holy Qurbana.',
  },
  {
    id: 'activities',
    icon: 'groups',
    mlTitle: 'മറ്റ് ആത്മീയ പ്രവർത്തനങ്ങൾ',
    enTitle: 'Other Parish Activities',
    mlTime: '[പ്രാർത്ഥനാ യോഗങ്ങൾ — സമയം ചേർക്കേണ്ടത്]',
    enTime: '[Prayer Meetings & Bible Study — Schedule pending]',
    mlDesc: 'കുടുംബ പ്രാർത്ഥനാ യോഗങ്ങൾ, വേദപഠനം, ഉപവാസ പ്രാർത്ഥനകൾ.',
    enDesc: 'Family prayer unit gatherings, Scripture study, and fasting prayers.',
  },
];

export interface OrganizationItem {
  id: string;
  icon: string;
  mlTitle: string;
  enTitle: string;
  mlShort: string;
  enShort: string;
  mlFull: string;
  enFull: string;
}

export const ORGANIZATIONS: OrganizationItem[] = [
  {
    id: 'sunday-school',
    icon: 'school',
    mlTitle: 'സൺഡേ സ്കൂൾ',
    enTitle: 'Sunday School',
    mlShort: 'കുട്ടികളിൽ വേദപുസ്തക അറിവും ക്രിസ്തീയ മൂല്യങ്ങളും വളർത്തുന്ന ആത്മീയ വിദ്യാലയം.',
    enShort: 'Nurturing children in Holy Scripture, Christian values, and sacred liturgy.',
    mlFull:
      'ഇടവകയിലെ കുട്ടികൾക്ക് എല്ലാ ഞായറാഴ്ചകളിലും വിശുദ്ധ കുർബാനയ്ക്ക് ശേഷം വേദപാഠ ക്ലാസുകൾ നടത്തപ്പെടുന്നു. [ക്ലാസ് സമയവും പ്രധാനാധ്യാപകന്റെ വിവരങ്ങളും ഇടവക ഓഫീസിൽ നിന്നും ചേർക്കേണ്ടതാണ്.]',
    enFull:
      'Weekly Sunday School classes are held for parish children after Holy Qurbana. [Class timings and headmaster details will be updated by the parish office.]',
  },
  {
    id: 'youth-association',
    icon: 'diversity_3',
    mlTitle: 'യുവജന പ്രസ്ഥാനം',
    enTitle: 'Youth Association',
    mlShort: 'യുവജനങ്ങളുടെ ആത്മീയവും സാമൂഹികവുമായ വളർച്ചയ്ക്കായി പ്രവർത്തിക്കുന്ന കൂട്ടായ്മ.',
    enShort: 'Empowering parish youth in worship, study, fellowship, and community service.',
    mlFull:
      'ആരാധന, പഠനം, സേവനം എന്നീ ആപ്തവാക്യങ്ങളിൽ അധിഷ്ഠിതമായി ഇടവകയിലെ യുവതീയുവാക്കൾക്കായി പ്രവർത്തിക്കുന്ന പ്രസ്ഥാനം.',
    enFull:
      'Guided by Worship, Study, and Service, the youth association leads charitable drives, retreats, and parish programs.',
  },
  {
    id: 'vanitha-samajam',
    icon: 'volunteer_activism',
    mlTitle: 'മർത്തമറിയം വനിതാ സമാജം',
    enTitle: 'Martha Mariam Vanitha Samajam',
    mlShort:
      'പരിശുദ്ധ ദൈവമാതാവിന്റെ മാതൃകയിൽ പ്രാർത്ഥനയിലും സേവനത്തിലും മുന്നേറുന്ന വനിതാ കൂട്ടായ്മ.',
    enShort: "Women's fellowship dedicated to prayer, family renewal, and charitable outreach.",
    mlFull:
      'മാസന്തോറുമുള്ള പ്രാർത്ഥനാ യോഗങ്ങൾ, ജീവകാരുണ്യ സഹായങ്ങൾ, പെരുന്നാൾ ക്രമീകരണങ്ങൾ എന്നിവയിൽ സജീവമായി പങ്കാളികളാകുന്നു.',
    enFull:
      'Active in monthly prayer gatherings, charity initiatives, and supporting parish feast celebrations.',
  },
  {
    id: 'choir',
    icon: 'music_note',
    mlTitle: 'ദേവാലയ ഗായകസംഘം',
    enTitle: 'Church Choir',
    mlShort:
      'സുറിയാനി-മലയാളം ആരാധനാ ഗീതങ്ങളിലൂടെ ദേവാലയ ശുശ്രൂഷകളെ ഭക്തിസാന്ദ്രമാക്കുന്ന ഗായകസംഘം.',
    enShort: 'Leading the congregation in sacred Syrian and Malayalam liturgical hymns.',
    mlFull:
      'ഞായറാഴ്ചകളിലും വിശേഷ ദിവസങ്ങളിലും വിശുദ്ധ കുർബാനയിലും പെരുന്നാളുകളിലും സ്തുതിപ്പിന്റെ ബലിയർപ്പിക്കുന്നു.',
    enFull:
      'Serving every Sunday Holy Qurbana, feasts, and solemn liturgical celebrations with traditional hymns.',
  },
  {
    id: 'prayer-groups',
    icon: 'cottage',
    mlTitle: 'കുടുംബ പ്രാർത്ഥനാ യൂണിറ്റുകൾ',
    enTitle: 'Prayer Groups',
    mlShort: 'ഇടവകയിലെ ഭവനങ്ങളെ പ്രാർത്ഥനയാൽ ഒന്നിപ്പിക്കുന്ന വാർഡ് തല പ്രാർത്ഥനാ യോഗങ്ങൾ.',
    enShort: 'Ward-level family prayer units uniting parish homes in fellowship.',
    mlFull:
      'ഭവനസന്ദർശനങ്ങളും കൂട്ടായ പ്രാർത്ഥനകളും വഴി ഇടവകാംഗങ്ങൾ തമ്മിലുള്ള ആത്മീയ ബന്ധം ശക്തിപ്പെടുത്തുന്നു.',
    enFull:
      'Strengthening bonds across parish families through regular home prayer gatherings and mutual support.',
  },
  {
    id: 'charity',
    icon: 'handshake',
    mlTitle: 'ജീവകാരുണ്യ & സേവന വിഭാഗം',
    enTitle: 'Parish Charity & Outreach',
    mlShort: 'ആരോഗ്യ-വിദ്യാഭ്യാസ സഹായങ്ങളിലൂടെ സമൂഹത്തിലെ അശരണർക്ക് കൈത്താങ്ങാകുന്ന വിഭാഗം.',
    enShort: "Extending Christ's compassion through medical, educational, and family aid.",
    mlFull:
      '[ഇടവകയുടെ കീഴിലുള്ള മറ്റ് ഭക്തസംഘടനകളുടെയും ജീവകാരുണ്യ പദ്ധതികളുടെയും ഔദ്യോഗിക വിവരങ്ങൾ ഇവിടെ ചേർക്കുന്നതാണ്.]',
    enFull:
      '[Official details of additional parish ministries and charitable projects will be added here.]',
  },
];

export interface EventItem {
  id: string;
  dateMl: string;
  dateEn: string;
  img: string;
  mlTitle: string;
  enTitle: string;
  mlDesc: string;
  enDesc: string;
  mlFull: string;
  enFull: string;
}

export const EVENTS: EventItem[] = [
  {
    id: 'feast',
    dateMl: 'വരാനിരിക്കുന്ന പെരുന്നാൾ',
    dateEn: 'Upcoming Feast',
    img: STITCH_IMAGES.keralaFeastLight,
    mlTitle: 'ഇടവക പ്രധാന പെരുന്നാൾ',
    enTitle: 'Annual Parish Feast Celebration',
    mlDesc:
      'പരിശുദ്ധ മർത്ത മറിയത്തിന്റെ ഓർമ്മപ്പെരുന്നാളും കൊടിയേറ്റ്, റാസ, നേർച്ച സദ്യയും. [ഔദ്യോഗിക തീയതി ചേർക്കേണ്ടത്]',
    enDesc:
      'Annual feast honoring St. Martha Mariyam with flag hoisting, Rasa procession, and parish fellowship. [Official date pending]',
    mlFull:
      'പെരുന്നാൾ ശുശ്രൂഷകളുടെയും കലാപരിപാടികളുടെയും പൂർണ്ണ സമയക്രമം ഇടവക ഓഫീസിൽ നിന്നും പ്രസിദ്ധീകരിക്കുന്നതാണ്.',
    enFull:
      'Complete feast liturgy and procession timings will be published once finalized by the parish committee.',
  },
  {
    id: 'christmas-easter',
    dateMl: 'തിരുനാൾ അറിയിപ്പ്',
    dateEn: 'Seasonal Liturgy',
    img: STITCH_IMAGES.sacredAltarLight,
    mlTitle: 'ക്രിസ്തുമസ്, വലിയ നോമ്പ് & ഈസ്റ്റർ',
    enTitle: 'Christmas, Holy Week & Easter',
    mlDesc:
      'വിശുദ്ധ രാത്രി ശുശ്രൂഷകളും കഷ്ടാനുഭവ ആഴ്ച പ്രാർത്ഥനകളും ഇടവകയിൽ ഭക്ത്യാദരപൂർവ്വം നടത്തപ്പെടുന്നു.',
    enDesc:
      'Solemn Christmas vigil, Holy Week services, and Easter Kyamtha celebrations in the sanctuary.',
    mlFull:
      'എല്ലാ ഇടവകാംഗങ്ങളും കുടുംബസമേതം വിശുദ്ധ ശുശ്രൂഷകളിൽ പങ്കെടുക്കുവാൻ സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു.',
    enFull:
      'All parish families are warmly invited to participate in the seasonal liturgical services.',
  },
  {
    id: 'convention',
    dateMl: 'ഇടവക അറിയിപ്പ്',
    dateEn: 'Parish Notice',
    img: STITCH_IMAGES.softCloudVeil,
    mlTitle: 'കൺവെൻഷൻ & പൊതുയോഗം',
    enTitle: 'Spiritual Convention & Parish Meeting',
    mlDesc:
      'വാർഷിക ആത്മീയ കൺവെൻഷൻ, പൊതുയോഗം, സാമൂഹിക സേവന പരിപാടികൾ എന്നിവയുടെ അറിയിപ്പുകൾ.',
    enDesc:
      'Announcements for annual spiritual conventions, parish general body meetings, and community outreach.',
    mlFull:
      '[അടുത്ത പൊതുയോഗത്തിന്റെയും കൺവെൻഷന്റെയും തീയതിയും പ്രഭാഷകരുടെ വിവരങ്ങളും ഉടൻ ചേർക്കുന്നതാണ്.]',
    enFull:
      '[Dates and speaker details for the upcoming convention and general body meeting will be updated soon.]',
  },
];

export const GALLERY_IMAGES: string[] = [
  STITCH_IMAGES.heavenlyCloudsHero,
  STITCH_IMAGES.sacredAltarLight,
  STITCH_IMAGES.keralaFeastLight,
  STITCH_IMAGES.softCloudVeil,
  STITCH_IMAGES.sacredAltarLight,
  STITCH_IMAGES.keralaFeastLight,
];

export interface LeadershipMember {
  id: string;
  icon: string;
  roleKey: keyof TranslationDictionary;
  nameKey: keyof TranslationDictionary;
  descKey: keyof TranslationDictionary;
}

export const LEADERSHIP_MEMBERS: LeadershipMember[] = [
  {
    id: 'vicar',
    icon: 'person',
    roleKey: 'roleVicar',
    nameKey: 'nameVicar',
    descKey: 'descVicar',
  },
  {
    id: 'trustee',
    icon: 'person',
    roleKey: 'roleTrustee',
    nameKey: 'nameTrustee',
    descKey: 'descTrustee',
  },
  {
    id: 'secretary',
    icon: 'person',
    roleKey: 'roleSecretary',
    nameKey: 'nameSecretary',
    descKey: 'descSecretary',
  },
  {
    id: 'committee',
    icon: 'groups',
    roleKey: 'roleCommittee',
    nameKey: 'nameCommittee',
    descKey: 'descCommittee',
  },
];

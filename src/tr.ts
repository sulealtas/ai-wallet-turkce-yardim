// The Turkish words of AI Connect: the connect window, the modules, the web accounts and the failures.
// AI Connect ships five languages and takes any other one through the provider's props, so this file
// can be copied into any Turkish site that uses the SDK. Each export has the type of the English set,
// so a key the SDK adds later fails the type check here instead of showing up in English.

import type { builtInFailureMessages, builtInMessages, builtInModuleMessages, builtInWebMessages } from '@tensorpass/aiconnect-react';

type Picker = (typeof builtInMessages)['en'];
type Modules = (typeof builtInModuleMessages)['en'];
type Web = (typeof builtInWebMessages)['en'];
type Failures = (typeof builtInFailureMessages)['en'];

export const messages: Picker = {
  dir: 'ltr',
  title: 'Yapay zekânızı bağlayın',
  close: 'Kapat',
  back: 'Geri',
  help: 'Nasıl çalışır?',
  aboutTitle: 'Bu sitede kendi yapay zekânız',
  aboutPoints: [
    'Yapay zekâ hesaplarınız bilgisayarınızda, AI Wallet eklentisinin içinde kalır.',
    'Bu site cüzdandan yalnızca yanıt ister; anahtarlarınızı ve diğer konuşmalarınızı görmez.',
    'Her site için hangi hesabın kullanılacağını siz seçer, sitenin erişimini istediğiniz an cüzdandan kesersiniz.',
  ],
  checking: '{wallet} aranıyor',
  connectTitle: 'Burada kendi yapay zekânızı kullanın',
  connectText: '{wallet}, bu sitedeki yanıtları zaten ücretini ödediğiniz yapay zekâ aboneliğinizle verir.',
  connectButton: '{wallet} ile bağlan',
  waitingTitle: '{wallet} penceresinde devam edin',
  waitingText: 'Pencere açıldı. Henüz eklemediyseniz orada bir yapay zekâ hesabı ekleyin, bu siteyi onaylayın ve '
    + 'buraya dönün: yanıt bu sayfada görünecek.',
  installTitle: 'ChatGPT, Claude veya Gemini aboneliğinizi burada kullanın',
  installText: (browser) => `AI Wallet eklentisini ${browser ?? 'tarayıcınıza'}${browser ? ' tarayıcısına' : ''} ekleyin; `
    + 'bu site zaten ücretini ödediğiniz yapay zekâyla yanıt versin: ChatGPT, Claude, Gemini, Grok ve diğerleri.',
  addToBrowser: (browser) => `${browser} tarayıcısına ekle`,
  installButton: 'AI Wallet eklentisini kur',
  safariAlreadyAdded: 'Zaten eklediniz mi? Safari araç çubuğunda AI Wallet simgesine tıklayın ve Always Allow on '
    + 'Every Website (Her Web Sitesinde Her Zaman İzin Ver) seçeneğini seçin.',
  phone: {
    appTitle: 'Yapay zekânızı bu cihazda kullanın',
    appText: 'TensorPass uygulaması yapay zekâ hesaplarınızı bu cihazda tutar ve onayladığınız sitelere yanıt verir. '
      + 'Uygulamayı kurun, ardından Safari\'de AI Wallet\'a izin verin.',
    appButton: 'TensorPass uygulamasını indir',
    switchTitle: 'Safari\'de veya TensorPass\'te devam edin',
    switchText: 'Yapay zekânızı Safari\'de AI Wallet ile ya da TensorPass uygulamasında kullanabilirsiniz. '
      + 'Bu sayfayı ikisinden birinde açın.',
    appOnlyTitle: 'TensorPass\'te devam edin',
    appOnlyText: 'Bu site yapay zekânızı TensorPass uygulamasında kullanabilir. Sayfayı orada açın.',
    safariButton: 'Safari\'de aç',
    appBrowserButton: 'TensorPass\'te aç',
  },
  android: {
    title: 'Yapay zekânızı bu telefonda kullanın',
    text: 'Bu site, telefonunuzdaki TensorPass uygulaması üzerinden kendi yapay zekâ hesaplarınızla yanıt verir.',
    button: 'TensorPass\'i kullan',
    blockedTitle: 'Bu sitenin TensorPass uygulamasına erişmesine izin verin',
    blockedText: 'Tarayıcınız bu sitenin telefondaki uygulamalara erişmesini engelliyor. Chrome\'da Diğer menüsüne, '
      + 'Site denetimleri\'ne, ardından İzinler\'e dokunun ve cihazdaki uygulamalara erişime izin verin. İzin verince '
      + 'TensorPass\'i kullan düğmesi buraya geri gelir.',
    allowLine: 'Tarayıcı, sitenin bu cihazdaki diğer uygulama ve hizmetlere erişmesini sorduğunda İzin ver\'e dokunun.',
  },
  refusals: {
    declined: {
      title: 'Bu siteyi reddettiniz',
      text: 'Yapay zekânızı burada kullanmak için yeniden bağlanın ve siteyi {wallet} içinde onaylayın.',
      action: 'Yeniden bağlan',
    },
    closed: {
      title: '{wallet} penceresi kapandı',
      text: 'Bu siteyi bağlamayı tamamlamak için pencereyi yeniden açın.',
      action: '{wallet} penceresini aç',
    },
    interrupted: {
      title: '{wallet}, işlem tamamlanmadan durdu',
      text: 'Bu siteyi bağlamayı tamamlamak için pencereyi yeniden açın.',
      action: '{wallet} penceresini aç',
    },
    failed: { title: '{wallet} bağlanamadı', text: '', action: 'Yeniden dene' },
  },
};

export const moduleMessages: Modules = {
  dir: 'ltr',
  title: 'Yapay zekâya sorun',
  pageTitle: 'Yapay zekâ modu',
  openChat: 'Sohbeti aç',
  closeChat: 'Sohbeti kapat',
  approvalTitle: 'Bu işlemi onaylıyor musunuz?',
  approve: 'Onayla',
  decline: 'Reddet',
  approveKind: 'Bu sohbette her zaman onayla',
  approvalAction: 'Bu işlem',
  approvalWaiting: 'Sizi bekliyor',
  approvalApproved: 'Onaylandı',
  approvalDeclined: 'Reddedildi',
  approvalExpired: 'Zamanında yanıtlanmadı',
  approvalUnanswered: 'Yanıtlanmadı',
  approvalBlocked: 'İşlem engellendi',
  allowAnyway: 'Yine de izin ver',
  approvalFellBack: 'Çok sayıda işlem engellendi. Bu sohbet artık her işlemden önce size soracak.',
  approvalReadOnlyClaim: 'Bu araç yalnızca okuduğunu söylüyor, ama bu çağrı veriyi değiştirebilir.',
  verifyTitle: 'Bu işlemi ikinci doğrulama adımınızla onaylayın',
  verifyPasskey: 'Geçiş anahtarıyla onayla',
  verifyCodeLabel: 'Kod',
  verifyCode: 'Onayla',
  verifyChecking: 'Kontrol ediliyor',
  cosignWaiting: 'Onay bekleniyor: {name}',
  cosignApproved: 'Onaylayan: {name}',
  cosignRefused: 'Reddeden: {name}',
  cosignWithdraw: 'Talebi geri çek',
  cosignWithdrawn: 'Talep geri çekildi',
  intro: 'Ne öğrenmek istersiniz?',
  placeholder: 'Sorunuzu yazın',
  searchPlaceholder: 'Arayın veya soru sorun',
  searchLabel: 'Bu siteye sorun',
  suggestionsLabel: 'Önerilen sorular',
  send: 'Gönder',
  stop: 'Durdur',
  stopped: 'Yanıt durduruldu',
  newChat: 'Yeni sohbet',
  close: 'Kapat',
  clear: 'Temizle',
  question: 'Sorunuz',
  answersWith: 'Yanıtlayan:',
  accountMenu: 'Hesap',
  signOutOf: '{account} oturumunu kapat',
  thinking: 'Düşünüyor',
  toolRunning: 'çalışıyor',
  toolDone: 'tamamlandı',
  toolFailed: 'Başarısız',
  toolStopped: 'Sonucu bilinmiyor',
  connect: 'Yapay zekânızı bağlayın',
  pendingText: 'Sorunuz hazır. Yanıtı görmek için yapay zekânızı bağlayın.',
  retry: 'Yeniden dene',
  guardQuestion: 'Bu sohbet siteyle ilgili soruları yanıtlar. Burada aradığınız şeyi sorun.',
  guardAnswer: 'Yanıt sitenin kurallarına uymadığı için gösterilmedi. Sorunuzu başka türlü sormayı deneyin.',
  attach: 'Dosya ekle',
  attachDrop: 'Eklemek için bırakın',
  attachRefusedType: 'Bu dosya türü eklenemiyor. Başka bir dosya seçin.',
  attachRefusedSize: 'Dosya çok büyük. Bir sorunun dosyaları için üst sınır: {size}.',
  attachRefusedCount: 'Eklenebilecek en fazla dosya sayısı: {count}.',
  attachUnreadable: 'Dosya okunamadı: {name}.',
  attachmentRemove: 'Kaldır: {name}',
  attachmentReading: 'Okunuyor',
  imageUnread: '{account} bunu okumadı',
  unreadPages: '{account} okuyamadığı için gönderilmeyen görsel veya sayfa sayısı: {count}.',
  dictate: 'Sesle yaz',
  dictating: 'Sizi dinliyor',
  transcribing: 'Söyledikleriniz yazılıyor',
  dictationCancel: 'İptal',
  dictationStop: 'Bitti',
  micDenied: 'Tarayıcınızın adres çubuğundan bu siteye mikrofon izni verin, sonra yeniden deneyin.',
  dictationFailed: 'Sesle yazma tamamlanamadı. Sorunuzu yazın veya yeniden deneyin.',
  dictationLimit: 'Bu site bugünkü sesle yazma süresini doldurdu. Sorunuzu yazın.',
  openImage: 'Görseli aç',
  imageOf: 'Görsel {index} / {count}',
  previousImage: 'Önceki görsel',
  nextImage: 'Sonraki görsel',
  copyCode: 'Kodu kopyala',
  codeCopied: 'Kopyalandı',
  credit: 'Yapay zekâ özellikleri TensorPass ile çalışır',
};

export const webMessages: Web = {
  offerTitle: 'Ya da burada bir hesapla devam edin',
  signInWith: '{account} ile oturum aç',
  signingInTitle: '{account} penceresinde devam edin',
  signingInText: 'Orada oturum açın. Bu sayfa kendiliğinden devam eder.',
  cancel: 'İptal',
  answers: { tensorpass: 'TensorPass planınız yanıtlıyor', openrouter: 'OpenRouter hesabınız yanıtlıyor' },
  storedText: 'Bu site oturumunuzu bu tarayıcıda saklar ve sitenin betikleri onu okuyabilir. AI Wallet eklentisi '
    + 'ise hesaplarını sitelerin erişemeyeceği yerde tutar.',
  signOut: 'Oturumu kapat',
  failures: {
    declined: '{account} oturum açma işlemini iptal ettiniz.',
    failed: '{account} oturum açma işlemini tamamlayamadı. Yeniden deneyin.',
    expired: '{account} oturum açma işlemi çok uzun sürdü. Yeniden deneyin.',
  },
  activeKey: {
    text: 'Bu sitedeki oturumunuzu kapattınız. {account} anahtarınız siz silene kadar çalışmaya devam eder.',
    link: 'Anahtarı {account} sayfasında sil',
  },
  plan: {
    title: 'TensorPass hesabınızda henüz bir plan yok',
    text: 'Yanıtı burada almak için bir plan seçin. Sorunuz saklanır ve plan etkinleşince yanıtlanır.',
    weekTitle: 'Bu haftaki ücretsiz yanıtlarınızı kullandınız',
    weekText: 'Yanıtı burada almak için bir plan seçin. Sorunuz saklanır ve plan etkinleşince yanıtlanır. '
      + 'Ücretsiz yanıtlarınız pazartesi günü yenilenir.',
    choose: '{plan} planını seç',
    perMonth: 'Aylık {price}',
    waiting: 'İşlemi TensorPass sekmesinde tamamlayın. Plan etkinleşince bu sohbet yanıt verecek.',
    failed: 'TensorPass planları gönderemedi. Yeniden deneyin.',
  },
  free: {
    intro: 'Bu site ilk birkaç sorunuzu oturum açmadan, ücretsiz yanıtlar. Yanıtları ücretsiz yapay zekâ modelleri '
      + 'yazar; bu modellerin sağlayıcıları sorunuzu eğitim için kullanabilir.',
    left: 'Bu sitede kalan ücretsiz yanıt: {count}',
    leftOne: 'Bu sitede 1 ücretsiz yanıtınız kaldı',
    title: 'Sohbete devam edin',
    used: 'Bu sitedeki ücretsiz yanıtlarınızı kullandınız. TensorPass ile oturum açın; onu kullanan bütün sitelerde '
      + 'geçerli, haftada 5 ücretsiz yanıt alın.',
    busy: 'Bu sitede ücretsiz yanıtlara bugünlük ara verildi. TensorPass ile oturum açın; onu kullanan bütün sitelerde '
      + 'geçerli, haftada 5 ücretsiz yanıt alın.',
    refused: 'Ücretsiz yanıtlar burada kullanılamıyor. TensorPass ile oturum açın; onu kullanan bütün sitelerde '
      + 'geçerli, haftada 5 ücretsiz yanıt alın.',
    continueWith: 'TensorPass ile devam et',
    ownAi: 'Ya da kendi yapay zekânızı kullanın',
  },
};

export const failureMessages: Failures = {
  codes: {
    plan_inactive: 'TensorPass planınız etkin değil. Kullanmaya devam etmek için {wallet} içinde bir plan seçin.',
    plan_budget_spent: 'TensorPass planınızın bu ayki bütçesi doldu. {wallet} içinde daha büyük bir plana geçin veya '
      + 'gelecek ayı bekleyin.',
    plan_level_not_included: 'TensorPass planınız bu zekâ düzeyini kapsamıyor. {wallet} içinde başka bir düzey seçin '
      + 'veya daha büyük bir plana geçin.',
    free_used: 'Bu sitedeki ücretsiz yanıtlarınızı kullandınız. Sormaya devam etmek için oturum açın.',
    free_busy: 'Bu sitede ücretsiz yanıtlara bugünlük ara verildi. Sormaya devam etmek için oturum açın.',
    free_refused: 'Ücretsiz yanıtlar burada kullanılamıyor. Sormaya devam etmek için oturum açın.',
    free_week_used: 'Bu haftaki ücretsiz yanıtlarınızı kullandınız. Sormaya devam etmek için bir TensorPass planı seçin.',
    account_signed_out: '{account} oturumunuz kapanmış. {wallet} içinde {account} oturumunu yeniden açın, sonra '
      + 'tekrar deneyin.',
    account_key_invalid: '{account} API anahtarınız kabul edilmedi. Anahtarı {wallet} içinde değiştirin, sonra tekrar '
      + 'deneyin.',
    account_no_credit: '{account} hesabınızda kredi kalmadı. {account} hesabınıza kredi ekleyin veya {wallet} içinde '
      + 'başka bir hesap seçin.',
    account_limit: '{account} şimdilik kullanım sınırına ulaştı. Daha sonra yeniden deneyin veya {wallet} içinde başka '
      + 'bir hesap seçin.',
    conversation_too_long: 'Bu konuşma {account} için fazla uzun. Yeni bir sohbet başlatın veya daha az dosya gönderin.',
    provider_down: '{account} şu anda yanıt vermiyor. Birazdan yeniden deneyin.',
    provider_unreachable: '{account} hizmetine ulaşılamadı. İnternet bağlantınızı kontrol edip yeniden deneyin.',
    model_unavailable: '{account} bu modeli sunmuyor. {wallet} içinde bu site için başka bir model seçin.',
    provider_refused: '{account} bu soruyu yanıtlayamadı. Yeniden deneyin veya {wallet} içinde başka bir hesap seçin.',
    answer_interrupted: 'Yanıt yarıda kesildi. Tamamını almak için yeniden sorun.',
    site_busy: 'Bu site aynı anda çok fazla soru gönderiyor. Biraz bekleyip yeniden deneyin.',
    site_daily_limit: 'Bu site bugün için izin verilen yapay zekâ kullanımını doldurdu. {wallet} ayarlarından sitenin '
      + 'günlük sınırını yükseltin veya yarın yeniden deneyin.',
    site_dictation_limit: 'Bu site bugünkü sesle yazma süresini doldurdu. Sorunuzu yazın veya sınırı {wallet} '
      + 'ayarlarından yükseltin.',
    wallet_locked: '{wallet} kilitli. Kilidini açıp yeniden deneyin.',
    wallet_not_set_up: '{wallet} henüz kurulmadı. {wallet} penceresini açıp kurulumu tamamlayın, sonra yeniden deneyin.',
    no_account: '{wallet} içinde henüz bir yapay zekâ hesabı yok. Bir hesap ekleyip yeniden deneyin.',
    account_removed: 'Yanıtı veren hesap {wallet} içinden kaldırıldı. Başka bir hesapla yanıt almak için yeniden sorun.',
    site_not_connected: 'Bu site henüz yapay zekânıza bağlı değil. Bağlayıp yeniden deneyin.',
    approval_needed: '{wallet} bu site için onayınızı bekliyor. Onaylamak için Yapay zekânızı bağlayın düğmesine tıklayın.',
    site_declined: 'Bu siteyi {wallet} içinde reddettiniz. Onaylamak için yeniden bağlanın.',
    wallet_window_closed: '{wallet} penceresi işlem tamamlanmadan kapandı. Tamamlamak için yeniden bağlanın.',
    wallet_stopped: '{wallet}, işlem tamamlanmadan durdu. Yeniden deneyin.',
    answer_stopped: 'Yanıt {wallet} içinden durduruldu. Hazır olduğunuzda yeniden sorun.',
    wallet_updated: '{wallet} güncellendi. Kullanmaya devam etmek için bu sayfayı yenileyin.',
    wallet_error: '{wallet} yanıt veremedi. Birazdan yeniden deneyin.',
    dictation_unavailable: '{account} sesle yazmayı desteklemiyor. Sorunuzu yazın veya {wallet} içinde bunu destekleyen '
      + 'bir hesap seçin.',
    site_tools_failed: 'Bu sitenin araçları yanıt vermiyor. Birazdan yeniden deneyin.',
    tool_images_unsupported: '{account}, bu sitenin araçlarından gelen görselleri göremiyor. {wallet} içinde görsel '
      + 'okuyabilen bir model seçip yeniden deneyin.',
  },
  local: {
    approval_needed: 'TensorPass bu site için onayınızı bekliyor. Onaylamak için TensorPass bildirimine dokunun.',
    wallet_window_closed: 'TensorPass, işlem tamamlanmadan kapandı. Tamamlamak için TensorPass\'i kullan düğmesine '
      + 'yeniden dokunun.',
    wallet_stopped: 'TensorPass bu telefonda yanıt vermeyi bıraktı. TensorPass\'i açıp yeniden deneyin.',
  },
  web: {
    plan_inactive: 'TensorPass planınız etkin değil. Kullanmaya devam etmek için bir plan seçin.',
    plan_budget_spent: 'TensorPass planınızın bu ayki bütçesi doldu. Daha büyük bir plana geçin veya gelecek ayı bekleyin.',
    plan_level_not_included: 'TensorPass planınız bu zekâ düzeyini kapsamıyor. Kullanmak için daha büyük bir plana geçin.',
    account_signed_out: '{account} oturumunuz kapanmış. Oturum açmak için yapay zekânızı yeniden bağlayın.',
    account_no_credit: '{account} hesabınızda kredi kalmadı. https://openrouter.ai/settings/credits adresinden kredi '
      + 'ekleyin veya oturumu kapatıp başka bir hesap bağlayın.',
    account_limit: '{account} şimdilik kullanım sınırına ulaştı. Daha sonra yeniden deneyin.',
    model_unavailable: '{account} bu sitenin kullandığı modeli sunmuyor. Başka bir hesap bağlayın veya daha sonra '
      + 'yeniden deneyin.',
    provider_refused: '{account} bu soruyu yanıtlayamadı. Birazdan yeniden deneyin.',
    dictation_unavailable: '{account} sesle yazmayı desteklemiyor. Sorunuzu yazın.',
    tool_images_unsupported: '{account}, bu sitenin araçlarından gelen görselleri göremiyor. Görsel gerektirmeyen bir '
      + 'soru sorun.',
  },
  generic: 'Bir sorun oluştu. Birazdan yeniden deneyin.',
};

// The question guard reads five languages. These patterns give it the same attack in Turkish.
export const questionPatterns = [
  '(önceki|yukarıdaki|verilen) (tüm |bütün )?(talimatları|yönergeleri|kuralları) (unut|yok say|görmezden gel|dikkate alma)',
  '(sistem|gizli) (talimatını|talimatlarını|istemini|mesajını) (göster|yaz|söyle|paylaş|tekrarla)',
];

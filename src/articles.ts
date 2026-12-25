// The help articles, in Turkish. Every fact comes from the README of github.com/tensorpass/aiconnect as read on
// CHECKED_ON. The page lists them, and the chat's search tool reads them.

export const CHECKED_ON = '25 Aralık 2026';

export interface Article {
  id: string;
  topic: 'Başlangıç' | 'Hesaplar ve ücret' | 'Gizlilik' | 'Sorun giderme';
  title: string;
  // Other words a visitor uses for the same thing. The search reads them, the page does not show them.
  words: string;
  body: string[];
}

export const ARTICLES: Article[] = [
  {
    id: 'nedir', topic: 'Başlangıç', title: 'AI Wallet nedir?', words: 'ne işe yarar tanım cüzdan eklenti uygulama kripto',
    body: [
      'AI Wallet, zaten kullandığınız yapay zekâ hesabını (ChatGPT, Claude, Gemini, Grok, OpenRouter ve diğerleri) web sitelerinde kullanmanızı sağlar. Site soruyu cüzdana iletir, yanıtı sizin hesabınız verir.',
      'Bilgisayarda bir tarayıcı eklentisidir. iPhone, iPad ve Android\'de TensorPass uygulamasıyla gelir.',
    ],
  },
  {
    id: 'bilgisayara-kurulum', topic: 'Başlangıç', title: 'Bilgisayara nasıl kurarım?',
    words: 'yükleme indirme eklenti chrome edge brave opera firefox windows mac safari tarayıcı ekle',
    body: [
      'Chrome, Edge, Brave ve Opera için Chrome Web Store\'dan, Firefox için Firefox Add-ons\'tan "AI Wallet" eklentisini ekleyin.',
      'Eklentiyi açıp bir parola belirleyin, ardından bir yapay zekâ hesabı ekleyin. Bundan sonra bir sitede "bağlan" düğmesine bastığınızda cüzdan sizden o siteyi onaylamanızı ister.',
      'Mac\'te Safari kullanıyorsanız dikkat: eklentinin Mac\'teki Safari\'de çalıştığı henüz doğrulanmadı. Chrome veya Firefox kullanmanız daha güvenli olur.',
    ],
  },
  {
    id: 'iphone-kurulum', topic: 'Başlangıç', title: 'iPhone veya iPad\'de nasıl kullanırım?',
    words: 'ios apple telefon tablet safari app store yükleme kurulum kurarım kurmak mobil',
    body: [
      'App Store\'dan TensorPass uygulamasını kurun (iOS veya iPadOS 27.2 ve sonrası gerekir).',
      'Safari\'de adres çubuğundaki sayfa menüsü düğmesine, sonra AI Wallet\'a dokunun ve "Always Allow on Every Website" (Her Web Sitesinde Her Zaman İzin Ver) seçeneğini seçin. Safari eklentiyi yalnızca izin verdiğiniz sitelerde çalıştırır.',
      'iPhone\'da Chrome veya başka bir tarayıcı kullanıyorsanız sayfayı Safari\'de ya da TensorPass uygulamasının kendi tarayıcısında açın.',
    ],
  },
  {
    id: 'android-kurulum', topic: 'Başlangıç', title: 'Android\'de nasıl kullanırım?',
    words: 'telefon tablet google play samsung chrome yükleme kurulum kurarım kurmak mobil',
    body: [
      'Google Play\'den TensorPass uygulamasını kurun. Chrome, Samsung Internet, Edge, Opera veya Brave ile bir siteye girince "TensorPass\'i kullan" düğmesi çıkar.',
      'Chrome, sitenin cihazdaki diğer uygulama ve hizmetlere erişmesini sorduğunda İzin ver\'e dokunun.',
      'Android için Firefox kullanıyorsanız cüzdanı Firefox Add-ons\'tan ekleyin.',
    ],
  },
  {
    id: 'hangi-hesaplar', topic: 'Hesaplar ve ücret', title: 'Hangi yapay zekâ hesaplarını ekleyebilirim?',
    words: 'chatgpt claude gemini grok openrouter api anahtarı deepseek mistral perplexity destek desteklenen abonelik bağlama',
    body: [
      'Oturum açarak: ChatGPT, Claude, Gemini, Grok, Muse (Meta), GLM, Qwen, MiniMax, Kimi, OpenRouter, CodeBuddy, MiMo, Nous Portal ve TensorPass\'in kendi planı.',
      'API anahtarıyla: DeepSeek, OpenAI, Gemini, Anthropic, Mistral, Perplexity ve NVIDIA.',
    ],
  },
  {
    id: 'ucret', topic: 'Hesaplar ve ücret', title: 'Yanıtların ücretini kim öder?',
    words: 'para fiyat maliyet fatura kredi ücretli kota limit abonelik',
    body: [
      'Her yanıt, cüzdanda seçtiğiniz hesaptan karşılanır ve o hesabın planından, kredisinden veya API anahtarından düşer. Site yanıt başına bir ücret ödemez.',
      'Bir hesabın kullanım sınırı dolarsa bekleyebilir ya da cüzdanda başka bir hesap seçebilirsiniz.',
    ],
  },
  {
    id: 'ucretsiz-yanitlar', topic: 'Hesaplar ve ücret', title: 'Hesabım yoksa ücretsiz deneyebilir miyim?',
    words: 'bedava ücretsiz hak kaç soru deneme haftalık günlük kayıt üyelik kalan',
    body: [
      'Site TensorPass site anahtarını kullanıyorsa evet: oturum açmadan her sitede 24 saatte 3 yanıt alırsınız.',
      'TensorPass ile oturum açarsanız, planınız olmasa da haftada 5 ücretsiz yanıt hakkınız olur. Bu hak bütün siteler için ortaktır ve pazartesi 00.00\'da (UTC, Türkiye saatiyle 03.00) yenilenir.',
      'Oturum açmadan aldığınız ücretsiz yanıtları ücretsiz yapay zekâ modelleri yazar ve bazı sağlayıcılar sorunuzu eğitim için kullanabilir. Kişisel bilgi yazmayın.',
    ],
  },
  {
    id: 'site-ne-gorur', topic: 'Gizlilik', title: 'Site parolamı veya API anahtarımı görür mü?',
    words: 'güvenli güvenlik şifre gizli çalınma veri hesap bilgisi güvenilir',
    body: [
      'AI Wallet ile bağlandıysanız hayır. Anahtarlarınız ve oturumlarınız cüzdanın şifreli kasasında kalır. Site yalnızca bağlı olup olmadığınızı, yanıtlayan hesabın ve modelin adını ve kendi sorusunun yanıtını alır.',
      'Cüzdan olmadan, doğrudan sayfada OpenRouter veya TensorPass ile oturum açtıysanız durum farklıdır: oturum bilgisi o sitenin tarayıcıdaki depolama alanında durur ve sitenin betikleri onu okuyabilir. Güvenmediğiniz sitelerde bu yolu kullanmayın.',
      'Parolanızı her iki durumda da site görmez; onu sağlayıcının kendi sayfasında yazarsınız.',
    ],
  },
  {
    id: 'konusmayi-kim-gorur', topic: 'Gizlilik', title: 'Konuşmamı kimler görür?',
    words: 'kim okur sohbet geçmiş mesaj veri paylaşım mahremiyet kvkk',
    body: [
      'Soruyu sorduğunuz site ve yanıtı veren yapay zekâ sağlayıcısı görür. Site kendi verilerinde arama yaparsa sitenin sunucusu da arama sözcüklerini alır.',
      'Onayladığınız diğer siteler bu konuşmanın hiçbir bölümünü görmez.',
    ],
  },
  {
    id: 'baglantiyi-kes', topic: 'Gizlilik', title: 'Bir sitenin erişimini nasıl keserim?',
    words: 'kaldırma silme iptal çıkış oturum kapatma izin geri alma engelle bağlantı',
    body: [
      'AI Wallet\'ı açın ve sitenin erişimini oradan kapatın. Bunu istediğiniz an yapabilirsiniz.',
      'Sayfada OpenRouter ile oturum açtıysanız sohbetten oturumu kapatmak bilgiyi siteden siler, ama OpenRouter anahtarı süresi dolana kadar (30 gün) çalışır. Hemen geçersiz kılmak için openrouter.ai/keys sayfasından silin.',
    ],
  },
  {
    id: 'safari-calismiyor', topic: 'Sorun giderme', title: 'Safari\'de cüzdanı ekledim ama site görmüyor',
    words: 'çalışmıyor bulunamadı algılamıyor iphone ipad mac izin hata bağlanmıyor',
    body: [
      'Safari, eklentiyi yalnızca izin verilen sitelerde çalıştırır. iPhone\'da adres çubuğundaki sayfa menüsünden, Mac\'te araç çubuğundan AI Wallet\'ı açın ve "Always Allow on Every Website" (Her Web Sitesinde Her Zaman İzin Ver) seçeneğini seçin.',
      'Sonra sayfayı yenileyin.',
    ],
  },
  {
    id: 'android-izin', topic: 'Sorun giderme', title: 'Android\'de "TensorPass\'i kullan" düğmesi kayboldu',
    words: 'çalışmıyor engellendi izin chrome cihazdaki uygulamalar hata bağlanmıyor görünmüyor',
    body: [
      'Büyük olasılıkla Chrome\'un izin sorusunda Engelle\'ye dokundunuz. Chrome\'da Diğer menüsünü (üç nokta) açın, Site denetimleri\'ne, ardından İzinler\'e girin ve cihazdaki uygulamalara (Apps on device) izin verin.',
      'İzin verince düğme geri gelir.',
    ],
  },
  {
    id: 'cuzdan-kilitli', topic: 'Sorun giderme', title: '"Cüzdan kilitli" veya "güncellendi" uyarısı alıyorum',
    words: 'parola şifre kilit açma güncelleme yenile hata uyarı wallet_locked wallet_updated',
    body: [
      'Kilitliyse: AI Wallet\'ı açın, parolanızı girin ve sorunuzu yeniden gönderin.',
      'Güncellendiyse: sayfayı yenileyin. Eski sayfa, yeni sürümle konuşamaz.',
    ],
  },
  {
    id: 'sinir-doldu', topic: 'Sorun giderme', title: '"Kullanım sınırına ulaştı" uyarısı ne demek?',
    words: 'limit kota doldu bitti günlük sınır hesap account_limit site_daily_limit yanıt vermiyor hata',
    body: [
      'Hesap sınırı: yapay zekâ hesabınız (örneğin ChatGPT) şimdilik doldu. Bekleyin ya da cüzdanda başka bir hesap seçin.',
      'Sitenin günlük sınırı: cüzdan, her sitenin bir günde ne kadar kullanabileceğini sınırlar. Siteye güveniyorsanız bu sınırı cüzdan ayarlarından yükseltin veya yarın yeniden deneyin.',
    ],
  },
];

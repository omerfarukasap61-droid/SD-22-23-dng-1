// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const totalQuestionsElement = document.getElementById('total-questions');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Solunum Dolaşım 1. Döngü 22-23)
// NOT: PDF'te cevap anahtarı olmadığı için varsayılan olarak A şıkkı doğru kabul edilmiştir.
// Lütfen cevap anahtarını kontrol ederek 'correctAnswer' alanlarını güncelleyiniz.

const questions = [
  {
    "qNumber": "1",
    "question": "Radyografisi verilen hasta için en muhtemel tanı hangisidir?",
    "options": [
      "Pnömoni",
      "Akciğer kanseri",
      "Ampiyem",
      "KOAH",
      "Sarkoidoz"
    ],
    "correctAnswer": "Pnömoni"
  },
  {
    "qNumber": "2",
    "question": "Dekübitis akciğer grafisi hangi amaç için alınır?",
    "options": [
      "Az miktardaki plevral sıvıyı daha erken görüntüleyebilmek için",
      "Apikal yerleşimli, klavikula arkası lezyonları görüntülemek için",
      "Kalp arkasına gizlenmiş lezyonları görüntülemek için",
      "Az miktardaki pnömotoraksı görüntülemek için",
      "Endobronşiyal lezyonları tahmin etmek için"
    ],
    "correctAnswer": "Az miktardaki plevral sıvıyı daha erken görüntüleyebilmek için"
  },
  {
    "qNumber": "3",
    "question": "Aşağıda verilenlerden hangisi pulmoner tromboemboli tanısında başvurulan bir klinik skorlama sistemidir?",
    "options": [
      "Wells skorlama sistemi",
      "CURB-65 skorlama sistemi",
      "Light skorlama sistemi",
      "TNM skorlama sistemi",
      "Apache skorlama sistemi"
    ],
    "correctAnswer": "Wells skorlama sistemi"
  },
  {
    "qNumber": "4",
    "question": "Aşağıdaki ifadelerden hangisi doğrudur?",
    "options": [
      "Ketoasidoz komasındaki olguda Kussmaul solunumu görülür",
      "Stridor, hemen daima astıma işaret eder",
      "Pnömonide vibrasyon torasikte azalma beklenir",
      "Plevral efüzyonda her zaman ronküs duyulur",
      "İleri amfizemde perküsyonda matite alınır"
    ],
    "correctAnswer": "Ketoasidoz komasındaki olguda Kussmaul solunumu görülür"
  },
  {
    "qNumber": "5",
    "question": "Ateş ve yan ağrısı şikayetleri ile başvuran ve inceleme sonunda sağ hemitoraksta plevral sıvı saptanan 43 yaşındaki erkek hastaya torasentez yapıldı. Alınan sıvıda 13.000 lökosit, 30 mg/dL trigliserid, 20 mg/dl kolesterol, 1500 IU/L LDH ve pH-7.1 olarak saptandı. Bu özellikler aşağıdakilerden hangisi ile uyumludur?",
    "options": [
      "Ampiyem",
      "Hemorajik sıvı",
      "Şilotoraks",
      "Psödoşilotoraks",
      "Transuda"
    ],
    "correctAnswer": "Ampiyem"
  },
  {
    "qNumber": "6",
    "question": "Kan tükürme ve nefes darlığı şikayeti ile başvuran 81 yaşındaki erkek hastanın akcier radyografisinde bibaziler lineer opasiteler ve hampton hörgücü opasite saptandı. Bu olguda en olası tanı hangisidir?",
    "options": [
      "Pulmoner emboli",
      "Akciğer karsinomu",
      "Pnömoni",
      "Astım",
      "Pnömotoraks"
    ],
    "correctAnswer": "Pulmoner emboli"
  },
  {
    "qNumber": "7",
    "question": "Yan ağrısı şikayeti ile başvuran ve pnömotoraks tanısı konulan 33 yaşındaki hastanın muayene bulgularından olamaz?",
    "options": [
      "Göğüs expansiyonunda artış",
      "Hipersonorite",
      "Vibrasyon torasikte azalma",
      "Solunum seslerinde azalma",
      "Palpasyonda ciltte krepitasyon"
    ],
    "correctAnswer": "Göğüs expansiyonunda artış"
  },
  {
    "qNumber": "8",
    "question": "Nefes darlığı ve ateş şikayetleri ile başvuran 28 yaşındaki hastanın muayenesinde sağ hemitoraksta solunum sesleri ve vibrasyon torasik azalmış alındı. Yapılan perküsyonda matite alınan bu hastada en olası patoloji hangisi olabilir?",
    "options": [
      "Ampiyem",
      "Pnömoni",
      "Pnomotoraks",
      "KOAH alevlenme",
      "İdiyopatik pulmoner fibrozis"
    ],
    "correctAnswer": "Ampiyem"
  },
  {
    "qNumber": "9",
    "question": "Küçük hücreli dışı akciğer karsinomu tanısı alan beş farklı olgu aşağıda verilmiştir. Bu olgulardan hangisi ameliyat için uygundur?",
    "options": [
      "Sağ üst lob bronşu invazyonu olan",
      "Vena cava superior sendromu olan",
      "Malign plevral sıvı saptanan hasta",
      "Kort vokal paralizili olgu",
      "Myokard invazyonu saptanan olgu"
    ],
    "correctAnswer": "Sağ üst lob bronşu invazyonu olan"
  },
  {
    "qNumber": "10",
    "question": "Boyunda şişlik nedeniyle başvuran 60 yaşındaki erkek hastanın fizik muayenesinde solda servikal 2 cm boyutlu sert ve fiske lenfadenopati saptandı. Akciğer grafisinde sol hiler 4 cm boyutlu kitle izlenen hastada servikal kitleden yapılan aspirasyon biyopsisi ile küçük hücreli akciğer kanseri tanısı konuldu. Performansı iyi durumdaki bu olguda en uygun tedavi seçeneği hangisidir?",
    "options": [
      "Kemoterapi",
      "Radyoterapi",
      "Cerrahi tedavi",
      "Palyatif tedavi",
      "Semptomatik hale gelinceye kadar tedavisiz izlem"
    ],
    "correctAnswer": "Kemoterapi"
  },
  {
    "qNumber": "11",
    "question": "Akciğer kanseri ile ilgili yanlışı işaretleyiniz?",
    "options": [
      "Büyüyen kitlede kaviteleşme özellikle adenokanserlerde görülür.",
      "Hiperkalsemi özellikle epidermoid kanserlere eşlik eder.",
      "Paraneoplastik sendromlar en çok küçük hücreli akciğer kanserlerinde görülür.",
      "Kanser ölümleri arasında ilk sırada yer alır.",
      "İnsidansı gelişmiş ülkelerde azalma, gelişmekte olan Ülkelerde ise artış eğilimindedir."
    ],
    "correctAnswer": "Büyüyen kitlede kaviteleşme özellikle adenokanserlerde görülür."
  },
  {
    "qNumber": "12",
    "question": "Ev hanımı 44 yaşında kadın hasta 20 paket yıl sigara kullanmakta iken sarkoidoz tanısı alınca sigara bırakma polikliniğine başvurmuş. Hastanın değerlendirilmesindeki en önemli parametre aşağıdakilerden hangisi olmalıdır?",
    "options": [
      "Nikotin bağımlılık seviyesi",
      "Geçirdiği hastalıklar",
      "Önceki bırakma girişimleri",
      "İçtiği sigaranın markası",
      "Sigara dışı tütün kullanımı"
    ],
    "correctAnswer": "Nikotin bağımlılık seviyesi"
  },
  {
    "qNumber": "13",
    "question": "Aşağıdakilerden hangisi nikotin molekülü için doğrudur?",
    "options": [
      "Alkali ortamda kolay emilir",
      "Sıvı formu yoktur",
      "Kotinin kanda 64 saat kalır",
      "Bir sigarada ortalama 40mg vardır",
      "Vazodilatatör etkilidir"
    ],
    "correctAnswer": "Alkali ortamda kolay emilir"
  },
  {
    "qNumber": "14",
    "question": "Size gelmeden 10 gün önce grip geçiren 24 yaşındaki kadın hastanın hastanın son 5 gündür kuru vasıfta başlayan ve özellikle sabahları şiddetini artıran öksürüğü olmaya başlamış. FM'de farinksini hiperemik ve postanazal akıntısını (+) saptadıktan sonra tedavisini nasıl planlarsınız?",
    "options": [
      "Birinci kuşak antihistaminikler ve nazal dekonjestan",
      "Üçüncü kuşak antihistaminikler ve nazal dekonjestan",
      "Birinci kuşak antihistaminikler ve proton pompa inhibitörü",
      "Üçüncü kuşak antihistaminikler ve amoksisilin",
      "İkinci kuşak antihistaminikler ve levofloksasin"
    ],
    "correctAnswer": "Birinci kuşak antihistaminikler ve nazal dekonjestan"
  },
  {
    "qNumber": "15",
    "question": "Ampiyem tanı kriterlerinden hangisi doğrudur?",
    "options": [
      "Plevral sıvı pH<7,2",
      "Plevral sıvı LDH<150IU",
      "Plevral sıvı Htc>%68",
      "Plevral kolesterol>20mg/dl",
      "Plevral glukoz>150mg/dl"
    ],
    "correctAnswer": "Plevral sıvı pH<7,2"
  },
  {
    "qNumber": "16",
    "question": "Polikliniğinize sigarayı bırakmak istediğini söyleyen 64 yaşında erkek hasta başvuruyor. Daha önce bırakma girişimi olmamış. Son 10 yıldır günde 10 adet sigara İçiyormuş. İlk sigarasını sabah uyandıktan 1 saat sonra İçiyormuş. Son 1 yıldır HT (Beta blokör kullanıyor), Psöriyasiz 20 yıldır varmış. Hastanın tam diş protezi varmış. Tetkiklerinde patoloji saptamadığınız bu hastanın davranış tedavisine ek olarak hangi tedaviyi önerirdiniz?",
    "options": [
      "Nikotin sakızı 2mg başlardım",
      "Nikotin sakızı 4mg başlardım",
      "Nikotin bandı 30TTS başlardım",
      "Nikotin bandı 20TTS başlardım",
      "Nikotin bandı 10TTS başlardım"
    ],
    "correctAnswer": "Nikotin sakızı 2mg başlardım"
  },
  {
    "qNumber": "17",
    "question": "Size gelmeden 7 gün önce grip geçiren 44 yaşındaki erkek hastanın hastanın son 2 gündür kuru vasıfta başlayan ve özellikle sabahları şiddetini artıran öksürüğü olmaya başlamış. FM'de farinksini hiperemik ve postanazal akıntısını (+) saptadıktan sonra tedavisini nasıl planlarsınız?",
    "options": [
      "Birinci kuşak antihistaminikler ve nazal dekonjestan",
      "Birinci kuşak antihistaminikler ve sistemik steroid",
      "Birinci kuşak antihistaminikler ve tiotroprium",
      "Birinci kuşak antihistaminikler ve amoksisilin",
      "Birinci kuşak antihistaminikler ve salbutamol"
    ],
    "correctAnswer": "Birinci kuşak antihistaminikler ve nazal dekonjestan"
  },
  {
    "qNumber": "18",
    "question": "Plevral ağrı için hangisi doğrudur?",
    "options": [
      "Yan bölgede lokalize edilir",
      "Dermatomal düzen göstermez",
      "Antiinfalmatuvar tedaviye cevap vermez",
      "Ağrı sternal bölgede hissedilir",
      "Ağrı künt özelliktedir"
    ],
    "correctAnswer": "Yan bölgede lokalize edilir"
  },
  {
    "qNumber": "19",
    "question": "Polikiliniğinize sigarayı bırakmak istediğini söyleyen 64 yaşında erkek hasta başvuruyor. Daha önce 3 kez bırakma girişimi olmuş ve sadece 1 gün bırakabilmiş. Hastanın son 1 yıldır günde 10 adet olan sigara miktarı son 6 aydır 32 adete çıkmış ve son 1 yıldır ilk sigarasını sabah uyandıktan sonraki ilk 10 dakika İçinde İçiyormuş. Hastayı psikiyatri de görmüş ve majör depresyon tanısı almış, antidepresan tedavi başlanmış. Hasta ısrarla sigarayı bırakmak istiyor. Bu hastanın tedavisini nasıl planlarsınız?",
    "options": [
      "Antidepresan tedavisi sonrası değerlendiririm",
      "Sadece davranış değişikliği öneririm",
      "Davranış Tedavisi+Nikotin pastili 2mg/2 satte bir",
      "Davranış Tedavisi+Nikotin sakızı 2mg/1 satte bir",
      "Davranış Tedavisi+Bupropion"
    ],
    "correctAnswer": "Antidepresan tedavisi sonrası değerlendiririm"
  },
  {
    "qNumber": "20",
    "question": "Bronşektazi için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Silendirik bronşektazide dallanma sayısı normaldir",
      "Varikoz bronşektazide dallanma sayısı normaldir",
      "Silendirik bronşektazide dallanma sayısı azalır",
      "Sakküler bronşektazide dallanma sayısı normaldir",
      "Silendirik bronşektazide duvarlar normaldir"
    ],
    "correctAnswer": "Silendirik bronşektazide dallanma sayısı normaldir"
  },
  {
    "qNumber": "21",
    "question": "Dispne şiddetini ölçen Medical Research Council skalası için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Düz yolda yaşıtlarından daha yavaş yürümede dispne var-mMRC2",
      "Düz yolda hızlı yürümede dispne var-mMRC2",
      "Düz yolda hızlı yürümede dispne yok-mMRC1",
      "Hafif yokuşta dispne var-mMRC3",
      "Kendi hızında yürürken durup soluklanma gereği var- mMRC3"
    ],
    "correctAnswer": "Düz yolda yaşıtlarından daha yavaş yürümede dispne var-mMRC2"
  },
  {
    "qNumber": "22",
    "question": "Aşağıdaki ifadelerden hangisi doğrudur?",
    "options": [
      "Plevral hastalıklarda frotman duyulabilir",
      "Stridor, hemen daima astıma işaret eder",
      "Pnömonide vibrasyon torasikte azalma beklenir",
      "İleri amfizemde perküsyonda matite alınır",
      "Manşet ralleri KOAH'a özgüdür"
    ],
    "correctAnswer": "Plevral hastalıklarda frotman duyulabilir"
  },
  {
    "qNumber": "23",
    "question": "Aşağıdakilerden hangisi Astım ve KOAH arasındaki farklar açısından yanlıştır?",
    "options": [
      "Hava yolu hiperreaktivitesi KOAH'da daha belirgindir",
      "Hava yolu obstrüksiyonun reversibi özelliği astımda daha belirgindir",
      "Parankim harabiyeti KOAH'da mevcuttur",
      "KOAH'lı hastalar genellikle daha ileri yaştadır",
      "Sigara öyküsü KOAH'da daha sıktır"
    ],
    "correctAnswer": "Hava yolu hiperreaktivitesi KOAH'da daha belirgindir"
  },
  {
    "qNumber": "24",
    "question": "Aşağıdaki durumlardan hangisinde DLCO'da azalma beklenmez?",
    "options": [
      "Yatar pozisyon",
      "İleri yaş",
      "Amfizem",
      "Pulmoner Ödem",
      "İnterstisyel akciğer hastalıkları"
    ],
    "correctAnswer": "Yatar pozisyon"
  },
  {
    "qNumber": "25",
    "question": "Aşağıdakilerden hangisi SFT (Solunum Fonksiyon Testi) İçin kontrendike değildir?",
    "options": [
      "Morbid Obezite",
      "Son 1 ay içinde geçirilmiş myokard infarktüsü",
      "Yakın tarihli göz operasyonu geçirme",
      "Serebral anevrizma varlığı",
      "Sebebi bilinmeyen hemoptizi"
    ],
    "correctAnswer": "Morbid Obezite"
  },
  {
    "qNumber": "26",
    "question": "Aşağıdaki amfizem özelliklerine göre eşleştirmelerden yanlış olanı hangisidir?",
    "options": [
      "Paraseptal amfizem-Sigara içimine bağlı gelişir",
      "Panasiner amfizem-Alfa-1 Antitiripsin eksikliğine bağlı gelişir",
      "Sentriasiner amfizem- Üst lob ağırlıklı tutulum mevcuttur",
      "Paraseptal amfizem-Spontan pnömotoraks sık görülür",
      "Panasiner amfizem-Alt lob ağırlıklı tutulum mevcuttur"
    ],
    "correctAnswer": "Paraseptal amfizem-Sigara içimine bağlı gelişir"
  },
  {
    "qNumber": "27",
    "question": "Aşağıdakilerden hangisi KOAH'da pulmoner vasküler sistemde gelişebilecek değişikliklerden biri değildir?",
    "options": [
      "Endotelde CD4+ T lenfosit infiltrasyonu",
      "Pulmoner arterlerde hipoksemiye sekonder vazokonstrüksiyon",
      "Damar yatağında anatomik kayıp",
      "Damar duvarı düz kaslarında hipertrofi",
      "Pulmoner hipertansiyon"
    ],
    "correctAnswer": "Endotelde CD4+ T lenfosit infiltrasyonu"
  },
  {
    "qNumber": "28",
    "question": "Aşağıdakilerden hangisi atakla gelen bir KOAH hastasında hastaneye yatış gerektiren durumlardan biri değildir?",
    "options": [
      "Lökosit sayısının 10.000/mm3'ün üzerinde olması",
      "Acil serviste uygulanan tedaviye yanıt alınamamış olması",
      "Ciddi ek hastalıklarının olması",
      "Yetersiz ev desteği",
      "Daha önce olmayan fizik muayene bulgularının eklenmesi"
    ],
    "correctAnswer": "Lökosit sayısının 10.000/mm3'ün üzerinde olması"
  },
  {
    "qNumber": "29",
    "question": "Aşağıdakilerden hangisi KOAH'da USOT (Uzun Süreli Oksijen Tedavisi) endikasyonlarından değildir ?",
    "options": [
      "Hematokrit değerinin %55'in altında olması",
      "PaO2'nın 55 mmHg 'nın altında olması",
      "SaO2'nin %88'in altında olması",
      "Kor pulmonale ile birlikte kalp yetmezliğinin olması",
      "Kor pulmonale varlığında EKG'de \"p\" dalgasının olması"
    ],
    "correctAnswer": "Hematokrit değerinin %55'in altında olması"
  },
  {
    "qNumber": "30",
    "question": "Aşağıdakilerden hangisi astımla ilgili yanlıştır",
    "options": [
      "Solunum fonksiyon testlerinde restriktif kusur görülür",
      "Hava yolu obstrüksiyonu reversibidir",
      "Günlük PEF (Peak Expiratory Flow) değişkenliği gözlenebilir",
      "Solunum fonksiyon testinin normal olması astımı ekarte ettirmez",
      "Astım gelişmesinde genetik faktörlerin rolü vardır"
    ],
    "correctAnswer": "Solunum fonksiyon testlerinde restriktif kusur görülür"
  },
  {
    "qNumber": "31",
    "question": "Aşağıdakilerden hangisi astımda hava yollarında meydana gelen kalıcı değişikliklerden değildir?",
    "options": [
      "Mukus yapımında artma",
      "Subepitelial fibrozis",
      "Bronş düz kas hipertrofisi",
      "Mukus bezlerinde hiperplazi",
      "Revaskülarizasyon"
    ],
    "correctAnswer": "Mukus yapımında artma"
  },
  {
    "qNumber": "32",
    "question": "Aşağıdaki durumlardan hangisinde vibrasyon torasik artmış olarak saptanır?",
    "options": [
      "Pnömoni",
      "Pnömotoraks",
      "Plevral efüzyon",
      "Ampiyem",
      "Yaygın plevral kalınlaşma"
    ],
    "correctAnswer": "Pnömoni"
  },
  {
    "qNumber": "33",
    "question": "Aşağıda verilen asit-baz bozukluğu sebep sonuç İlişkilerinden hangisi yanlıştır?",
    "options": [
      "Pulmoner Emboli-Solunumsal Asidoz",
      "Anksiyete-Solunumsal Alkaloz",
      "Metanol intoksikasyonu-Metabolik asidoz",
      "Solunum depresyonu-Solunumsal asidoz",
      "Diüretik kullanımı-Metabolik alkaloz"
    ],
    "correctAnswer": "Pulmoner Emboli-Solunumsal Asidoz"
  },
  {
    "qNumber": "34",
    "question": "Aşağıdakilerden hangisi Astım ve KOAH arasındaki farklar açısından yanlıştır?",
    "options": [
      "Hava yolu hiperreaktivitesi KOAH'da daha belirgindir",
      "Hava yolu obstrüksiyonun reversibi özelliği astımda daha belirgindir",
      "Parankim harabiyeti KOAH'da mevcuttur",
      "KOAH'lı hastalar genellikle daha ileri yaştadır",
      "Sigara öyküsü KOAH'da daha sıktır"
    ],
    "correctAnswer": "Hava yolu hiperreaktivitesi KOAH'da daha belirgindir"
  },
  {
    "qNumber": "35",
    "question": "Aşağıdaki hastalıklardan hangisi çomak parmak sebeplerinden biri değildir?",
    "options": [
      "Kronik Pulmoner Emboli",
      "Bronşiektazi",
      "Akciğer kanseri",
      "Akciğer absesi",
      "İdiopatik pulmoner fibrozis"
    ],
    "correctAnswer": "Kronik Pulmoner Emboli"
  },
  {
    "qNumber": "36",
    "question": "Karbonmonoksit intoksikasyonu ile ilgili hangisi yanlıştır?",
    "options": [
      "COHb >%30 düzeyinde kardiyopulmoner fonksiyon bozukluğu ve ölüme neden olur",
      "Sitokrom-a 3 e bağlanarak hücresel solunumda azalmaya neden olur",
      "Karboksihemoglobin oluşumuna neden olarak kanın 02 taşıma kapasinde bozulmaya neden olur",
      "Karboksimyoglobin oluşumuna neden olarak myokard ve iskelet kaslarında fonksiyon bozukluğuna neden olur",
      "Uygun hastalar derhal hiperbarik oksijen tedavisi için refere edilmelidir"
    ],
    "correctAnswer": "COHb >%30 düzeyinde kardiyopulmoner fonksiyon bozukluğu ve ölüme neden olur"
  },
  {
    "qNumber": "37",
    "question": "Oksijen destek tedavileri ile ilgili hangisi yanlıştır?",
    "options": [
      "Yüksek akımlı nazal kanül cihazı ile hastaya tidal volüm desteği de sağlanır",
      "Nazal kanül ile %44 ün üzerinde oksijen verilebilmesi mümkün değildir",
      "Rezervuarlı oksijen maskesi daha yüksek genellikle %80 ve üzeri oksijen ihtiyacında tercih edilir",
      "Yüksek akımlı nazal kanül belirli bir akış hızı ile oksijen desteği sağlar",
      "Noninvaziv mekanik ventilasyon uygulanan hastanın spontan solunumunun olması gerekmektedir"
    ],
    "correctAnswer": "Yüksek akımlı nazal kanül cihazı ile hastaya tidal volüm desteği de sağlanır"
  },
  {
    "qNumber": "38",
    "question": "Aşağıdakilerden hangisi ARDS Berlin kriterlerinden değildir?",
    "options": [
      "PaO2/FiO2 oranı > 300 mmHg olmalıdır",
      "Pulmoner ödeme bilateral opasiteler eşlik etmeli (başka bir nedene bağlı olmaksızın)",
      "Solunumsal şikayetler en az 1 hf olmalı veya bir önceki haftaya göre kötüleşmeli",
      "Zeminde Kalp yetmezliği olmamalı (EKO ile dışlanmalı)",
      "PaO2/FiO2 oranı < 300 mmHg olmalıdır"
    ],
    "correctAnswer": "PaO2/FiO2 oranı > 300 mmHg olmalıdır"
  },
  {
    "qNumber": "39",
    "question": "İnhalasyona Bağlı Akciğer hasarında, hasarın boyutu aşağıdakilerden hangisi ile ilişkili değildir?",
    "options": [
      "Hastanın cinsiyeti",
      "Suda çözünürlüğü",
      "Sigara öyküsü",
      "Maruz kalınan süre",
      "Partikül büyüklüğü"
    ],
    "correctAnswer": "Hastanın cinsiyeti"
  },
  {
    "qNumber": "40",
    "question": "Aşağıdakilerden hangilerinde esas solunumsal problem Tip-II solunum yetmezliği değildir?",
    "options": [
      "Şok",
      "Santral sinir sistemi disfonksiyonu",
      "KOAH",
      "Nöromuskuler Hastalık",
      "Obezite Hipoventilasyon Sendromu"
    ],
    "correctAnswer": "Şok"
  },
  {
    "qNumber": "41",
    "question": "Anaflaksi tedavisinde alttaki takip ve tedavi uygulamalarından doğru olanı seçiniz?",
    "options": [
      "Adrenalin im olarak 0.01 mg/kg (1:1000) erişkinlerde maksimum tek seferde 0,5 mg olarak uygulanır",
      "Anaflaksi durumunda sıvı kısıtlaması yapılır",
      "Tedavide beta-2 agonistler kontrendikedir",
      "Solunum sıkıntısı olan hastalar en az 2-4 saat yakından İzlenmelidir",
      "Metilprednizolon hiperglisemi yan etkisi nedeni ile önerilmemektedir"
    ],
    "correctAnswer": "Adrenalin im olarak 0.01 mg/kg (1:1000) erişkinlerde maksimum tek seferde 0,5 mg olarak uygulanır"
  },
  {
    "qNumber": "42",
    "question": "Hangisi yanlıştır?",
    "options": [
      "İhtiyacı olmasa da bir hastaya fazladan oksijen vermenin bir zararı yoktur",
      "Akut durumlarda hastada PaO2<60 mmHg ise oksijen tedavisi başlanmalıdır",
      "Stabil dönemde ve tedavi almakta olan bir kronik hastada kor pulmonale bulgusu varsa PaO2 değeri 60 mmHg'dan düşük İse sürekli oksijen tedavisi başlanır",
      "Hastada solunum ve/veya dolaşım arresti varsa hemen oksijen tedavisine başlanır",
      "Akut olarak hipotansiyon veya metabolik asidoz saptanan bir hastada oksijen tedavisine başlanmalıdır"
    ],
    "correctAnswer": "İhtiyacı olmasa da bir hastaya fazladan oksijen vermenin bir zararı yoktur"
  },
  {
    "qNumber": "43",
    "question": "Hangisi meslek hastalığı terminolojisiyle uyumlu değildir?",
    "options": [
      "O işyerine girdikten sonra yakınmaların artması",
      "O işyerinde benzer yakınmaları olan bireylerin varlığı",
      "Mesai günlerinde tatil günlerine oranla yakınmaların fazlalaşması",
      "O işyerinde o hastalığa neden olduğu bilinen bir faktörün var olması",
      "Meslek hastalığı olarak bilinen bir hastalıkla uyumlu yakınmaların işe başladıktan sonra ortaya çıkması"
    ],
    "correctAnswer": "O işyerine girdikten sonra yakınmaların artması"
  },
  {
    "qNumber": "44",
    "question": "COVID 19 hastalığının seyri ile ilgili yanlışı bulunuz",
    "options": [
      "Akut gürültülü bir hastalıktır, kalıcı, kronik sorunlara yol açmaz",
      "Asemptomatik seyredebilir",
      "Hafif ÜSYE şeklinde seyredebilir",
      "Pnömoniye neden olabilir",
      "Ağır pnömoni, solunum yetmezliği, multiorgan yetmezliği yapabilir"
    ],
    "correctAnswer": "Akut gürültülü bir hastalıktır, kalıcı, kronik sorunlara yol açmaz"
  },
  {
    "qNumber": "45",
    "question": "Tüberküloz tedavisi sırasında İlaçla ilişkili toksik hepatit geliştiğinde hangisi yapılmaz?",
    "options": [
      "ALT ve AST yüksekliği en az bir ay süreyi aşacak şekilde devamlılık göstermeden ilaç kesilmez",
      "Hepatitle ilişkili klinik bulgu (sarılık, kusma vb) varsa İlaç kesilir",
      "Total bilirubin 1,5 gr/dl'den yüksekse geçmişse ilaç kesilir",
      "ALT ve AST normal düzeyin üst sınırını 3 kat aşmışsa ilaç kesilir",
      "Transaminazlar hastadaki başlangıç değerinin 5 katını geçmişse ilaç kesilir"
    ],
    "correctAnswer": "ALT ve AST yüksekliği en az bir ay süreyi aşacak şekilde devamlılık göstermeden ilaç kesilmez"
  },
  {
    "qNumber": "46",
    "question": "Tüberküloz tanısı konmuş yeni olgunun tedavisinde hangisi yanlıştır?",
    "options": [
      "Tedavinin 2'nci ayı sonunda ARB pozitif çıkarsa tedavi başarısızlığı kabul edilip özel merkezlere hasta sevk edilir.",
      "Tedavi sırasında aylık olarak hasta kontrollere çağrılır",
      "İlk 2 ay 4'lü; sonrasında 4 ay 2'li ilaçla toplam 6 ay tedavi uygulanır",
      "Tedaviye 4 ilaçla başlanır",
      "İlaçlar sabah aç kamına hepsi birlikte alınır"
    ],
    "correctAnswer": "Tedavinin 2'nci ayı sonunda ARB pozitif çıkarsa tedavi başarısızlığı kabul edilip özel merkezlere hasta sevk edilir."
  },
  {
    "qNumber": "47",
    "question": "Akciğer tüberkülozu tanısı için yeterli olmayan yöntem aşağıdakilerden hangisidir?",
    "options": [
      "Semptom ve radyografisi tüberkülozla uyumlu bir hastada radyolojik olarak akciğer üst lop apikoposterior veya alt lop süperior segmentlerinde kaviter lezyonların varlığının görülmesi",
      "Semptom ve radyografisi tüberkülozla uyumlu bir hastada balgam yaymada ARB pozitifliği",
      "Semptom ve radyografisi tüberkülozla uyumlu bir hastada balgam kültüründe tüberküloz basilinin Üretilmesi",
      "Semptom ve radyografisi tüberkülozla uyumlu bir hastada alınan biyopside tipik kazeifikasyon nekrozu gösteren granülomların varlığının gösterilmesi",
      "Semptom ve radyografisi tüberkülozia uyumlu bir hastadan alınan örneklerde PCR veya GeneXpert gibi moleküler yöntemlerle tüberküloz basilinin tipik DNA/RNA diziliminin varlığının gösterilmesi"
    ],
    "correctAnswer": "Semptom ve radyografisi tüberkülozla uyumlu bir hastada radyolojik olarak akciğer üst lop apikoposterior veya alt lop süperior segmentlerinde kaviter lezyonların varlığının görülmesi"
  },
  {
    "qNumber": "48",
    "question": "Tüberkülozun halen en öldürücü hastalıklar arasında olmasının asıl nedeni hangisidir?",
    "options": [
      "Küresel tüberküloz kontrolü için gereken para kaynağının olmaması",
      "Tüberküloz hastalığının etyo-patogenezinin bilinememesi",
      "Tüberküloz tansının çok zor konulması",
      "Tüberkülozda etkili ilaçların olmayışı",
      "Tüberküloz aşısının bulunamayışı"
    ],
    "correctAnswer": "Küresel tüberküloz kontrolü için gereken para kaynağının olmaması"
  },
  {
    "qNumber": "49",
    "question": "Pnömonili hastanın radyolojik görünümüyle karışabilecek hastalıklar arasında olmayanı seçiniz?",
    "options": [
      "Astım atağı",
      "Pulmoner vaskülitler",
      "Pulmoner tromboemboli",
      "Alveoler hemoraji",
      "Pulmoner vaskülitler"
    ],
    "correctAnswer": "Astım atağı"
  },
  {
    "qNumber": "50",
    "question": "Toplumda gelişmiş pnömonilerde bilgisayarlı tomografi endikasyonları arasında olmayanı seçiniz?",
    "options": [
      "Göğüs radyografisine göre akciğeri daha iyi değerlendirebilmek için",
      "Tedaviyle iyileşmeyen hastada",
      "Klinik olarak kötüye giden hastada",
      "Tümör, vaskülit gibi ayırıcı tanıda farklı patolojilerden kuşkulanılması halinde",
      "Pulmoner tromboemboli kuşkusunun olması durumunda"
    ],
    "correctAnswer": "Göğüs radyografisine göre akciğeri daha iyi değerlendirebilmek için"
  },
  {
    "qNumber": "51",
    "question": "Pnömonide radyolojik bulgunun görülmemesine neden olan durumlar arasında olmayanı İşaretleyiniz?",
    "options": [
      "Viral pnomoni",
      "Dehidratasyonun varlığı",
      "Nötropenik konakçı",
      "Pneumocystis jiroveci pnömonisi",
      "İlk 24 saatte görüntü alınması"
    ],
    "correctAnswer": "Viral pnomoni"
  },
  {
    "qNumber": "52",
    "question": "Pnömoniye neden olan mikrorganizmaların akciğere ulaşmasında en sık rastlanan mekanizma aşağıdakilerden hangisidir?",
    "options": [
      "Mikroaspirasyonlar",
      "Makroaspirasyonlar",
      "İatrojenik bulaştırma",
      "Komşuluk yoluyla lokal yayılım",
      "Bakteriyemi"
    ],
    "correctAnswer": "Mikroaspirasyonlar"
  },
  {
    "qNumber": "53",
    "question": "76 yaşındakı erkek hasta senkop atağı ile kardiyoloji polikliniğine başvuruyor. Hastanın EKG'si (resim) aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "AV tam blok",
      "Mobitz tip 2, 2. dereceden AV blok",
      "Mobitz tip 1, 2. dereceden AV blok",
      "1. dereceden AV blok",
      "Wandering atrial pacemaker"
    ],
    "correctAnswer": "AV tam blok"
  },
  {
    "qNumber": "54",
    "question": "Acil servise çarpıntı şikayeti ile başvuran 24 yaşındaki kadın hastanın EKG'si (resim) aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "Atriyoventriküler nodal reentran taşikardi",
      "Antidromik atriyoventriküler reentran taşikardi",
      "Hızlı ventrikül cevaplı atrial fibrilasyon",
      "Ventriküler taşikardı",
      "Multifokal atrial taşikardi"
    ],
    "correctAnswer": "Atriyoventriküler nodal reentran taşikardi"
  },
  {
    "qNumber": "55",
    "question": "Acil servise 50 dakikadır devam eden anginal vasıflı göğüs ağrısı ile başvuran ve hipotansif olan hastanın EKG'si (resim) aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "INFERIOR MI + SAĞ VENTRİKÜL MI",
      "INFEROPOSTEROLATERAL MI",
      "INFERIOR + ANTERIOR MI",
      "INFERIOR MI VE AKUT PERİKARDIT",
      "INFERIOR MI + SOL DAL BLOĞU"
    ],
    "correctAnswer": "INFERIOR MI + SAĞ VENTRİKÜL MI"
  },
  {
    "qNumber": "56",
    "question": "Aşağıdakilerden hangisi konstrüktif perikardit için yanlıştır?",
    "options": [
      "Kalp kateterizasyonunda sol ventrikül end-diyastolik basınçları sağdan daha yüksektir.",
      "Inspiryumda boyun venlerinin dolgunluğunda artış izlenebilir ve Kussmaul bulgusu olarak adlandırılır.",
      "Perikardiyal kalsifikasyon tipik bulgudur.",
      "Tedavi amaçlı perikardiyektomi uygulanabilir.",
      "Klinikte sağ kalp yetersizliği belirti ve bulgulan olabilir."
    ],
    "correctAnswer": "Kalp kateterizasyonunda sol ventrikül end-diyastolik basınçları sağdan daha yüksektir."
  },
  {
    "qNumber": "57",
    "question": "Perikardit ve miyokardit ayrımında aşağıdakilerden hangisinin yeri yoktur?",
    "options": [
      "Koroner anjiografi",
      "Troponin",
      "EKG",
      "EKO",
      "Kardiyak MR"
    ],
    "correctAnswer": "Koroner anjiografi"
  },
  {
    "qNumber": "58",
    "question": "20 yaşında erkek hasta futbol oynarken senkop gelişmesi üzerine acil serviste değerlendiriliyor. Hastanın muayenesinde mezokardiyak odakta 4/6 sistolik üfürüm duyuluyor. Ailede ani kardiyak ölüm öyküsü olan hastada en olası tanı hangisidir?",
    "options": [
      "Hipertrofik obstruktif kardiyomiyopati",
      "Vazovagal senkop",
      "Supraventriküler taşikardi",
      "Mitral yetersizlik",
      "Aort yetersizliği"
    ],
    "correctAnswer": "Hipertrofik obstruktif kardiyomiyopati"
  },
  {
    "qNumber": "59",
    "question": "Aşağıdakilerden hangisi ani kardiyak ölüm riski taşıyan hastalıklardan değildir ?",
    "options": [
      "Sinüs ritminde Preeksitasyon (WPW)",
      "Brugada Sendromu",
      "Hipertrofik Obstrüktif Kardiyomiyopati",
      "Iskemik Dilate Kardiyomiyopati",
      "Kısa QT sendromu"
    ],
    "correctAnswer": "Sinüs ritminde Preeksitasyon (WPW)"
  },
  {
    "qNumber": "60",
    "question": "Kalp yetersizliğinin patofizyolojisi ile ilgili olarak resimde gösterilen örneklerle ilgili doğru olan ifadelerin tümünün olduğu seçenek hangisidir?\n1: Resim A da preload azalmasının faydalı etkisi gösterilmiştir.\n2: Resim B de afterload artmasına örnek gösterilmiştir.\n3: Resim B de taşikardinin faydalı etkisi gösterilmiştir.\n4: Resim C de pozitif inotropinin faydalı etkisi gösterilmiştir.\n5: Resim C de preload artışının faydası gösterilmiştir.\n6: Resim D de afterload artışının zararlı etkisi gösterilmiştir.\n7: Resim A da taşikardinin faydalı etkisi gösterilmiştir.",
    "options": [
      "1,4,6",
      "1,2,6",
      "2,4,6",
      "1,3,4,7",
      "2, 3, 4, 7"
    ],
    "correctAnswer": "1,4,6"
  },
  {
    "qNumber": "61",
    "question": "Aşağıdaki ilaçlardan hangisinin kalp yetersizliğinin herhangi bir evresinde tedavide yeri yoktur?",
    "options": [
      "Amiodarone",
      "ARNI(Sacubutril/Valsartan)",
      "Ivabradin",
      "Spironolakton",
      "SGLT2 inhibitörü"
    ],
    "correctAnswer": "Amiodarone"
  },
  {
    "qNumber": "62",
    "question": "Kalbin ileti sistemi ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "İleti sistemi koroner dolaşımdan tamamen bağımsız olarak çalışabilmektedir.",
      "Atriyumlar ile ventriküller arasında elektriksel lletim yalnızca AV nod üzerinden olmalıdır.",
      "Bunun dışındaki iletim EKG de preeksitasyona (delta dalgası) neden olur.",
      "AV nod kaynaklı ileti problemlerinde EKG de PR mesafesinde uzama gözlenebilir.",
      "Dal bloklarında EKG de geniş QRS görülür."
    ],
    "correctAnswer": "İleti sistemi koroner dolaşımdan tamamen bağımsız olarak çalışabilmektedir."
  },
  {
    "qNumber": "63",
    "question": "Aşağıdaki durumların hangisinde Kussmaul bulgusu beklenmez ?",
    "options": [
      "İleri mitral darlık",
      "Kalp tamponadı",
      "Restriktif kardiyomiyopati",
      "Triküspit darlığı",
      "Vena kava süperiyor sendromu"
    ],
    "correctAnswer": "İleri mitral darlık"
  },
  {
    "qNumber": "64",
    "question": "Aşağıdakilerden hangisi dilate kardiyomyopati sebebi değildir ?",
    "options": [
      "Hipertansiyon",
      "Gebelik",
      "Kemoterapik ilaçlar",
      "Kokain",
      "Stres"
    ],
    "correctAnswer": "Hipertansiyon"
  },
  {
    "qNumber": "65",
    "question": "Evre I hipertansiyon tanısı konmuş, ek kardiyovasküler hastalığı olmayan ve Score risk puanı <1 olan bir hastada ilk tedavi seçeneği aşağıdakilerden hangisidir?",
    "options": [
      "Yaşam tarzı değişiklikleri ile 1-3 ay izlem",
      "Beta bloker ile monoterapi",
      "Anjiotensin konverting enzim inhibitörü ile monoterapi",
      "Diüretik ile monoterapi",
      "Anjiotensin konverting enzim inhibitörü ve kalsiyum kanal blokeri ile birlikte kombine terapi"
    ],
    "correctAnswer": "Yaşam tarzı değişiklikleri ile 1-3 ay izlem"
  },
  {
    "qNumber": "66",
    "question": "Aşağıdakilerden hangisi hipertansiyon gelişimi için risk faktörü değildir?",
    "options": [
      "Egzersiz yoğunluğunun artması",
      "Beden kitle indeksinin artması",
      "Düzenli alkol tüketimi",
      "İleri yaş",
      "Tuz tüketiminin artması"
    ],
    "correctAnswer": "Egzersiz yoğunluğunun artması"
  },
  {
    "qNumber": "67",
    "question": "Aşağıdakilerden hangisi mitral yetersizliği sebebi değildir?",
    "options": [
      "Lutembacher sendromu",
      "Mitral kapak prolapsusu",
      "Karda rüptürü",
      "İskemik dilate kardiyomyopati",
      "Sol atriyum dilatasyonu"
    ],
    "correctAnswer": "Lutembacher sendromu"
  },
  {
    "qNumber": "68",
    "question": "Aşağıdakilerden hangisi mitral darlığı için yanlıştır ?",
    "options": [
      "Sinüs ritminde olan ciddi mitral darlığı hastalarında inme önlenmesi için tedaviye oral antikoagülan ilaç eklenmelidir.",
      "En sık sebebi mitral kapağın romatizmal tutulumudur.",
      "Birinci kalp sesinin şiddeti artar.",
      "Geç diastolde üfürümün şiddeti artar.",
      "Kapak alanı 1.5 cm² nin altında olan semptomatik hastalara balon ya da cerrahi tedavi yapılmalıdır."
    ],
    "correctAnswer": "Sinüs ritminde olan ciddi mitral darlığı hastalarında inme önlenmesi için tedaviye oral antikoagülan ilaç eklenmelidir."
  },
  {
    "qNumber": "69",
    "question": "Aşağıdaki hastalıkların hangisi sistolik üfürüm duyulmaz?",
    "options": [
      "Aort Yetmezliği",
      "Mitral Yetmezliği",
      "Hipertrofik Obstrüktif Kardiyomyopati",
      "Ventriküler Septal Defekt",
      "Bicüspit kapak zemininde gelişen aort darlığı."
    ],
    "correctAnswer": "Aort Yetmezliği"
  },
  {
    "qNumber": "70",
    "question": "Akut ST elevasyonlu miyokard infarktüsü geçiren bir hastanın, taburcu olduktan sonra 4. haftada çekilen EKG'sinde V 1-3' te 3 mm'lik ST elevasyonu izleniyor. Bu hastada en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "Anteroseptal anevrizma",
      "Serebral emboli",
      "Dressler sendromu",
      "Papiller kas rüptürü",
      "Ventriküler septal defekt"
    ],
    "correctAnswer": "Anteroseptal anevrizma"
  },
  {
    "qNumber": "71",
    "question": "Akut anteriyor miyokard infarktüsü tanısı ile yatırılan, AV tam blok ve hipotansiyon gelişen bir hastada aşağıdakı tedavi yöntemlerinden hangisi uygundur?",
    "options": [
      "Pacemaker takılması",
      "Defibrilasyon",
      "IV lidokain",
      "Kardiyoversiyon",
      "IV dobutamin"
    ],
    "correctAnswer": "Pacemaker takılması"
  },
  {
    "qNumber": "72",
    "question": "Aşağıdakilerden hangisi akut ST yükselmeli miyokard infarktüsü sonrası mortaliteyi azaltıp sağkalımı İyileştirdiği klinik çalışmalarla kanıtlanmış İlaçlardan biri değildir?",
    "options": [
      "Nitratlar",
      "Statinler",
      "Aspirin",
      "Beta blokerler",
      "ACE inhibitörleri"
    ],
    "correctAnswer": "Nitratlar"
  },
  {
    "qNumber": "73",
    "question": "Göğüs ağrısıyla acil servise gelen bir hastada aşağıdaki durumların hangisinde, ilk çekilen standart EKG'de ST çökmesi olmasına rağmen, ST yükselmeli miyokard infarktüsü ihtimali düşünülmelidir?",
    "options": [
      "V1 ve V2 derivasyonlarında ST çökmesi",
      "D1 ve D2 derivasyonlarında ST çökmesi",
      "D1 ve AVL derivasyonlarında ST çökmesi",
      "D2, D3 ve AVF derivasyonlarında ST çökmesi",
      "V5, V6 derivasyonlarında ST çökmesi"
    ],
    "correctAnswer": "V1 ve V2 derivasyonlarında ST çökmesi"
  },
  {
    "qNumber": "74",
    "question": "45 yaşında erkek hasta yaklaşık 1 saattir süren, sıkıştırıcı tarzda göğüs ağrısı şikayetiyle başvuruyor. Bu hastanın sol ventrikül akut lateral miyokard infarktüsü tanısı alması İçin EKG'de hangi derivasyonlarda ST yükselmesi olmalıdır?",
    "options": [
      "V5, V6",
      "V3, V4",
      "D1, D2",
      "D3, AVF",
      "V1, V2"
    ],
    "correctAnswer": "V5, V6"
  },
  {
    "qNumber": "75",
    "question": "Koroner stent öyküsü ve hipertansiyon tanısı olan bir kadın hastada tedavide hedeflenen LDL-kolesterol değeri kaç olmalıdır?",
    "options": [
      "LDL-K<55 mg/dL",
      "LDL-K<70 mg/dL",
      "LDL-K<100 mg/dL",
      "LDL-K<116 mg/dL",
      "LDL-K<130 mg/dL"
    ],
    "correctAnswer": "LDL-K<55 mg/dL"
  },
  {
    "qNumber": "76",
    "question": "Atriyal fibrilasyonu olan bir hastada fizik muayene sırasında bulunabilecek nabız türü nedir?",
    "options": [
      "Pulse defisit",
      "Pulsus paradoksus",
      "Pulsus alternans",
      "Pulsus parvus et tardus",
      "Dikrotik nabız"
    ],
    "correctAnswer": "Pulse defisit"
  },
  {
    "qNumber": "77",
    "question": "68 yaşında erkek hasta acil servise ani başlayan çarpıntı ve huzursuzluk şikayeti ile başvurmuştur. Hastanın öyküsünde 3 ay önce nonsustained VT sebebiyle sotalol tedavisi başlanıldığı öğrenilmiştir. Hasta ayrıca bir hafta önce acile kısa süreli bilinç kaybı sebebiyle gelmiş; EKG sinde QTc süresinin uzun olduğu görülmesi üzerine ekg holter kontrolü İstenmiştir. Hastanın tansiyonu düşük, nabız filiformik ve genel durumu kötüdür. Anlık monitör görüntüsüne göre hastanın tanısı nedir? Tedavisi nasıl yapılmalıdır?",
    "options": [
      "Torsades de pointes/ Kardiyoversiyon",
      "Torsades de pointes/ IV magnezyum",
      "Atriyal fibrilasyon/Kardiyoversiyon",
      "Ventriküler fibrilasyon/defibrilasyon",
      "Monomorfik VT/ kardiyoversiyon"
    ],
    "correctAnswer": "Torsades de pointes/ Kardiyoversiyon"
  },
  {
    "qNumber": "78",
    "question": "68 yaşında bayan hasta acil servise ani başlayan çarpıntı şikayeti ile başvuruyor. Hastanın öyküsünde uzun yıllarından beri ataklar şeklinde gelen ve ıkınmakla geçen kısa süreli atakları olduğunu ifade etmektedir. Hastaya üç yıl önce dilate kardiyomiyopati tanısı konmuş olup hasta ACE inhibitörü ve diüretik kullanmaktadır. İki kat merdiveni çıkamamaktadır. Hastaya daha önce birçok hekim tarafından ablasyon önerilmiş ama hasta kabul etmemiştir.. Hasta hemodinamik olarak rahattır. Hastanın acil servis ve sonraki tedavisinde ne önerirsiniz?",
    "options": [
      "IV adenozin / oral beta bloker",
      "IV kalsiyum kanal bokeri /oral kalsiyum kanal blokeri",
      "Oral beta bloker/oral kalsiyum kanal blokeri",
      "IV digoksin/oral beta blokeri",
      "IV adenozin/oral kalsiyum kanal blokeri"
    ],
    "correctAnswer": "IV adenozin / oral beta bloker"
  },
  {
    "qNumber": "79",
    "question": "Aşağıdaki durumlardan hangisinde tam bir atriyoventriküler disosiasyondan bahsedilebilir?",
    "options": [
      "AV tam blok",
      "Atrial taşikardi",
      "Atrial fibrilasyon",
      "Atrial flutter",
      "İkinci derece tip 2 AV blok"
    ],
    "correctAnswer": "AV tam blok"
  },
  {
    "qNumber": "80",
    "question": "68 yaşında iskemik dilate kardiyomiyopati ile takip edilen hasta ani başlayan huzursuzluk ve çarpıntı şikayeti ile acil servise gelmiştir. Hastanın EKG (resim) trasesinde görülen bulgunun ismi nedir? Tanınız nedir ?",
    "options": [
      "AV disosiasyon-Monomorfik sustained VT",
      "Capture vurusu-Polimorfik sustained VT",
      "Füzyon vurusu- Monomorfik sustained VT",
      "Capture vurusu- Monomorfik nonsustained VT",
      "Füzyon vurusu-Aberan iletili SVT"
    ],
    "correctAnswer": "AV disosiasyon-Monomorfik sustained VT"
  },
  {
    "qNumber": "81",
    "question": "Hipertansiyon tanısı ile izlenen 52 yaşındaki kadın hasta kardiyoloji polikliniğine kontrol amaçlı başvuruyor. EKG'si (resim) aşağıdaki gibi olan hastanın olası tanısı nedir?",
    "options": [
      "Sol ventrikül hipertrofisi",
      "Atrial fibrilasyon",
      "Atrial flutter",
      "Sağ ventrikül hipertrofisi",
      "P pulmonale"
    ],
    "correctAnswer": "Sol ventrikül hipertrofisi"
  },
  {
    "qNumber": "82",
    "question": "Aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Künt toraks travmalarında en sık etkilenen kapak pulmoner kapaktır.",
      "Grade 1-2 varislere cerrahi müdahaleye gerek yoktur.",
      "Lenfödem erken evrelerinde hastada semptom görülmeyebilir.",
      "Perikardiyal tamponatta şok benzeri tablo gelişebilir.",
      "Venöz yetmezlik grade 5 de cerrahi işlem yapmak gerekir"
    ],
    "correctAnswer": "Künt toraks travmalarında en sık etkilenen kapak pulmoner kapaktır."
  },
  {
    "qNumber": "83",
    "question": "Fonksiyonel (primer) mitral yetmezliğinde öncelikli olarak seçilmesi gereken cerrahi yöntem hangisidir?",
    "options": [
      "Mitral kapak tamiri",
      "Perkūtan koroner girişim",
      "Balon mitral kommisürotomi",
      "Mitral kapak replasmanı",
      "Koroner Bypass"
    ],
    "correctAnswer": "Mitral kapak tamiri"
  },
  {
    "qNumber": "84",
    "question": "Koroner bypass ameliyatlarında hastanın kalp akciğer makinesine bağlanarak kalbin ve akciğerlerin devre dışı bırakılmasına ne ad verilir?",
    "options": [
      "Kardiyopulmoner bypass",
      "Koroner bypass",
      "off-pump",
      "Beating heart bypass",
      "Ektraanatomik bypass"
    ],
    "correctAnswer": "Kardiyopulmoner bypass"
  },
  {
    "qNumber": "85",
    "question": "Tip B diseksiyonlarda intimal yırtık hangi bölgededir?",
    "options": [
      "Aortada sol subclavian arterin ayrıldığı yerin distalinde",
      "Asendan aortanın herhangi bir yerinde",
      "Trunkus brakiosefalikus ile sol karotis kommunis arasında",
      "Sol karotis kommunis ile sol subklavian arter arasında",
      "Sinus Valsalva bölgesinde"
    ],
    "correctAnswer": "Aortada sol subclavian arterin ayrıldığı yerin distalinde"
  },
  {
    "qNumber": "86",
    "question": "Aşağıdaki seçeneklerden hangisi periferik arterlerde stenoz ya da oklüzyonla seyreden hastalıklardan biri değildir?",
    "options": [
      "Eritema nodosum",
      "Skleroderma",
      "Dev hücreli arterit",
      "Poliarteritis nodosa.",
      "Tromboanjiitis obliterans"
    ],
    "correctAnswer": "Eritema nodosum"
  },
  {
    "qNumber": "87",
    "question": "Üzerine parmakla bastırmakla sünen, parmak kaldırılınca yeniden şişen, genellikle baş-boyun ve ekstremitelerde görülen, direkt grafide lezyon bölgesinde filebolitler izlenen vasküler malformasyon aşağıdakilerden hangisidir?",
    "options": [
      "Venöz malformasyon",
      "Hemanjioma",
      "Arteriyo-venöz malformasyon",
      "Kapiller hemanjioma",
      "Lenfatik malformasyon"
    ],
    "correctAnswer": "Venöz malformasyon"
  },
  {
    "qNumber": "88",
    "question": "Aşağıdaki hastalardan hangisi Derin Ven Trombozu (DVT) açısından en yüksek riski taşır?",
    "options": [
      "22 yaşında Protein C eksikliği olan gebe hasta",
      "60 yaşındaki prostat kanseri hastası",
      "25 yaşındaki tibia kırığı olan hasta",
      "53 yaşında histerektomi planlanan hasta",
      "71 yaşındaki bel fıtığı ameliyatı planlanan hasta"
    ],
    "correctAnswer": "22 yaşında Protein C eksikliği olan gebe hasta"
  },
  {
    "qNumber": "89",
    "question": "Aşağıdaki seçeneklerden hangisi akut arter tıkanıklığı bulgularından biridir?",
    "options": [
      "Siyanoz",
      "Kladikasyo",
      "Depended rubor",
      "Distal nabızların zayıflaması",
      "Trofik değişiklikler"
    ],
    "correctAnswer": "Distal nabızların zayıflaması"
  },
  {
    "qNumber": "90",
    "question": "65 yaşındaki erkek hastanın sol uyluğundan başlayan ağrı nedeniyle 200 metreden sonra yürüyememe yakınması var. Hipertansiyon nedeniyle ilaç kullanıyor ve 5 yıldır Tip II diyabetik. 2 yıl önce koroner bypass geçirmiş. Femoral ve distal nabızlar zayıflamış. Hafif trofik değişiklikler var. Aşağıdaki seçeneklerden hangisi öncelikle takip etmeniz gereken parametrelerden biri değildir?",
    "options": [
      "Periferik anjiyografi",
      "Kan lipid seviyeleri",
      "Kan şekeri takibi",
      "Hipertansiyon takibi",
      "HbA1c takibi"
    ],
    "correctAnswer": "Periferik anjiyografi"
  },
  {
    "qNumber": "91",
    "question": "Aşağıdaki seçeneklerden hangisi arter yaralanmasının akut veya kronik belirti ve bulgularından değildir?",
    "options": [
      "Ödem",
      "Ağrı",
      "Uyuşma",
      "Kladikasyo",
      "Siyanoz"
    ],
    "correctAnswer": "Ödem"
  },
  {
    "qNumber": "92",
    "question": "Hangisinde öncelikle tüp torakostomi uygulanması gerekmez?",
    "options": [
      "Pnömoni",
      "Şilotoraks",
      "Ampiyem",
      "Hemotoraks",
      "Orinotoraks"
    ],
    "correctAnswer": "Pnömoni"
  },
  {
    "qNumber": "93",
    "question": "Aşağıdakilerden hangisinde göğüs duvarı cerrahisi gerekmez?",
    "options": [
      "Teitz sendromu",
      "Üçüncü kosta osteomlyeliti",
      "Dördüncü kostokondral bileşkede 3cm'lik kondrosarkom",
      "Meme karsinomu tedavisi sonrası alınan radyoterapiye bağlı göğüs ön duvarında 4x4cm'lik defekt",
      "İleri pektus ekskavatum"
    ],
    "correctAnswer": "Teitz sendromu"
  },
  {
    "qNumber": "94",
    "question": "Aşağıdakilerden hangisi toraks travmalarında acil torakotomi endikasyonudur?",
    "options": [
      "Toraks tüpü takılınca 1500 ml hemorajik vasıfta drenaj olması",
      "Toraks tüpüne rağmen ilgili hemitoraksta %20 oranında bir pnomotoraks alanının kalması.",
      "Yelken göğüs tespit edilmesi",
      "Akciğer grafisinde sağ diyafragmanın eleve görülmesi",
      "Nonkomplike multipi kot fraktürü olması"
    ],
    "correctAnswer": "Toraks tüpü takılınca 1500 ml hemorajik vasıfta drenaj olması"
  },
  {
    "qNumber": "95",
    "question": "En sık kavitasyon yapan akciğer kanseri hangisidir?",
    "options": [
      "Yassı hücreli karsinom",
      "Küçük hücreli karsinom",
      "Büyük hücreli karsinom",
      "Karsinoid tümör",
      "Adenokarsinom"
    ],
    "correctAnswer": "Yassı hücreli karsinom"
  },
  {
    "qNumber": "96",
    "question": "Toraks BT İçin aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Periferik akciğer lezyonlarını değerlendirmek için kullanılamaz.",
      "Direkt grafiden sonra en sık kullanılan toraks görüntüleme yöntemidir.",
      "Hızlı ve ince kesitli görüntülemeye olanak sağlar.",
      "Nodül, kitle ve konsolidasyon değerlendirilmesinde kullanılır.",
      "Mediastinal ana vasküler yapıların değerlendirilmesinde kullanılır."
    ],
    "correctAnswer": "Periferik akciğer lezyonlarını değerlendirmek için kullanılamaz."
  },
  {
    "qNumber": "97",
    "question": "BT'de sağ üst lob apikoposteriorda ince düzensiz duvarlı içerisinde sıvı olmayan kavite ve çevresinde asiner ve sentrilobüler nodüler lezyonlar izlenmektedir. Radyolojik tanı nedir?",
    "options": [
      "Tüberküloz",
      "Yassı hücreli ca",
      "Mantar",
      "Abse",
      "Kist hidatik"
    ],
    "correctAnswer": "Tüberküloz"
  },
  {
    "qNumber": "98",
    "question": "Adenokarsinomun radyolojik görünümü ile ilgili hangisi yanlıştır?",
    "options": [
      "Minimal invaziv adenokarsinonda solid kompenent 5 mm'den büyüktür.",
      "En erken dönem atipik adenomoid hiperplazidir",
      "Adenoma karsinoma insutu solid komponenti olmayan 3 Cm'den küçük buzlu cam nodülüdür",
      "Minimal invaziv adenokarsinomda buzlu cam nodülü 3 cm'den küçüktür",
      "Invaziv müsinöz adenokarsinom multifokal olabilir"
    ],
    "correctAnswer": "Minimal invaziv adenokarsinonda solid kompenent 5 mm'den büyüktür."
  },
  {
    "qNumber": "99",
    "question": "Aşağıdaki İşaretlerden hangisi hiler genişlemenin vasküler bir patolojiyle ilişkili olduğunu gösterir?",
    "options": [
      "Hilum konverjans işareti",
      "Hilum overlay işareti",
      "Paraözefagial çizgi",
      "Silüet işareti",
      "Halo işareti"
    ],
    "correctAnswer": "Hilum konverjans işareti"
  },
  {
    "qNumber": "100",
    "question": "Aşağıdakilerde hangisi teofilin için doğrudur?",
    "options": [
      "Santral sinir sistemini uyarır",
      "İshal yapar",
      "Güvenlik aralığı geniştir",
      "Ağız kuruluğu yapar",
      "Sitotoksik etki yapar"
    ],
    "correctAnswer": "Santral sinir sistemini uyarır"
  }
];

// --- Test Mantığı ---

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    // Soruların sırasını karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    
    // İlk soruyu göster
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Seçenekleri karıştırmak için kopyasını al ve karıştır
    const shuffledOptions = [...question.options].sort(() => Math.random() - 0.5);
    
    // Karıştırılmış seçenekler için buton oluştur
    shuffledOptions.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score}`;
    if(totalQuestionsElement) {
        totalQuestionsElement.innerText = `${questions.length}`;
    }
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();

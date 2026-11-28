/* ============================================================================
   WordCraft - Soru Bankası (sorular.js)
   MEB 8. Sınıf LGS İngilizce Standartlarına Uygun (10 Ünite × 20 Soru = 200 Soru)
   ============================================================================
   NASIL SORU EKLEME / DÜZENLEME YAPILIR?
   - Her ünite "0" (Unit 1) ile "9" (Unit 10) arasında numaralanmıştır.
   - Yeni soru eklemek için ilgili ünitenin köşeli parantez [ ... ] içine şu kalıbı ekleyin:
     {
       "tag": "Diyalog",                // Soru tipi etiketi (Diyalog, Tablo, Paragraf vb.)
       "box": "<div class='qz-note'>Metin veya kart...</div>", // İsteğe bağlı görsel/metin kutusu
       "q": "Soru kökü buraya...",
       "opts": ["A şıkkı", "B şıkkı", "C şıkkı", "D şıkkı"],
       "ans": 0,                        // Doğru şık: 0=A, 1=B, 2=C, 3=D
       "exp": "Doğru cevabın kısa açıklaması."
     }
   - İleride 5, 6 ve 7. sınıflar için de window.QUESTIONS["7"] = { ... } şeklinde ekleyebilirsiniz.
   ============================================================================ */

window.QUESTIONS = window.QUESTIONS || {};
window.QUESTIONS["8"] = {
  "0": [
    {
      "tag": "Davetiye Kartı",
      "q": "Which of the following questions does NOT have an answer on the invitation card?",
      "opts": [
        "When is the event?",
        "Where is the party going to take place?",
        "Who can you contact for more details?",
        "How much is the fee per person?"
      ],
      "ans": 3,
      "exp": "Kartta tarih (Saturday, May 16), yer (Green Garden Café) ve iletişim (Ece: 0555 214 88 90) bilgisi var; ancak kişi başı ücret (fee) belirtilmemiş.",
      "box": "<div class='qz-card'><b>🎉 CLASS 8-A REUNION PARTY 🎉</b><br>Dear friends, let's meet and have fun together!<br>📅 <b>Date:</b> Saturday, May 16 &nbsp; ⏰ <b>Time:</b> 14:00 – 17:00<br>📍 <b>Place:</b> Green Garden Café<br>📞 <b>For details:</b> Ece (0555 214 88 90) — P.S. Please inform me by May 12.</div>"
    },
    {
      "tag": "Mesajlaşma",
      "q": "According to the group chat, who accepts the invitation by giving a reason?",
      "opts": [
        "Arda",
        "Kerem",
        "Selin",
        "Defne"
      ],
      "ans": 3,
      "exp": "Defne 'I'd love to! I really miss all of you' diyerek hem daveti kabul ediyor hem de sebebini (hepinizi özledim) belirtiyor. Arda ve Selin mazeret bildirip reddediyor, Kerem ise soruyor.",
      "box": "<div class='qz-chat'><div><b>Mert:</b> Hey guys! Would you like to come over for a movie night on Friday?</div><div><b>Kerem:</b> What kind of movie are we going to watch?</div><div><b>Defne:</b> I'd love to! I really miss all of you.</div><div><b>Arda:</b> I'm sorry, I can't. My grandparents are visiting us.</div><div><b>Selin:</b> Sounds awesome, but I have to finish my science project.</div></div>"
    },
    {
      "tag": "Diyalog",
      "q": "Which of the following completes the conversation?",
      "opts": [
        "I have to study for my exam.",
        "I'm stuffed, thanks.",
        "Yeah, that would be great.",
        "I don't get on well with him."
      ],
      "ans": 2,
      "exp": "Bora boşluktan sonra 'Saat kaçta buluşalım?' (What time shall we meet?) diye sorduğu için teklifi kabul eden 'Yeah, that would be great.' ifadesi gelmelidir.",
      "box": "<div class='qz-chat'><div><b>Can:</b> Shall we go to the book fair tomorrow afternoon?</div><div><b>Bora:</b> ________ What time shall we meet?</div><div><b>Can:</b> Let's meet at 2 p.m. in front of the library.</div></div>"
    },
    {
      "tag": "Kelime / Eş Anlam",
      "q": "Read the text. Which personality trait best describes Zeynep?",
      "opts": [
        "Jealous",
        "Arrogant",
        "Reliable",
        "Stubborn"
      ],
      "ans": 2,
      "exp": "Zeynep sır tutuyor (keeps my secrets) ve asla yalan söylemiyor (never tells lies); bu özellikler onun 'reliable' (güvenilir) olduğunu gösterir.",
      "box": "<div class='qz-note'>Zeynep is my buddy. Whenever I have a problem, she backs me up. I can always count on her because she keeps my secrets and never tells lies.</div>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which of the following is NOT true about a good friend according to the text?",
      "opts": [
        "A good friend shares similar interests with you.",
        "A good friend is honest and understanding.",
        "A good friend tells your secrets to everyone.",
        "A good friend supports you in hard times."
      ],
      "ans": 2,
      "exp": "Metinde iyi bir arkadaşın sır sakladığı (never shares your secrets with others) belirtiliyor; 'herkese sırlarınızı söyler' ifadesi bunun tam tersidir.",
      "box": "<div class='qz-note'>True friendship is very valuable. A good friend always backs you up when you need help, tells the truth, and never shares your secrets with others. Also, having a lot in common makes friendship even more enjoyable.</div>"
    },
    {
      "tag": "Tablo Analizi",
      "q": "Look at the table. Who is the best friend for Emre if he wants a loyal and generous buddy?",
      "opts": [
        "Kaan",
        "Tuna",
        "Batu",
        "Deniz"
      ],
      "ans": 3,
      "exp": "Tabloda hem 'Always tells the truth / keeps secrets' (sadık/güvenilir) hem de 'Loves sharing things' (cömert) özelliklerine sahip tek kişi Deniz'dir.",
      "box": "<table class='qz-tbl'><tr><th>Name</th><th>Keeps Secrets</th><th>Shares Things</th><th>Never Changes Mind</th></tr><tr><td>Kaan</td><td>❌</td><td>✅</td><td>✅</td></tr><tr><td>Deniz</td><td>✅</td><td>✅</td><td>❌</td></tr><tr><td>Batu</td><td>✅</td><td>❌</td><td>✅</td></tr><tr><td>Tuna</td><td>❌</td><td>❌</td><td>❌</td></tr></table>"
    },
    {
      "tag": "Diyalog",
      "q": "Which of the following does NOT complete the dialogue?",
      "opts": [
        "Sorry, I can't make it.",
        "Sure, it sounds awesome!",
        "Maybe another time.",
        "I'd love to, but I'm busy."
      ],
      "ans": 1,
      "exp": "Elif 'Neden? Bir planın mı var?' (Why? Do you have another plan?) diye sorduğu için Mira daveti reddetmiş olmalıdır. 'Sure, it sounds awesome!' kabul ifadesi olduğu için diyaloğu tamamlamaz.",
      "box": "<div class='qz-chat'><div><b>Elif:</b> How about going to the jazz concert on Sunday?</div><div><b>Mira:</b> ________</div><div><b>Elif:</b> Why? Do you have another plan?</div></div>"
    },
    {
      "tag": "Restoran Menüsü",
      "q": "Read the menu and the dialogue. How much will Ali pay in total?",
      "opts": [
        "$15",
        "$17",
        "$18",
        "$20"
      ],
      "ans": 1,
      "exp": "Ali mercimek çorbası ($4), ızgara tavuk ($9) ve limonata ($4) sipariş ediyor: 4 + 9 + 4 = $17.",
      "box": "<div class='qz-card'><b>🍽️ SUNSHINE CAFÉ MENU</b><br>🥣 Lentil Soup: $4 &nbsp;|&nbsp; 🥗 Green Salad: $5<br>🍗 Grilled Chicken: $9 &nbsp;|&nbsp; 🍝 Pasta: $8<br>🍋 Lemonade: $4 &nbsp;|&nbsp; 🍰 Cheesecake: $5</div><div class='qz-note'><b>Waiter:</b> May I take your order?<br><b>Ali:</b> Yes, I'd like lentil soup, grilled chicken, and a glass of lemonade, please. No dessert, I'm full.</div>"
    },
    {
      "tag": "Anlam Çıkarma",
      "q": "What does the underlined phrase 'count on' mean in the sentence?",
      "opts": [
        "refuse politely",
        "argue with",
        "laugh at",
        "trust and rely on"
      ],
      "ans": 3,
      "exp": "'Count on someone' ifadesi birine güvenmek, sırtını yaslamak (trust / rely on) anlamına gelir.",
      "box": "<div class='qz-note'>I have many classmates, but Berk is different. I always <u>count on</u> him because he never lets me down.</div>"
    },
    {
      "tag": "Mesajlaşma",
      "q": "Why does Nil apologize to Ece?",
      "opts": [
        "She forgot Ece's birthday.",
        "She doesn't like slumber parties.",
        "She broke Ece's favorite cup.",
        "She cannot attend Ece's slumber party."
      ],
      "ans": 3,
      "exp": "Nil 'I'm so sorry, I can't join your slumber party tonight' diyerek pijama partisine katılamayacağı için özür diliyor.",
      "box": "<div class='qz-chat'><div><b>Nil:</b> Hi Ece! I'm so sorry, I can't join your slumber party tonight. My little brother is ill, and I have to look after him.</div><div><b>Ece:</b> Don't worry, Nil! I hope he gets well soon.</div></div>"
    },
    {
      "tag": "Diyalog",
      "q": "Which question does the waiter ask?",
      "opts": [
        "What would you like for a main course?",
        "Can I have the bill, please?",
        "Would you like a dessert?",
        "What do you think about our café?"
      ],
      "ans": 0,
      "exp": "Müşteri 'I'd like grilled meatballs with rice' (pilavlı ızgara köfte — ana yemek) cevabını verdiği için garson ana yemek (main course) sormuştur.",
      "box": "<div class='qz-chat'><div><b>Waiter:</b> ________</div><div><b>Customer:</b> I'd like grilled meatballs with rice, please.</div><div><b>Waiter:</b> Alright. Anything to drink?</div></div>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "According to the text, which statement is FALSE about Arda and Kerem?",
      "opts": [
        "They never get on well with each other.",
        "They sometimes go cycling together.",
        "They enjoy doing similar activities.",
        "They are very close friends."
      ],
      "ans": 0,
      "exp": "Metinde çok iyi anlaştıkları (get on really well) yazıyor; 'asla anlaşamazlar' ifadesi yanlıştır.",
      "box": "<div class='qz-note'>Arda and Kerem are best buddies. They get on really well because they have a lot in common. Both of them are keen on cycling and playing chess on weekends.</div>"
    },
    {
      "tag": "Davetiye Kartı",
      "q": "According to the invitation, what should guests do before May 12?",
      "opts": [
        "Pay for the tickets online",
        "Bring their own food",
        "Call Ece to confirm attendance",
        "Meet in front of the school"
      ],
      "ans": 2,
      "exp": "Davetiyenin altındaki 'P.S. Please let me know if you can attend by May 12' notu, 12 Mayıs'a kadar katılım durumunu bildirmeleri gerektiğini söyler.",
      "box": "<div class='qz-card'><b>🎂 Duru's 14th Birthday Party</b><br>Join us for cake, music, and games!<br>📅 May 15 · ⏰ 16:00 · 📍 Star Café<br><i>P.S. Please let me know if you can attend by May 12. — Ece</i></div>"
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "Which word best completes the sentence?",
      "opts": [
        "self-centered",
        "generous",
        "helpful",
        "honest"
      ],
      "ans": 0,
      "exp": "Sadece kendini düşünen ve başkalarını umursamayan kişi 'self-centered' (bencil) olarak tanımlanır.",
      "box": "<div class='qz-note'>Nobody wants to do group work with Tarık because he is ________; he only thinks about himself and never cares about others' ideas.</div>"
    },
    {
      "tag": "Diyalog Sıralama",
      "q": "Put the sentences into the correct order to make a meaningful dialogue.",
      "opts": [
        "IV – II – III – I",
        "II – IV – I – III",
        "I – III – II – IV",
        "II – I – IV – III"
      ],
      "ans": 1,
      "exp": "Doğru sıra: II (Cumartesi boş musun?) → IV (Evet, neden sordun?) → I (Bisiklet sürmeye ne dersin?) → III (Harika fikir, orada olacağım!).",
      "box": "<div class='qz-note'><b>I.</b> How about going cycling in the forest?<br><b>II.</b> Are you doing anything on Saturday morning?<br><b>III.</b> That sounds great! I'll definitely be there.<br><b>IV.</b> Not at all. Why are you asking?</div>"
    },
    {
      "tag": "Tablo Analizi",
      "q": "Look at the weekend plans of four friends. Who is available to join a cinema trip on Sunday afternoon?",
      "opts": [
        "Emir",
        "Hakan",
        "Buse",
        "Ceren"
      ],
      "ans": 0,
      "exp": "Pazar öğleden sonra (Sunday afternoon) boş olan tek kişi Emir'dir; Ceren kursa gidiyor, Hakan anneannesini ziyaret ediyor, Buse ise sınava çalışıyor.",
      "box": "<table class='qz-tbl'><tr><th>Friend</th><th>Saturday</th><th>Sunday Afternoon</th></tr><tr><td>Ceren</td><td>Free</td><td>Guitar course</td></tr><tr><td>Hakan</td><td>Football match</td><td>Visiting grandma</td></tr><tr><td>Buse</td><td>Shopping</td><td>Studying for exam</td></tr><tr><td>Emir</td><td>Family picnic</td><td>Free</td></tr></table>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which of the following is NOT an excuse for refusing an invitation?",
      "opts": [
        "I'm going to visit my uncle out of town.",
        "I'd love to, I'll bring some snacks!",
        "I have an important deadline tomorrow.",
        "I have to look after my little sister."
      ],
      "ans": 1,
      "exp": "'I'd love to, I'll bring some snacks!' daveti kabul edip atıştırmalık getireceğini söylüyor; bir reddetme bahanesi (excuse) değildir."
    },
    {
      "tag": "Paragraf",
      "q": "Why does Selin think Mert is stubborn?",
      "opts": [
        "He always forgets his homework.",
        "He never changes his mind easily.",
        "He doesn't like sharing his books.",
        "He gets angry when he loses a game."
      ],
      "ans": 1,
      "exp": "Metinde 'he never changes his mind easily' (fikrini kolay kolay değiştirmez) ifadesi onun neden inatçı (stubborn) görüldüğünü açıklar.",
      "box": "<div class='qz-note'>Mert is usually a caring and loyal friend. However, he has one bad habit: he is quite stubborn. Once he makes a decision, he never changes his mind easily, even when he is wrong.</div>"
    },
    {
      "tag": "Diyalog",
      "q": "Choose the best option to complete the conversation.",
      "opts": [
        "I'm sorry, I don't like soup.",
        "Sure, I'd love some apple pie.",
        "No, thanks. I'm stuffed.",
        "Yes, a glass of water, please."
      ],
      "ans": 2,
      "exp": "Garson tatlı ister misiniz diye soruyor; müşteri 'Sadece hesap lütfen' (Just the bill, please) dediğine göre tok olduğunu belirtip reddetmiştir (I'm stuffed = tokum).",
      "box": "<div class='qz-chat'><div><b>Waiter:</b> Would you like something for dessert?</div><div><b>Guest:</b> ________ Just the bill, please.</div></div>"
    },
    {
      "tag": "Anlam Çıkarma",
      "q": "Read the four comments about Defne. Who says something NEGATIVE about her?",
      "opts": [
        "Ozan",
        "Ece",
        "Can",
        "Nil"
      ],
      "ans": 0,
      "exp": "Ozan 'She sometimes acts arrogant and thinks she is better than everyone' diyerek Defne hakkında olumsuz (kibirli) bir yorum yapıyor.",
      "box": "<div class='qz-note'><b>Ece:</b> Defne is always helpful.<br><b>Can:</b> I can count on her anytime.<br><b>Ozan:</b> She sometimes acts arrogant and thinks she is better than everyone.<br><b>Nil:</b> She is generous and cheerful.</div>"
    }
  ],
  "1": [
    {
      "tag": "Anket Grafiği",
      "q": "Look at the survey results of 100 teenagers. Which of the following is CORRECT?",
      "opts": [
        "None of the teenagers listen to rock music.",
        "Jazz is more popular than pop music.",
        "Half of the teenagers enjoy pop music.",
        "Most teenagers prefer listening to folk music."
      ],
      "ans": 2,
      "exp": "Grafikte Pop %50 (half of the teenagers) oranındadır. Diğer seçenekler grafikteki yüzdelerle çelişir.",
      "box": "<div class='qz-bars'><b>📊 Music Preferences of 100 Teens</b><div><span>Pop</span><i style='width:50%'>50%</i></div><div><span>Rock</span><i style='width:25%'>25%</i></div><div><span>Folk</span><i style='width:15%'>15%</i></div><div><span>Jazz</span><i style='width:10%'>10%</i></div></div>"
    },
    {
      "tag": "Diyalog",
      "q": "Which of the following completes the dialogue?",
      "opts": [
        "I listen to it regularly.",
        "It sounds really impressive.",
        "I think it is terrific!",
        "I can't stand it; it's unbearable."
      ],
      "ans": 3,
      "exp": "A kişisi 'Neden sevmiyorsun?' (Why don't you like it?) diye sorduğuna göre B kişisi rock müziği sevmediğini söylemiştir (I can't stand it = dayanamıyorum).",
      "box": "<div class='qz-chat'><div><b>Bora:</b> Do you like listening to loud rock music?</div><div><b>Selin:</b> ________</div><div><b>Bora:</b> Really? Why don't you like it?</div><div><b>Selin:</b> Because it gives me a headache.</div></div>"
    },
    {
      "tag": "Program Tablosu",
      "q": "According to Ali's weekly schedule, how often does he go to the gym?",
      "opts": [
        "Every day",
        "Once a week",
        "Twice a week",
        "Three times a week"
      ],
      "ans": 3,
      "exp": "Tabloda Ali'nin Pazartesi, Çarşamba ve Cuma günleri spor salonuna gittiği görülüyor; yani haftada 3 kez (Three times a week).",
      "box": "<table class='qz-tbl'><tr><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th></tr><tr><td>Gym</td><td>Chess</td><td>Gym</td><td>Reading</td><td>Gym</td><td>Trekking</td></tr></table>"
    },
    {
      "tag": "Paragraf",
      "q": "According to the text, what does Elif prefer doing on weekends?",
      "opts": [
        "Surfing the Internet all day",
        "Sleeping until noon",
        "Going trekking and camping",
        "Playing online games with friends"
      ],
      "ans": 2,
      "exp": "Elif hafta sonları evde oturup internette gezinmek yerine doğa yürüyüşü ve kamp yapmayı (trekking and camping) tercih ediyor.",
      "box": "<div class='qz-note'>Elif is an energetic teenager. Unlike many teens, she rarely surfs the Internet on weekends. Instead, she prefers spending time in nature. She is very keen on trekking in the mountains and camping with her family.</div>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which of the following is NOT mentioned in Kaan's daily routine?",
      "opts": [
        "What he does after school",
        "What time he goes to bed",
        "How he goes to school",
        "What time he wakes up"
      ],
      "ans": 2,
      "exp": "Metinde uyanma saati (7:00), okul sonrası etkinliği (archery training) ve yatış saati (10:00) var; okula nasıl gittiği (by bus/on foot vb.) geçmiyor.",
      "box": "<div class='qz-note'>On weekdays, Kaan wakes up at 7:00 a.m. and has a healthy breakfast. After school, he attends archery training at 4:00 p.m. In the evening, he does his homework and goes to bed at 10:00 p.m.</div>"
    },
    {
      "tag": "Kelime / Eş Anlam",
      "q": "Which word is closest in meaning to 'ridiculous' in the sentence?",
      "opts": [
        "trendy",
        "silly",
        "energetic",
        "impressive"
      ],
      "ans": 1,
      "exp": "'Ridiculous' (saçma, tuhaf) kelimesinin en yakın eş anlamlısı 'silly'dir.",
      "box": "<div class='qz-note'>My sister loves wearing huge neon hats, but I find them <u>ridiculous</u>. I prefer simple and classic clothes.</div>"
    },
    {
      "tag": "Diyalog",
      "q": "Which question does Defne ask?",
      "opts": [
        "Who do you go camping with?",
        "Where do you go camping?",
        "How often do you go camping?",
        "What equipment do you need?"
      ],
      "ans": 2,
      "exp": "Mert 'Yılda iki kez, genellikle yazın' (Twice a year) şeklinde sıklık cevabı verdiği için soru 'How often...?' olmalıdır.",
      "box": "<div class='qz-chat'><div><b>Defne:</b> ________</div><div><b>Mert:</b> Twice a year, usually in July and August.</div></div>"
    },
    {
      "tag": "Tablo Analizi",
      "q": "Look at the chart. Which activity can BOTH Melis and Tuna do together?",
      "opts": [
        "Snowboarding",
        "Camping",
        "Archery",
        "Listening to jazz"
      ],
      "ans": 1,
      "exp": "Tabloda hem Melis'in hem de Tuna'nın sevdiği (✅) ortak etkinlik 'Camping'dir.",
      "box": "<table class='qz-tbl'><tr><th>Activity</th><th>Melis</th><th>Tuna</th></tr><tr><td>Archery</td><td>✅</td><td>❌</td></tr><tr><td>Snowboarding</td><td>❌</td><td>✅</td></tr><tr><td>Camping</td><td>✅</td><td>✅</td></tr><tr><td>Jazz Music</td><td>✅</td><td>❌</td></tr></table>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which sentence describes a 'snob' person?",
      "opts": [
        "He helps his classmates with their projects.",
        "He respects everyone's opinions.",
        "He enjoys outdoor sports regularly.",
        "He thinks he is better than others and looks down on them."
      ],
      "ans": 3,
      "exp": "'Snob' (ukala, züppe), kendini herkesten üstün gören ve başkalarını küçümseyen kişidir."
    },
    {
      "tag": "Paragraf",
      "q": "Why does Berk dislike skydiving?",
      "opts": [
        "He thinks it is too frightening and risky.",
        "He thinks it is too boring.",
        "He has no free time on weekends.",
        "He prefers doing it in winter."
      ],
      "ans": 0,
      "exp": "Metinde 'he thinks jumping from a plane is terrifying and too risky' diyerek korkutucu ve riskli bulduğunu belirtiyor.",
      "box": "<div class='qz-note'>Berk loves sports like swimming and cycling. However, he never wants to try skydiving because he thinks jumping from a plane is terrifying and too risky.</div>"
    },
    {
      "tag": "Sıklık Zarfları",
      "q": "Read the sentence: 'I eat fast food only once or twice a year.' Which frequency adverb best describes this?",
      "opts": [
        "Rarely",
        "Always",
        "Often",
        "Usually"
      ],
      "ans": 0,
      "exp": "Yılda sadece bir veya iki kez yapılan bir eylem 'rarely' (nadiren) zarfıyla ifade edilir."
    },
    {
      "tag": "Diyalog",
      "q": "Choose the best option to complete the conversation.",
      "opts": [
        "I usually watch cartoons.",
        "I prefer reading detective books to sci-fi.",
        "I think books are unbearable.",
        "I never read books in my free time."
      ],
      "ans": 1,
      "exp": "Öğretmen 'Ne tür kitaplar okumayı tercih edersin?' diye soruyor; Zeynep polisiye kitapları bilim kurguya tercih ettiğini belirtiyor.",
      "box": "<div class='qz-chat'><div><b>Teacher:</b> What kind of books do you prefer reading?</div><div><b>Zeynep:</b> ________ They are really exciting!</div></div>"
    },
    {
      "tag": "Anket Grafiği",
      "q": "Look at the chart about after-school activities. Which statement is FALSE?",
      "opts": [
        "Reading books is preferred by 25% of the students.",
        "Surfing the Net is more popular than doing sports.",
        "Playing chess is less popular than reading books.",
        "Doing sports is the most popular activity."
      ],
      "ans": 1,
      "exp": "Grafikte spor yapmak (%40), internette gezinmekten (%25) daha popülerdir; internette gezinmenin daha popüler olduğunu söyleyen ifade yanlıştır.",
      "box": "<div class='qz-bars'><b>📊 After-School Activities</b><div><span>Sports</span><i style='width:40%'>40%</i></div><div><span>Surfing the Net</span><i style='width:25%'>25%</i></div><div><span>Reading Books</span><i style='width:25%'>25%</i></div><div><span>Playing Chess</span><i style='width:10%'>10%</i></div></div>"
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "Which adjective has a POSITIVE meaning?",
      "opts": [
        "unbearable",
        "lazy",
        "terrific",
        "ridiculous"
      ],
      "ans": 2,
      "exp": "'Terrific' (müthiş, harika) olumlu bir sıfattır; diğerleri (katlanılmaz, saçma, tembel) olumsuzdur."
    },
    {
      "tag": "Paragraf",
      "q": "According to the text, what do Efe and his grandfather have in common?",
      "opts": [
        "They both enjoy folk music.",
        "They both love snowboarding.",
        "They both go to the gym regularly.",
        "They both surf the Internet every evening."
      ],
      "ans": 0,
      "exp": "Metinde ikisinin de geleneksel halk müziği dinlemekten hoşlandığı (both of us enjoy traditional folk music) yazıyor.",
      "box": "<div class='qz-note'>My grandfather and I have different hobbies, but we share one great passion: both of us enjoy traditional folk music. Every Sunday, he plays the bağlama and I listen happily.</div>"
    },
    {
      "tag": "Diyalog",
      "q": "What does 'keen on' mean in Can's sentence?",
      "opts": [
        "fond of / interested in",
        "afraid of",
        "tired of",
        "bored with"
      ],
      "ans": 0,
      "exp": "'Be keen on' bir şeye düşkün olmak, çok ilgilenmek (fond of / interested in) anlamına gelir.",
      "box": "<div class='qz-chat'><div><b>Can:</b> I'm really <u>keen on</u> archery. I practice three days a week!</div></div>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which of the following is NOT an outdoor activity?",
      "opts": [
        "Playing computer games",
        "Trekking",
        "Camping",
        "Snowboarding"
      ],
      "ans": 0,
      "exp": "Bilgisayar oyunu oynamak iç mekân (indoor) etkinliğidir; diğer üçü açık hava (outdoor) etkinliğidir."
    },
    {
      "tag": "Paragraf",
      "q": "Why does Nil think her brother is lazy?",
      "opts": [
        "He wakes up at 6 a.m. every day.",
        "He trains for archery regularly.",
        "He prefers trekking to watching TV.",
        "He never helps with anything and stays on the sofa all day."
      ],
      "ans": 3,
      "exp": "Nil kardeşinin bütün gün koltukta oturup hiçbir şeye yardım etmediği için tembel (lazy) olduğunu düşünüyor.",
      "box": "<div class='qz-note'>On weekends, I love being active and helping my parents. However, my brother stays on the sofa watching videos all day and never helps with anything. I think he is a bit lazy!</div>"
    },
    {
      "tag": "Diyalog",
      "q": "Which option best completes the dialogue?",
      "opts": [
        "I have a lot of homework.",
        "I rarely wake up early.",
        "I prefer tea to coffee.",
        "To be honest, I find it impressive."
      ],
      "ans": 3,
      "exp": "Ece 'Caz müziği hakkında ne düşünüyorsun?' diye kişisel görüş soruyor; Arda 'Dürüst olmak gerekirse etkileyici buluyorum' diye yanıt veriyor.",
      "box": "<div class='qz-chat'><div><b>Ece:</b> What do you think about jazz music?</div><div><b>Arda:</b> ________ It makes me feel calm and relaxed.</div></div>"
    },
    {
      "tag": "Tablo Analizi",
      "q": "Which sentence is TRUE according to the weekend routine?",
      "opts": [
        "Selin plays chess on Saturday evening.",
        "Selin does outdoor exercise on Saturday morning.",
        "Selin always goes swimming on Sunday.",
        "Selin never reads books on weekends."
      ],
      "ans": 1,
      "exp": "Tabloda Selin Cumartesi sabahı (Saturday 10:00) parkta koşu/yürüyüş (Jogging in the park = outdoor exercise) yapıyor.",
      "box": "<table class='qz-tbl'><tr><th>Day</th><th>10:00</th><th>15:00</th><th>19:00</th></tr><tr><td>Saturday</td><td>Jogging in the park</td><td>Reading a novel</td><td>Watching a movie</td></tr><tr><td>Sunday</td><td>Family breakfast</td><td>Playing chess</td><td>Preparing school bag</td></tr></table>"
    }
  ],
  "2": [
    {
      "tag": "Yemek Tarifi",
      "q": "According to the recipe, what should you do AFTER you boil the pasta?",
      "opts": [
        "Add some salt to the water",
        "Chop the tomatoes and garlic",
        "Drain the pasta with a strainer",
        "Serve it with parsley"
      ],
      "ans": 2,
      "exp": "Tarifte makarnayı 10 dakika haşladıktan sonra (After that) süzgeçle süzün (drain it with a strainer) yazıyor.",
      "box": "<div class='qz-card'><b>🍝 Quick Tomato Pasta</b><br>1. First, boil water in a big pot and add a pinch of salt.<br>2. Next, put the pasta in and cook for 10 minutes.<br>3. After that, drain the pasta with a strainer.<br>4. Finally, pour warm tomato sauce over it and serve hot!</div>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which kitchen tool is NOT needed to make this omelette?",
      "opts": [
        "A bowl",
        "An oven",
        "A fork",
        "A frying pan"
      ],
      "ans": 1,
      "exp": "Omlet tarifinde kâse (bowl), çatal (fork) ve tava (frying pan) kullanılıyor; fırın (oven) kullanılmıyor.",
      "box": "<div class='qz-note'>Crack two eggs into a bowl and whisk them with a fork. Add salt and cheese. Heat a little butter in a frying pan, pour the mixture in, and cook for three minutes.</div>"
    },
    {
      "tag": "Süreç Sıralama",
      "q": "Put the steps of making lemonade in the correct order.",
      "opts": [
        "I – III – II – IV",
        "IV – I – III – II",
        "III – I – IV – II",
        "III – IV – I – II"
      ],
      "ans": 2,
      "exp": "Doğru sıralama: First (III) → Next (I) → Then (IV) → Finally (II).",
      "box": "<div class='qz-note'><b>I.</b> Next, squeeze the lemons into a jug.<br><b>II.</b> Finally, add ice cubes and serve cold.<br><b>III.</b> First, wash four fresh lemons and cut them in half.<br><b>IV.</b> Then, add cold water and sugar, and stir well.</div>"
    },
    {
      "tag": "Kelime / Eşleştirme",
      "q": "Which cooking method means 'cooking food in hot oil in a pan'?",
      "opts": [
        "Boil",
        "Bake",
        "Steam",
        "Fry"
      ],
      "ans": 3,
      "exp": "Tavada kızgın yağda pişirme yöntemi 'fry' (kızartmak) demektir."
    },
    {
      "tag": "Diyalog",
      "q": "Which question does Murat ask his grandmother?",
      "opts": [
        "What are the ingredients?",
        "How long do we bake it?",
        "Do you like spicy food?",
        "Where did you buy the flour?"
      ],
      "ans": 0,
      "exp": "Büyükanne un, ılık su, tuz ve zeytinyağı gibi malzemeleri saydığına göre Murat 'Malzemeler neler?' (What are the ingredients?) diye sormuştur.",
      "box": "<div class='qz-chat'><div><b>Murat:</b> Grandma, ________</div><div><b>Grandma:</b> We need three cups of flour, warm water, a teaspoon of salt, and two tablespoons of olive oil.</div></div>"
    },
    {
      "tag": "Tat Tercihleri",
      "q": "Read the text. Which dish should Ayşe order at the restaurant?",
      "opts": [
        "Salty Fried Potatoes",
        "Sweet Strawberry Tart",
        "Spicy Mexican Tacos",
        "Sour Lemon Chicken"
      ],
      "ans": 1,
      "exp": "Ayşe tatlı şeylere bayılıyor (has a sweet tooth) ama acı ve ekşi sevmiyor; bu yüzden 'Sweet Strawberry Tart' seçmelidir.",
      "box": "<div class='qz-note'>Ayşe has a sweet tooth! She loves desserts with fruit and chocolate. However, she can't stand spicy peppers or sour sauces.</div>"
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "Choose the correct verb to complete the sentence: 'Before you slice the potatoes, you should ________ them.'",
      "opts": [
        "knead",
        "boil",
        "pour",
        "peel"
      ],
      "ans": 3,
      "exp": "Patatesleri dilimlemeden önce kabuklarını soymak ('peel') gerekir."
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which of the following is NOT an ingredient in the salad?",
      "opts": [
        "Parsley",
        "Garlic",
        "Olive oil",
        "Cucumber"
      ],
      "ans": 1,
      "exp": "Salata metninde salatalık, domates, maydanoz, limon ve zeytinyağı var; sarımsak (garlic) yok.",
      "box": "<div class='qz-note'>For a fresh summer salad, chop two tomatoes, peel and slice one cucumber, and add fresh parsley. Squeeze half a lemon and pour two tablespoons of olive oil on top.</div>"
    },
    {
      "tag": "Yemek Tarifi",
      "q": "What does 'knead' mean in bread making?",
      "opts": [
        "To cut into very small pieces",
        "To press and work dough with your hands",
        "To remove water using a strainer",
        "To cook food over fire outdoors"
      ],
      "ans": 1,
      "exp": "'Knead' hamuru ellerle bastırarak yoğurmak anlamına gelir."
    },
    {
      "tag": "Diyalog",
      "q": "Which of the following completes the conversation?",
      "opts": [
        "How do you usually cook fish?",
        "How much sugar do you add?",
        "What is your favorite dessert?",
        "Who cooks dinner in your family?"
      ],
      "ans": 0,
      "exp": "B kişisi 'Izgara yapmayı tercih ederim, kızartmadan daha sağlıklı' (I prefer grilling it) dediği için soru balığı nasıl pişirdiğiyle ilgilidir.",
      "box": "<div class='qz-chat'><div><b>Emir:</b> ________</div><div><b>Deniz:</b> I prefer grilling it because it is much healthier than frying.</div></div>"
    },
    {
      "tag": "Tablo Analizi",
      "q": "Look at the table. Who likes BOTH spicy and salty food?",
      "opts": [
        "Can",
        "Ali",
        "Zeynep",
        "Ece"
      ],
      "ans": 0,
      "exp": "Tabloda hem Spicy hem de Salty sütununda ✅ işareti olan tek kişi Can'dır.",
      "box": "<table class='qz-tbl'><tr><th>Person</th><th>Sweet</th><th>Spicy</th><th>Salty</th><th>Sour</th></tr><tr><td>Ali</td><td>✅</td><td>❌</td><td>✅</td><td>❌</td></tr><tr><td>Ece</td><td>✅</td><td>✅</td><td>❌</td><td>✅</td></tr><tr><td>Can</td><td>❌</td><td>✅</td><td>✅</td><td>❌</td></tr><tr><td>Zeynep</td><td>✅</td><td>❌</td><td>❌</td><td>✅</td></tr></table>"
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "You want to make mashed potatoes. After boiling the potatoes until they are soft, what should you do?",
      "opts": [
        "Roll them with a rolling pin",
        "Freeze them for two hours",
        "Mash them with butter and milk",
        "Grill them on the barbecue"
      ],
      "ans": 2,
      "exp": "Patates püresi (mashed potatoes) yapmak için haşlanan patatesleri tereyağı ve sütle ezmek (mash) gerekir."
    },
    {
      "tag": "Paragraf",
      "q": "How long does the cake stay in the oven?",
      "opts": [
        "Ten minutes",
        "One hour",
        "Fifteen minutes",
        "Thirty-five minutes"
      ],
      "ans": 3,
      "exp": "Metinde kekin 180 derece önceden ısıtılmış fırında 35 dakika pişirildiği (bake it for 35 minutes) belirtiliyor.",
      "box": "<div class='qz-note'>Mix eggs, sugar, milk, oil, and flour in a large bowl. Pour the mixture into a cake tin. Preheat the oven to 180°C and bake it for 35 minutes. Let it cool for 10 minutes before slicing.</div>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which pair is WRONG?",
      "opts": [
        "Oven – squeeze",
        "Knife – chop",
        "Strainer – drain",
        "Pan – fry"
      ],
      "ans": 0,
      "exp": "Fırın (oven) pişirmek (bake/roast) içindir, sıkmak (squeeze) için değildir."
    },
    {
      "tag": "Diyalog",
      "q": "Why does Mert NOT want to eat the soup?",
      "opts": [
        "It is too spicy for him.",
        "It is too sweet.",
        "He doesn't like vegetables.",
        "It is cold."
      ],
      "ans": 0,
      "exp": "Mert çorbada çok fazla kırmızı biber olduğu için kendisi adına fazla acı (too spicy) olduğunu söylüyor.",
      "box": "<div class='qz-chat'><div><b>Mom:</b> Why aren't you eating your soup, Mert?</div><div><b>Mert:</b> There is too much red pepper in it, Mom. It's too spicy for me!</div></div>"
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "Complete the sentence: '________ some honey over the warm bread and enjoy your breakfast!'",
      "opts": [
        "Drain",
        "Boil",
        "Peel",
        "Spread"
      ],
      "ans": 3,
      "exp": "Ekmeğin üzerine bal veya tereyağı sürmek fiili 'spread'dir."
    },
    {
      "tag": "Paragraf",
      "q": "Which country's traditional dish is described in the text?",
      "opts": [
        "Italy",
        "Spain",
        "Japan",
        "Türkiye"
      ],
      "ans": 3,
      "exp": "Metinde ince yufka, Antep fıstığı ve şerbetle yapılan geleneksel Türk tatlısı baklava anlatılıyor.",
      "box": "<div class='qz-note'>This famous traditional dessert has many thin layers of dough filled with pistachios or walnuts. After baking it until golden brown, cooks pour sweet syrup over it.</div>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which question does NOT have an answer in the recipe card?",
      "opts": [
        "How long should you cook it?",
        "What are the ingredients?",
        "How many people does it serve?",
        "How do you prepare it?"
      ],
      "ans": 2,
      "exp": "Kartta malzemeler, hazırlanış adımları ve pişirme süresi (15 minutes) var; ancak kaç kişilik (how many people) olduğu yazmıyor.",
      "box": "<div class='qz-card'><b>🍕 Easy Homemade Pizza</b><br><b>Ingredients:</b> Dough, tomato sauce, cheese, olives, peppers.<br><b>Steps:</b> Spread tomato sauce on the dough, add toppings, and bake at 200°C for 15 minutes.</div>"
    },
    {
      "tag": "Kelime / Eşleştirme",
      "q": "Which of the following describes a 'sour' taste?",
      "opts": [
        "Sea salt",
        "Lemon and vinegar",
        "Chili pepper",
        "Sugar and honey"
      ],
      "ans": 1,
      "exp": "Limon ve sirke 'sour' (ekşi) tada sahiptir."
    },
    {
      "tag": "Diyalog",
      "q": "What is the last step of making pancakes according to Zeynep?",
      "opts": [
        "Heat the frying pan",
        "Pour the flour and milk",
        "Serve them with sliced bananas",
        "Crack the eggs into a bowl"
      ],
      "ans": 2,
      "exp": "Zeynep 'Finally, serve them warm with sliced bananas' diyerek son adımın dilimlenmiş muzla servis etmek olduğunu söylüyor.",
      "box": "<div class='qz-chat'><div><b>Zeynep:</b> First, mix eggs, milk, and flour. Next, cook each pancake in a pan. Finally, serve them warm with sliced bananas!</div></div>"
    }
  ],
  "3": [
    {
      "tag": "Telefon Diyaloğu",
      "q": "Which of the following completes the phone conversation?",
      "opts": [
        "Sorry, he is not available right now.",
        "I'll put you through to his office.",
        "Sure, he is right here.",
        "Hold on a moment, I'll get him."
      ],
      "ans": 0,
      "exp": "Ali 'Ona bir mesaj bırakabilir miyim?' (Could I leave a message?) dediğine göre Kerem şu an müsait değildir ('Sorry, he is not available right now.').",
      "box": "<div class='qz-chat'><div><b>Ali:</b> Hello, this is Ali calling. May I speak to Kerem, please?</div><div><b>Kerem's Mom:</b> ________</div><div><b>Ali:</b> Oh, I see. Could I leave a message for him?</div></div>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which phrase does NOT mean 'wait on the phone'?",
      "opts": [
        "Don't hang up.",
        "Call back later.",
        "Hang on a second.",
        "Hold on a minute."
      ],
      "ans": 1,
      "exp": "'Call back later' (daha sonra geri ara) telefonda beklemek anlamına gelmez; diğer üçü hatta beklemeyi ifade eder."
    },
    {
      "tag": "Çağrı Merkezi",
      "q": "Why is Deniz calling the customer service?",
      "opts": [
        "To return a broken product",
        "To make a hotel reservation",
        "To order some food",
        "To book a flight ticket"
      ],
      "ans": 0,
      "exp": "Deniz kulaklığın sol tarafının çalışmadığını ve ürünü iade etmek istediğini (return a product) belirtiyor.",
      "box": "<div class='qz-chat'><div><b>Agent:</b> TechStore Customer Service. How may I help you?</div><div><b>Deniz:</b> I bought headphones from your website last week, but the left side doesn't work. I'd like to return the product.</div><div><b>Agent:</b> Is it still under warranty?</div><div><b>Deniz:</b> Yes, I have the receipt.</div></div>"
    },
    {
      "tag": "Anlam Çıkarma",
      "q": "What does 'The line is engaged' mean?",
      "opts": [
        "The call center is closed.",
        "The connection is very clear.",
        "Someone else is talking on that line.",
        "The phone battery is dead."
      ],
      "ans": 2,
      "exp": "'Engaged' telefon terminolojisinde hattın meşgul olduğu (busy) anlamına gelir."
    },
    {
      "tag": "Telefon Notu",
      "q": "Read the memo. Who is the CALLER?",
      "opts": [
        "Aunt Leyla",
        "Ece's Dad",
        "Mr. Kaya",
        "Ece"
      ],
      "ans": 0,
      "exp": "Notu bırakan ve arayan kişi (caller) Leyla Teyze'dir (Aunt Leyla called while you were out).",
      "box": "<div class='qz-card'><b>📝 PHONE MESSAGE</b><br><b>To:</b> Ece<br><b>Message:</b> Aunt Leyla called while you were out. Please call her back about the birthday cake before 6 p.m.<br><i>— Dad</i></div>"
    },
    {
      "tag": "Diyalog",
      "q": "Why couldn't the secretary understand the caller?",
      "opts": [
        "The secretary was busy.",
        "The phone rang too late.",
        "The caller spoke too quietly.",
        "There was a bad line."
      ],
      "ans": 3,
      "exp": "Sekreter 'It's a bad line. Could you repeat that, please?' diyerek hattın kötü çektiğini belirtiyor.",
      "box": "<div class='qz-chat'><div><b>Secretary:</b> I'm sorry, I can't hear you well. It's a bad line. Could you repeat your name, please?</div><div><b>Caller:</b> Sure! It's Selim Yılmaz.</div></div>"
    },
    {
      "tag": "Kelime / Eş Anlam",
      "q": "Which phrase means 'connect a caller to another person'?",
      "opts": [
        "hang up",
        "put someone through",
        "text a message",
        "leave a message"
      ],
      "ans": 1,
      "exp": "'Put someone through' telefonu başka bir kişiye veya departmana bağlamak demektir."
    },
    {
      "tag": "Anket Grafiği",
      "q": "Look at the chart about how teens keep in touch. Which statement is CORRECT?",
      "opts": [
        "Teenagers never make phone calls.",
        "Sending letters is the most popular way.",
        "Face-to-face talk is the least popular way.",
        "Texting messages is more popular than making video calls."
      ],
      "ans": 3,
      "exp": "Grafikte mesajlaşma (%45), görüntülü aramadan (%25) daha popülerdir.",
      "box": "<div class='qz-bars'><b>📱 How Teens Keep in Touch</b><div><span>Texting</span><i style='width:45%'>45%</i></div><div><span>Video Calls</span><i style='width:25%'>25%</i></div><div><span>Phone Calls</span><i style='width:20%'>20%</i></div><div><span>Face-to-Face</span><i style='width:10%'>10%</i></div></div>"
    },
    {
      "tag": "Acil Durum",
      "q": "When should you dial an emergency number like 112?",
      "opts": [
        "When there is a fire or someone is seriously injured",
        "When you want to buy a new smart phone",
        "When your internet connection is slow",
        "When you want to book a restaurant table"
      ],
      "ans": 0,
      "exp": "112 acil durum (emergency) numarası yangın, kaza veya ciddi yaralanma gibi acil durumlarda aranır."
    },
    {
      "tag": "Diyalog",
      "q": "Which of the following completes the conversation?",
      "opts": [
        "I'll call back later.",
        "Would you like to leave a message?",
        "Who is calling?",
        "Can I speak to Dr. Demir?"
      ],
      "ans": 1,
      "exp": "Arayan kişi 'Evet, lütfen beni geri aramasını söyleyin' dediği için resepsiyonist 'Mesaj bırakmak ister misiniz?' (Would you like to leave a message?) diye sormuştur.",
      "box": "<div class='qz-chat'><div><b>Receptionist:</b> Dr. Demir is in a meeting right now. ________</div><div><b>Caller:</b> Yes, please tell him to call me back. It's urgent.</div></div>"
    },
    {
      "tag": "Paragraf",
      "q": "According to the text, what was invented BEFORE the telephone?",
      "opts": [
        "Text messages",
        "The telegraph",
        "The smart phone",
        "Video calls"
      ],
      "ans": 1,
      "exp": "Metinde telefondan önce telgrafın (the telegraph) kullanıldığı belirtiliyor.",
      "box": "<div class='qz-note'>Communication has changed a lot over time. Long ago, people sent letters and later used the telegraph to send short news. In 1876, Alexander Graham Bell invented the telephone. Today, we use smart phones to keep in touch in seconds!</div>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which of the following is NOT a polite phone expression?",
      "opts": [
        "Thank you for calling.",
        "Could I speak to Mr. Arslan, please?",
        "Don't call me again!",
        "Hang on a second, please."
      ],
      "ans": 2,
      "exp": "'Don't call me again!' (Beni bir daha arama!) kaba bir ifadedir; diğer üçü kibar telefon ifadeleridir."
    },
    {
      "tag": "Diyalog",
      "q": "What is the caller's purpose?",
      "opts": [
        "To cancel a doctor's appointment",
        "To make a complaint",
        "To make a restaurant reservation",
        "To return a defective item"
      ],
      "ans": 2,
      "exp": "Arayan kişi Cumartesi akşamı 4 kişilik masa ayırtmak (book a table = restaurant reservation) istiyor.",
      "box": "<div class='qz-chat'><div><b>Caller:</b> Good afternoon! I'd like to book a table for four people for Saturday at 7:30 p.m.</div><div><b>Host:</b> Certainly! Under which name, please?</div></div>"
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "Complete the sentence: 'My grandparents live in another city, so we use video calls to ________ every weekend.'",
      "opts": [
        "make a complaint",
        "hang up",
        "keep in touch",
        "dial"
      ],
      "ans": 2,
      "exp": "Uzakta yaşayan büyüklerle iletişimde kalmak 'keep in touch' ile ifade edilir."
    },
    {
      "tag": "Anlam Çıkarma",
      "q": "Why did Ece laugh when she read her dad's note?",
      "opts": [
        "Her dad bought her a new bike.",
        "She forgot to take a message.",
        "There was a funny misunderstanding because of a bad line.",
        "Her aunt was coming to visit."
      ],
      "ans": 2,
      "exp": "Kötü hat yüzünden 'cake box' yerine 'bike box' yazılması komik bir yanlış anlaşılma (misunderstanding) oluşturmuştur.",
      "box": "<div class='qz-note'>Ece's aunt called and said, 'Bring the blue cake box.' Because of a bad line, Ece's dad heard 'blue bike box' and wrote that down. Ece laughed a lot when she saw the note!</div>"
    },
    {
      "tag": "Diyalog",
      "q": "Choose the correct option to complete the dialogue.",
      "opts": [
        "Hold on, I'll connect you.",
        "I'm afraid he has gone out.",
        "He is available now.",
        "Yes, speaking."
      ],
      "ans": 3,
      "exp": "Mert telefonda kendisi konuştuğu için 'Yes, speaking' (Evet, benim / konuşan benim) cevabını verir.",
      "box": "<div class='qz-chat'><div><b>Can:</b> Hi! Is Mert there?</div><div><b>Mert:</b> ________ How are you, Can?</div></div>"
    },
    {
      "tag": "Tablo Analizi",
      "q": "Look at the table of phone call purposes. Who called to change or make a medical booking?",
      "opts": [
        "Bora",
        "Duru",
        "Nil",
        "Selim"
      ],
      "ans": 3,
      "exp": "Selim diş hekiminden acil randevu almak (dental appointment) için aramıştır.",
      "box": "<table class='qz-tbl'><tr><th>Caller</th><th>Called Place</th><th>Purpose</th></tr><tr><td>Selim</td><td>Dental Clinic</td><td>Make an urgent appointment</td></tr><tr><td>Duru</td><td>Shoe Store</td><td>Return small boots</td></tr><tr><td>Bora</td><td>Airline Office</td><td>Confirm flight time</td></tr><tr><td>Nil</td><td>Pizza House</td><td>Order dinner</td></tr></table>"
    },
    {
      "tag": "Kelime / Zıt Anlam",
      "q": "Which word is the OPPOSITE of 'available' on the phone?",
      "opts": [
        "engaged",
        "polite",
        "urgent",
        "clear"
      ],
      "ans": 0,
      "exp": "Telefonda 'available' (müsait) kelimesinin zıt anlamlısı 'engaged' (meşgul) kelimesidir."
    },
    {
      "tag": "Diyalog",
      "q": "What does 'hang up' mean in the sentence?",
      "opts": [
        "To dial a wrong number",
        "To answer the phone quickly",
        "To send a voice message",
        "To end a phone call"
      ],
      "ans": 3,
      "exp": "'Hang up' telefon görüşmesini sonlandırmak, telefonu kapatmak demektir.",
      "box": "<div class='qz-note'>Please don't <u>hang up</u>! I need to give you the new address before you go.</div>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which of the following is NOT true about smart phones according to the text?",
      "opts": [
        "We can send text messages in seconds.",
        "They are only useful for making voice calls.",
        "We can use them to search for information.",
        "They help us keep in touch with friends."
      ],
      "ans": 1,
      "exp": "Metinde akıllı telefonların birçok işe yaradığı (mesajlaşma, arama, bilgi araştırma) anlatılıyor; sadece sesli arama için yararlıdır diyen ifade yanlıştır.",
      "box": "<div class='qz-note'>Smart phones are very useful in daily life. We can make calls, text messages in seconds, join video chats to keep in touch, and search for information for our homework.</div>"
    }
  ],
  "4": [
    {
      "tag": "İnternet Güvenliği",
      "q": "Which of the following is NOT a safe online habit?",
      "opts": [
        "Opening attachments from unknown e-mails",
        "Never sharing your home address with strangers",
        "Updating your browser regularly",
        "Creating a strong password"
      ],
      "ans": 0,
      "exp": "Tanımadığımız e-postalardaki ek dosyaları (attachments) açmak güvenlik açısından tehlikelidir."
    },
    {
      "tag": "Anket Grafiği",
      "q": "Look at the chart about why students use the Internet. Which statement is CORRECT?",
      "opts": [
        "Students use the Internet mostly for online shopping.",
        "Nobody watches educational videos.",
        "Playing games is more popular than doing homework.",
        "Half of the students use it for doing homework and research."
      ],
      "ans": 3,
      "exp": "Grafikte ödev ve araştırma (Homework & Research) %50 oranıyla öğrencilerin yarısını oluşturuyor.",
      "box": "<div class='qz-bars'><b>💻 Why Students Use the Internet</b><div><span>Homework & Research</span><i style='width:50%'>50%</i></div><div><span>Watching Videos</span><i style='width:25%'>25%</i></div><div><span>Playing Games</span><i style='width:15%'>15%</i></div><div><span>Online Shopping</span><i style='width:10%'>10%</i></div></div>"
    },
    {
      "tag": "Diyalog",
      "q": "What does Mert mean by saying 'I'm offline'?",
      "opts": [
        "He deleted his e-mail account.",
        "He uploaded his presentation.",
        "He is not connected to the Internet.",
        "His internet connection is very fast."
      ],
      "ans": 2,
      "exp": "'Offline' çevrimdışı, yani internete bağlı olmamak demektir.",
      "box": "<div class='qz-chat'><div><b>Teacher:</b> Did you send your science slides, Mert?</div><div><b>Mert:</b> Not yet, teacher. Our Wi-Fi isn't working, so I'm offline right now.</div></div>"
    },
    {
      "tag": "Kelime / Zıt Anlam",
      "q": "Which word is the OPPOSITE of 'download'?",
      "opts": [
        "connect",
        "subscribe",
        "browse",
        "upload"
      ],
      "ans": 3,
      "exp": "'Download' (indirmek) fiilinin zıt anlamlısı 'upload' (yüklemek) fiilidir."
    },
    {
      "tag": "E-posta Ekranı",
      "q": "Look at the e-mail screen. What did Defne forget to do?",
      "opts": [
        "Add the attachment",
        "Say hello politely",
        "Type the teacher's address",
        "Write a subject"
      ],
      "ans": 0,
      "exp": "Defne e-postada 'ekledim' diyor ama alt kısımda 'Attachments: None' (Ek dosya yok) görünüyor; yani ek dosyayı eklemeyi unutmuş.",
      "box": "<div class='qz-card'><b>📧 New E-mail</b><br><b>To:</b> english.teacher@school.edu<br><b>Subject:</b> Unit 5 Homework<br>Hello Teacher, I finished my slides and attached the file below. Best, Defne.<br>📎 <i>Attachments: None</i></div>"
    },
    {
      "tag": "Paragraf",
      "q": "Why does Nil delete some comments on her drawing channel?",
      "opts": [
        "Because she has too few subscribers.",
        "Because she doesn't like reading comments.",
        "Because her internet connection is slow.",
        "To keep her page clean from spam messages."
      ],
      "ans": 3,
      "exp": "Nil sayfasını spam mesajlardan temiz tutmak için (to keep her page clean) bazı yorumları siliyor.",
      "box": "<div class='qz-note'>Nil has an art channel where she uploads drawing videos every Saturday. She loves reading kind comments and replying politely. However, she always deletes spam messages to keep her page clean.</div>"
    },
    {
      "tag": "Diyalog",
      "q": "Which question does Can ask?",
      "opts": [
        "Do you have a strong password?",
        "How many hours a day do you spend online?",
        "What is your favorite search engine?",
        "Who uses the Internet most in your family?"
      ],
      "ans": 1,
      "exp": "Ece 'Günde yaklaşık iki saat' (About two hours a day) cevabını verdiği için soru günlük çevrimiçi geçirilen süreyi sormaktadır.",
      "box": "<div class='qz-chat'><div><b>Can:</b> ________</div><div><b>Ece:</b> About two hours a day, mostly for studying and watching English videos.</div></div>"
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "Complete the sentence: 'To sign in to your e-mail ________, you need to enter your username and ________.'",
      "opts": [
        "account / password",
        "website / subscriber",
        "comment / reply",
        "browser / screen"
      ],
      "ans": 0,
      "exp": "E-posta hesabına (account) giriş yapmak için kullanıcı adı ve şifre (password) girilir."
    },
    {
      "tag": "Tablo Analizi",
      "q": "Look at the family internet habits. Who uses the Internet to learn new recipes?",
      "opts": [
        "Brother",
        "Father",
        "Mother",
        "Sister"
      ],
      "ans": 2,
      "exp": "Tabloda yeni yemek tarifleri arayan (searching for new recipes) kişi annedir (Mother).",
      "box": "<table class='qz-tbl'><tr><th>Family Member</th><th>Main Purpose</th><th>Hours / Day</th></tr><tr><td>Father</td><td>Reading news & paying bills</td><td>1 hour</td></tr><tr><td>Mother</td><td>Searching for new recipes</td><td>1.5 hours</td></tr><tr><td>Sister</td><td>Practicing Spanish & English</td><td>2 hours</td></tr><tr><td>Brother</td><td>Watching science videos</td><td>1 hour</td></tr></table>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which of the following is NOT considered 'personal information'?",
      "opts": [
        "Your credit card password",
        "Your home address",
        "Your favorite color",
        "Your phone number"
      ],
      "ans": 2,
      "exp": "En sevdiğin renk (favorite color) hassas bir kişisel güvenlik bilgisi değildir; adres, telefon ve şifre ise paylaşılmamalıdır."
    },
    {
      "tag": "Anlam Çıkarma",
      "q": "What does 'check notifications' mean?",
      "opts": [
        "To turn off the computer",
        "To view new alerts and messages",
        "To uninstall a browser",
        "To print a document"
      ],
      "ans": 1,
      "exp": "'Check notifications' yeni gelen bildirimleri ve uyarıları kontrol etmek anlamına gelir."
    },
    {
      "tag": "Paragraf",
      "q": "What did Tuna realize after his 'offline Sunday'?",
      "opts": [
        "Board games are very boring.",
        "Taking a break from screens feels great.",
        "He cannot live without online games.",
        "The Internet is completely useless."
      ],
      "ans": 1,
      "exp": "Tuna ekranlardan uzaklaşıp mola vermenin harika hissettirdiğini (taking a break from screens feels wonderful) fark ediyor.",
      "box": "<div class='qz-note'>Last Sunday, Tuna's family tried an offline day. At first, he felt bored without his game account. Later, he rode his bike and played board games with his sister. He realized that taking a break from screens feels wonderful!</div>"
    },
    {
      "tag": "Diyalog",
      "q": "Choose the best option to complete the conversation.",
      "opts": [
        "Update your password.",
        "Click on the paperclip icon.",
        "I'll log out now.",
        "What do you mean?"
      ],
      "ans": 1,
      "exp": "Ece e-postaya dosya nasıl eklenir diye soruyor; Mert 'Ataş simgesine tıkla' (Click on the paperclip icon) diye tarif ediyor.",
      "box": "<div class='qz-chat'><div><b>Ece:</b> How do I add my PDF file as an attachment?</div><div><b>Mert:</b> ________ Then choose your file and press send.</div></div>"
    },
    {
      "tag": "Kelime / Eşleştirme",
      "q": "Which tool do you use to search for websites and information on the Internet?",
      "opts": [
        "A printer",
        "A search engine",
        "A password",
        "A keyboard"
      ],
      "ans": 1,
      "exp": "İnternette web sitesi ve bilgi aramak için arama motoru (search engine) kullanılır."
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Read the internet safety poster. Which rule is NOT on the poster?",
      "opts": [
        "Ask your parents before downloading apps.",
        "Do not share your password.",
        "Buy a new laptop every year.",
        "Never meet online strangers face-to-face."
      ],
      "ans": 2,
      "exp": "Posterde her yıl yeni bilgisayar almakla ilgili bir kural yoktur.",
      "box": "<div class='qz-card'><b>🛡️ STAY SAFE ONLINE!</b><br>• Keep your password secret.<br>• Ask your parents before you install or download apps.<br>• Never meet online strangers in person.<br>• Delete suspicious e-mails immediately.</div>"
    },
    {
      "tag": "Diyalog",
      "q": "What does Arda mean by 'What do you mean?'",
      "opts": [
        "He wants Kaan to explain his sentence.",
        "He is saying goodbye.",
        "He agrees completely.",
        "He wants to subscribe to a channel."
      ],
      "ans": 0,
      "exp": "'What do you mean?' (Ne demek istiyorsun?) karşısındakinden açıklamasını istemek için kullanılır.",
      "box": "<div class='qz-chat'><div><b>Kaan:</b> I think you are becoming an internet addict, Arda.</div><div><b>Arda:</b> What do you mean?</div><div><b>Kaan:</b> I mean you spend six hours on your phone every day!</div></div>"
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "If you want to follow a YouTube channel and get updates for new videos, you should ________ to it.",
      "opts": [
        "subscribe",
        "refuse",
        "delete",
        "unplug"
      ],
      "ans": 0,
      "exp": "Bir kanalı takip edip yeni videolardan haberdar olmak için 'subscribe' (abone olmak) gerekir."
    },
    {
      "tag": "Tablo Analizi",
      "q": "According to the table, who spends the MOST time on the Internet?",
      "opts": [
        "Mother",
        "Brother",
        "Father",
        "Sister"
      ],
      "ans": 3,
      "exp": "Tabloda günde 2 saat ile en çok zaman geçiren kişi kız kardeştir (Sister).",
      "box": "<table class='qz-tbl'><tr><th>Person</th><th>Daily Screen Time</th></tr><tr><td>Father</td><td>45 minutes</td></tr><tr><td>Mother</td><td>1 hour</td></tr><tr><td>Sister</td><td>2 hours</td></tr><tr><td>Brother</td><td>1 hour 15 minutes</td></tr></table>"
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "Before you leave a public computer at a library, you should always ________ of your account.",
      "opts": [
        "install",
        "log in",
        "upload",
        "log out"
      ],
      "ans": 3,
      "exp": "Ortak kullanılan bir bilgisayardan kalkmadan önce hesaptan çıkış yapmak ('log out') gerekir."
    },
    {
      "tag": "Paragraf",
      "q": "Which of the following is TRUE according to the text?",
      "opts": [
        "Reading online is impossible.",
        "The Internet has only disadvantages.",
        "Students can use online dictionaries to learn languages.",
        "You should share your password with your close friends."
      ],
      "ans": 2,
      "exp": "Metinde çevrimiçi sözlükler ve eğitici uygulamaların dil öğrenmeyi kolaylaştırdığı belirtiliyor.",
      "box": "<div class='qz-note'>When used wisely, the Internet is a great educational tool. Students can use online dictionaries, watch science experiments, and practice foreign languages anytime they want.</div>"
    }
  ],
  "5": [
    {
      "tag": "Broşür Kartı",
      "q": "Which of the following is NOT included in the adventure camp brochure?",
      "opts": [
        "The price of the camp",
        "The list of activities",
        "The location of the camp",
        "The age limit for participants"
      ],
      "ans": 3,
      "exp": "Broşürde ücret ($120), yer (Fethiye), tarih (July 10–14) ve etkinlikler (rafting, paragliding, trekking) var; ancak yaş sınırı (age limit) belirtilmemiş.",
      "box": "<div class='qz-card'><b>⛰️ SUMMER ADVENTURE CAMP</b><br>📍 <b>Place:</b> Fethiye, Muğla &nbsp; 📅 <b>Dates:</b> July 10 – 14<br>🎯 <b>Activities:</b> Rafting, Paragliding, Mountain Trekking<br>💰 <b>Fee:</b> $120 (Equipment & tent included!)</div>"
    },
    {
      "tag": "Tercih / Karşılaştırma",
      "q": "Read Emre's speech bubble. Why does he prefer hiking to bungee jumping?",
      "opts": [
        "Because he doesn't like nature.",
        "Because hiking is safer and calmer.",
        "Because bungee jumping is too boring.",
        "Because hiking is more dangerous."
      ],
      "ans": 1,
      "exp": "Emre doğa yürüyüşünü daha güvenli ve sakin (safer and calmer) bulduğu için tercih ediyor.",
      "box": "<div class='qz-note'><b>Emre:</b> I would rather go hiking in the forest than try bungee jumping. Jumping from a high bridge looks too scary and risky! Hiking is much safer and calmer.</div>"
    },
    {
      "tag": "Ekipman Eşleştirme",
      "q": "Which equipment is NECESSARY for river rafting?",
      "opts": [
        "A telescope and a compass",
        "A racket and knee pads",
        "A helmet and a life jacket",
        "A microscope and goggles"
      ],
      "ans": 2,
      "exp": "Rafting yaparken güvenlik için kask (helmet) ve can yeleği (life jacket) zorunludur."
    },
    {
      "tag": "Diyalog",
      "q": "Which question does Ceren ask Hakan?",
      "opts": [
        "Who likes indoor sports?",
        "Have you ever tried scuba diving?",
        "How much does a parachute cost?",
        "Where did you buy your backpack?"
      ],
      "ans": 1,
      "exp": "Hakan 'Evet, geçen yaz Antalya'da denedim, muhteşemdi!' (Yes, I tried it last summer...) dediği için soru deneyim soran 'Have you ever tried...?' kalıbıdır.",
      "box": "<div class='qz-chat'><div><b>Ceren:</b> ________</div><div><b>Hakan:</b> Yes, I tried it last summer in Antalya! Seeing colorful fish underwater was amazing.</div></div>"
    },
    {
      "tag": "Tablo Analizi",
      "q": "Look at the table. Who prefers WATER sports?",
      "opts": [
        "Defne",
        "Arda",
        "Berk",
        "Selin"
      ],
      "ans": 0,
      "exp": "Defne tüplü dalış (scuba diving) ve rafting sevdiği için su sporlarını tercih etmektedir.",
      "box": "<table class='qz-tbl'><tr><th>Person</th><th>Favorite Extreme Sport</th><th>Preferred Place</th></tr><tr><td>Berk</td><td>Paragliding</td><td>Sky / Mountains</td></tr><tr><td>Selin</td><td>Rock Climbing</td><td>Steep Cliffs</td></tr><tr><td>Arda</td><td>Caving</td><td>Underground Caves</td></tr><tr><td>Defne</td><td>Scuba Diving & Rafting</td><td>Sea & Rivers</td></tr></table>"
    },
    {
      "tag": "Kelime / Zıt Anlam",
      "q": "Which word is the OPPOSITE of 'dangerous'?",
      "opts": [
        "frightening",
        "challenging",
        "risky",
        "safe"
      ],
      "ans": 3,
      "exp": "'Dangerous' (tehlikeli) kelimesinin zıt anlamlısı 'safe' (güvenli) kelimesidir."
    },
    {
      "tag": "Paragraf",
      "q": "What did Hakan and his uncle use to find their way in the forest?",
      "opts": [
        "A map and a compass",
        "A rope and a helmet",
        "A life jacket and a paddle",
        "A parachute"
      ],
      "ans": 0,
      "exp": "Metinde ormanda yön bulmak için harita ve pusula (a map and a compass) kullandıkları belirtiliyor.",
      "box": "<div class='qz-note'>Before starting our mountain expedition, we packed our backpacks carefully. We took a warm tent, a rope for steep rocks, and a map and a compass so we wouldn't get lost on the forest trail.</div>"
    },
    {
      "tag": "Anket Grafiği",
      "q": "Look at the survey results of 100 teens. Which statement is TRUE?",
      "opts": [
        "Paragliding is the least popular sport.",
        "Caving is more popular than rafting.",
        "Rafting is the most preferred activity.",
        "Half of the teens prefer rock climbing."
      ],
      "ans": 2,
      "exp": "Grafikte %45 ile en çok tercih edilen spor Rafting'dir.",
      "box": "<div class='qz-bars'><b>🧗 Favorite Extreme Sports</b><div><span>Rafting</span><i style='width:45%'>45%</i></div><div><span>Paragliding</span><i style='width:30%'>30%</i></div><div><span>Rock Climbing</span><i style='width:15%'>15%</i></div><div><span>Caving</span><i style='width:10%'>10%</i></div></div>"
    },
    {
      "tag": "Dil Bilgisi / Tercih",
      "q": "Choose the grammatically CORRECT sentence.",
      "opts": [
        "I prefer rafting than caving.",
        "I prefer rafting to caving.",
        "I prefer to climbing mountains.",
        "I would rather going hiking than skiing."
      ],
      "ans": 1,
      "exp": "'Prefer + V-ing + to + V-ing' yapısı doğrudur ('I prefer rafting to caving'). 'Would rather'dan sonra fiil yalın gelir."
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "Complete the sentence: 'Climbing Mount Ağrı was a real ________, but reaching the ________ made us feel proud!'",
      "opts": [
        "challenge / summit",
        "danger / trail",
        "risk / tent",
        "fear / cave"
      ],
      "ans": 0,
      "exp": "Dağa tırmanmak gerçek bir zorluk/meydan okuma (challenge), zirveye (summit) ulaşmak ise gurur vericidir."
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which of the following is NOT an air sport?",
      "opts": [
        "Skydiving",
        "Scuba diving",
        "Hang-gliding",
        "Paragliding"
      ],
      "ans": 1,
      "exp": "Scuba diving (tüplü dalış) su altı sporudur; diğer üçü hava sporudur."
    },
    {
      "tag": "Diyalog",
      "q": "Why does Tuna think rafting is safe?",
      "opts": [
        "Because you wear safety equipment and go with a trained guide.",
        "Because nobody needs a helmet.",
        "Because the river never moves fast.",
        "Because you do it inside a swimming pool."
      ],
      "ans": 0,
      "exp": "Tuna doğru ekipman ve eğitimli rehberle (with the right equipment and a trained guide) raftingin güvenli olduğunu söylüyor.",
      "box": "<div class='qz-chat'><div><b>Nil:</b> Isn't river rafting too dangerous, Tuna?</div><div><b>Tuna:</b> Not really! With a helmet, a life jacket, and a trained guide, it is very safe and exciting.</div></div>"
    },
    {
      "tag": "Kelime / Eş Anlam",
      "q": "Which word means 'showing no fear in dangerous situations'?",
      "opts": [
        "stubborn",
        "brave",
        "lazy",
        "nervous"
      ],
      "ans": 1,
      "exp": "Tehlikeli durumlarda korkusuz olmak 'brave' (cesur) sıfatıyla ifade edilir."
    },
    {
      "tag": "Paragraf",
      "q": "What does Berk say about exploring a dark cave?",
      "opts": [
        "He wore a helmet with a light and enjoyed the challenge.",
        "He found it boring and left early.",
        "He went inside completely alone without a guide.",
        "He forgot his shoes at the camp."
      ],
      "ans": 0,
      "exp": "Berk tepesinde ışık olan kask taktığını ve rehber eşliğinde bu zorlu maceradan keyif aldığını anlatıyor.",
      "box": "<div class='qz-note'>During nature camp, our class explored a famous cave with a guide. We wore sturdy shoes and helmets with bright lights on top. Walking through narrow tunnels was an unforgettable challenge!</div>"
    },
    {
      "tag": "Karşılaştırma",
      "q": "Which sentence has the SAME meaning as: 'Caving is more mysterious than trekking'?",
      "opts": [
        "Trekking and caving are equally mysterious.",
        "Trekking is more mysterious than caving.",
        "Trekking is less mysterious than caving.",
        "Caving is less mysterious than trekking."
      ],
      "ans": 2,
      "exp": "Mağaracılık yürüyüşten daha gizemliyse, yürüyüş mağaracılıktan daha az gizemlidir ('less mysterious')."
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which item would you NOT pack in your backpack for a 2-day mountain camping trip?",
      "opts": [
        "A compass",
        "A flashlight",
        "A dishwasher",
        "A warm sleeping bag"
      ],
      "ans": 2,
      "exp": "Bulaşık makinesi (dishwasher) kamp çantasına konulacak bir ekipman değildir."
    },
    {
      "tag": "Diyalog",
      "q": "Choose the best option to complete the conversation.",
      "opts": [
        "I'm sorry, I can't stand swimming.",
        "I prefer staying at home to going out.",
        "I've never seen a mountain.",
        "I'd rather try paragliding."
      ],
      "ans": 3,
      "exp": "A kişisi 'Hava sporlarından hangisini denemek istersin?' diye sorduğu için B kişisi yamaç paraşütünü (paragliding) seçer.",
      "box": "<div class='qz-chat'><div><b>Can:</b> Which air sport would you like to try one day?</div><div><b>Mert:</b> ________ Flying over the blue sea looks incredible!</div></div>"
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "Read the sentence: 'Early humans knew how to ________ in harsh winter conditions.'",
      "opts": [
        "iron",
        "apologize",
        "survive",
        "subscribe"
      ],
      "ans": 2,
      "exp": "Zorlu kış koşullarında hayatta kalmak 'survive' fiili ile anlatılır."
    },
    {
      "tag": "Tablo Analizi",
      "q": "Look at the safety checklist. Which sport requires a parachute?",
      "opts": [
        "Hiking",
        "Scuba diving",
        "Rafting",
        "Skydiving"
      ],
      "ans": 3,
      "exp": "Hava dalışı (skydiving) için paraşüt (parachute) gerekir.",
      "box": "<table class='qz-tbl'><tr><th>Sport</th><th>Main Equipment</th></tr><tr><td>Rafting</td><td>Paddle, life jacket, helmet</td></tr><tr><td>Skydiving</td><td>Parachute, goggles, jumpsuit</td></tr><tr><td>Hiking</td><td>Boots, backpack, compass</td></tr><tr><td>Scuba diving</td><td>Oxygen tank, wetsuit, flippers</td></tr></table>"
    },
    {
      "tag": "Paragraf",
      "q": "What is the main idea of the paragraph?",
      "opts": [
        "Only adults can go hiking in the forest.",
        "Outdoor equipment is always very cheap.",
        "Extreme sports should be banned everywhere.",
        "People try extreme sports to test their courage and feel excitement."
      ],
      "ans": 3,
      "exp": "Paragrafın ana fikri, insanların cesaretlerini test etmek ve heyecan hissetmek için macera sporlarını denedikleridir.",
      "box": "<div class='qz-note'>Why do people climb high mountains or jump with a parachute? Most adventurers say they want to test their courage, face their fears, and feel the amazing excitement of nature.</div>"
    }
  ],
  "6": [
    {
      "tag": "Gezi Kartı",
      "q": "According to the travel brochure, which statement is CORRECT?",
      "opts": [
        "Breakfast is not included in the price.",
        "The tour includes visiting historic sites in Cappadocia.",
        "The tour lasts for one whole week.",
        "Accommodation is at a 5-star seaside resort."
      ],
      "ans": 1,
      "exp": "Broşürde Kapadokya'nın tarihi yerlerini (historic sites & fairy chimneys) kapsayan 3 günlük bir tur olduğu yazıyor.",
      "box": "<div class='qz-card'><b>🎈 DISCOVER CAPPADOCIA!</b><br>📅 <b>Duration:</b> 3 Days / 2 Nights<br>🏨 <b>Accommodation:</b> Cozy Cave Bed & Breakfast Hotel<br>🗺️ <b>Highlights:</b> Historic sites, fairy chimneys, pottery workshops<br>💰 <b>Price:</b> $180 (Breakfast & tour guide included)</div>"
    },
    {
      "tag": "Dil Bilgisi / Zaman",
      "q": "Choose the correct option: 'Have you ________ visited Topkapı Palace in Istanbul?'",
      "opts": [
        "tomorrow",
        "yesterday",
        "ever",
        "last year"
      ],
      "ans": 2,
      "exp": "Present Perfect Tense sorularında 'hiç ... yaptın mı?' anlamında 'ever' kullanılır."
    },
    {
      "tag": "Diyalog",
      "q": "Which question does Melisa ask Yiğit?",
      "opts": [
        "How was the local cuisine?",
        "Where did you stay?",
        "How did you travel there?",
        "What souvenirs did you buy?"
      ],
      "ans": 1,
      "exp": "Yiğit 'Tarihi yarımadaya yakın şirin bir pansiyonda kaldık' (We stayed at a cozy guesthouse) cevabını verdiği için soru konaklama yerini sorar.",
      "box": "<div class='qz-chat'><div><b>Melisa:</b> ________</div><div><b>Yiğit:</b> We stayed at a cozy guesthouse near the historic center. It was clean and affordable.</div></div>"
    },
    {
      "tag": "Tablo Analizi",
      "q": "Look at the city comparison table. Which city is BETTER for someone who loves ancient history and a lower budget?",
      "opts": [
        "Rome",
        "Both are over $900",
        "Neither has historic sites",
        "Ephesus (İzmir)"
      ],
      "ans": 3,
      "exp": "Tabloda hem antik tarih (Ancient ruins) sunan hem de bütçesi daha uygun ($350) olan yer Ephesus'tur.",
      "box": "<table class='qz-tbl'><tr><th>Destination</th><th>Famous For</th><th>Average Budget</th><th>Climate</th></tr><tr><td>Ephesus (İzmir)</td><td>Ancient ruins & library</td><td>$350</td><td>Warm & sunny</td></tr><tr><td>Rome</td><td>Colosseum & cuisine</td><td>$950</td><td>Mediterranean</td></tr></table>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which of the following is NOT a type of accommodation?",
      "opts": [
        "Souvenir",
        "Guesthouse",
        "Bed & breakfast hotel",
        "All-inclusive hotel"
      ],
      "ans": 0,
      "exp": "'Souvenir' (hatıra eşyası) bir konaklama türü değildir; diğer üçü konaklama türleridir."
    },
    {
      "tag": "Paragraf",
      "q": "According to the text, why do millions of tourists love visiting Türkiye?",
      "opts": [
        "Because all hotels are free.",
        "Because it only has modern skyscrapers.",
        "Because of its rich history, delicious cuisine, and warm hospitality.",
        "Because it never rains in winter."
      ],
      "ans": 2,
      "exp": "Metinde zengin tarihi, lezzetli mutfağı ve sıcak misafirperverliği (rich history, delicious cuisine, warm hospitality) vurgulanıyor.",
      "box": "<div class='qz-note'>Every year, millions of travelers visit Türkiye. They love exploring ancient cities, palaces, and mosques. Visitors often say Türkiye is unforgettable because of its rich history, delicious cuisine, and warm hospitality.</div>"
    },
    {
      "tag": "Kelime / Eş Anlam",
      "q": "What does 'worth seeing' mean in a travel guide?",
      "opts": [
        "Very interesting and definitely a must-see place",
        "Closed to tourists",
        "Too far to visit",
        "Boring and expensive"
      ],
      "ans": 0,
      "exp": "'Worth seeing' görmeye değer, mutlaka görülmesi gereken (must-see) yer anlamına gelir."
    },
    {
      "tag": "Diyalog",
      "q": "Which of the following completes the conversation?",
      "opts": [
        "Did you go on a cruise holiday?",
        "How many souvenirs did you buy?",
        "Who was your tour guide?",
        "What is the climate like there?"
      ],
      "ans": 3,
      "exp": "B kişisi 'Yazları sıcak ve kurak, kışları ılık' diye iklimi anlattığına göre soru 'What is the climate like?' olmalıdır.",
      "box": "<div class='qz-chat'><div><b>Kaan:</b> ________</div><div><b>Defne:</b> It's hot and dry in summer, and mild in winter.</div></div>"
    },
    {
      "tag": "Anket Grafiği",
      "q": "Look at the holiday preference chart. Which statement is FALSE?",
      "opts": [
        "Cruise holidays are preferred by 40% of people.",
        "Seaside holidays are the most popular.",
        "Cultural tours are more popular than winter holidays.",
        "15% of people choose winter holidays."
      ],
      "ans": 0,
      "exp": "Grafikte gemi tatili (Cruise) %15 oranındadır; %40 olan deniz tatilidir (Seaside). Bu yüzden gemi tatilinin %40 olduğunu söyleyen ifade yanlıştır.",
      "box": "<div class='qz-bars'><b>🏖️ Preferred Holiday Types</b><div><span>Seaside</span><i style='width:40%'>40%</i></div><div><span>Cultural Tour</span><i style='width:30%'>30%</i></div><div><span>Winter Holiday</span><i style='width:15%'>15%</i></div><div><span>Cruise Holiday</span><i style='width:15%'>15%</i></div></div>"
    },
    {
      "tag": "Kelime / Zıt Anlam",
      "q": "Which word is the OPPOSITE of 'ancient'?",
      "opts": [
        "modern",
        "traditional",
        "famous",
        "historic"
      ],
      "ans": 0,
      "exp": "'Ancient' (eski, antik) kelimesinin zıt anlamlısı 'modern' (çağdaş, yeni) kelimesidir."
    },
    {
      "tag": "Paragraf",
      "q": "What did Kaan buy for his grandmother during his trip to Rome?",
      "opts": [
        "A flight ticket",
        "A new suitcase",
        "A travel brochure",
        "A small souvenir"
      ],
      "ans": 3,
      "exp": "Metinde Kaan'ın büyükannesi için küçük bir hatıra eşyası (a small souvenir magnet) aldığı yazıyor.",
      "box": "<div class='qz-note'>Last spring, Kaan went abroad to Rome, the capital of Italy. He visited ancient monuments, tasted Italian cuisine, and bought a small souvenir magnet for his grandmother.</div>"
    },
    {
      "tag": "Dil Bilgisi / Tercih",
      "q": "Read the sentence: 'I prefer ________ historic sites to ________ on the beach all day.'",
      "opts": [
        "visit / lie",
        "visiting / lying",
        "to visit / lie",
        "visited / lay"
      ],
      "ans": 1,
      "exp": "'Prefer + V-ing + to + V-ing' kuralına göre her iki boşluğa da '-ing' takılı fiiller ('visiting / lying') gelir."
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which question does NOT have an answer in the text?",
      "opts": [
        "How did she travel?",
        "Where did Melisa go?",
        "What was the island famous for?",
        "How much money did she spend?"
      ],
      "ans": 3,
      "exp": "Metinde nereye gittiği (Aegean island), nasıl gittiği (cruise ship) ve adanın neyle ünlü olduğu (ancient castle) var; ancak ne kadar para harcadığı yazmıyor.",
      "box": "<div class='qz-note'>In July, Melisa's family went on a cruise holiday in the Aegean Sea. Their ship stopped at a sunny island famous for its ancient castle and delicious seafood.</div>"
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "Complete the sentence: 'Fatih Sultan Mehmet worked with great determination to ________ Istanbul in 1453.'",
      "opts": [
        "knead",
        "refuse",
        "unplug",
        "conquer"
      ],
      "ans": 3,
      "exp": "1453'te İstanbul'u fethetmek anlamında 'conquer' fiili kullanılır."
    },
    {
      "tag": "Diyalog",
      "q": "Why did Emre choose a guesthouse instead of an all-inclusive hotel?",
      "opts": [
        "Because he didn't want to go on holiday.",
        "Because he loves luxury resorts.",
        "Because he had a limited student budget.",
        "Because guesthouses have huge waterparks."
      ],
      "ans": 2,
      "exp": "Emre sınırlı bir bütçesi olduğu için daha ekonomik olan pansiyonu (guesthouse) seçtiğini söylüyor.",
      "box": "<div class='qz-chat'><div><b>Arda:</b> Why didn't you stay at an all-inclusive hotel?</div><div><b>Emre:</b> Because I had a limited student budget, and a cozy guesthouse was much more affordable!</div></div>"
    },
    {
      "tag": "Kelime / Eşleştirme",
      "q": "Who shows tourists around historic sites and explains their history?",
      "opts": [
        "A waiter",
        "A tour guide",
        "A caller",
        "A scientist"
      ],
      "ans": 1,
      "exp": "Turistlere tarihi yerleri gezdirip bilgi veren kişi tur rehberidir (tour guide)."
    },
    {
      "tag": "Paragraf",
      "q": "Which adjective best describes Yiğit's trip to Istanbul?",
      "opts": [
        "Boring",
        "Unforgettable",
        "Dangerous",
        "Unbearable"
      ],
      "ans": 1,
      "exp": "Yiğit İstanbul gezisini harika buluyor ve asla unutmayacağını söylüyor; yani 'unforgettable' (unutulmaz).",
      "box": "<div class='qz-note'>Yiğit visited Topkapı Palace, the Blue Mosque, and the Grand Bazaar. He took hundreds of photos and said he would never forget this wonderful journey!</div>"
    },
    {
      "tag": "Tablo Analizi",
      "q": "Look at the landmarks and their cities. Which match is CORRECT?",
      "opts": [
        "Colosseum – Rome",
        "Topkapı Palace – London",
        "Blue Mosque – Paris",
        "Eiffel Tower – Istanbul"
      ],
      "ans": 0,
      "exp": "Kolezyum (Colosseum) Roma'dadır; diğer eşleştirmeler yanlıştır."
    },
    {
      "tag": "Diyalog",
      "q": "Choose the best response to complete the dialogue.",
      "opts": [
        "No, I prefer tea.",
        "It's on the second floor.",
        "Yes, I went there two years ago.",
        "I'm sorry, he isn't available."
      ],
      "ans": 2,
      "exp": "Selin 'Hiç yurt dışına çıktın mı?' (Have you ever been abroad?) diye soruyor; Bora 'Evet, iki yıl önce gittim' diye yanıt veriyor.",
      "box": "<div class='qz-chat'><div><b>Selin:</b> Have you ever been abroad?</div><div><b>Bora:</b> ________ I visited Italy with my family.</div></div>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which of the following is NOT a historic structure?",
      "opts": [
        "Mosque",
        "Palace",
        "Brochure",
        "Castle"
      ],
      "ans": 2,
      "exp": "'Brochure' (broşür) bir kâğıt tanıtım materyalidir; kale, saray ve cami ise tarihi yapılardır."
    }
  ],
  "7": [
    {
      "tag": "Görev Tablosu",
      "q": "Look at the family chore chart. Who is responsible for watering the plants?",
      "opts": [
        "Dad",
        "Emre",
        "Buse",
        "Mom"
      ],
      "ans": 2,
      "exp": "Tabloda bitkileri sulamak (Watering the plants) Buse'nin görevidir.",
      "box": "<table class='qz-tbl'><tr><th>Family Member</th><th>Saturday Chore</th><th>Sunday Chore</th></tr><tr><td>Mom</td><td>Doing the laundry</td><td>Ironing the clothes</td></tr><tr><td>Dad</td><td>Doing grocery shopping</td><td>Mowing the lawn</td></tr><tr><td>Buse</td><td>Dusting the shelves</td><td>Watering the plants</td></tr><tr><td>Emre</td><td>Vacuuming the house</td><td>Taking out the garbage</td></tr></table>"
    },
    {
      "tag": "Dil Bilgisi / Zorunluluk",
      "q": "Choose the correct option: 'We ________ obey the classroom rules and keep our desks tidy.'",
      "opts": [
        "mustn't",
        "must",
        "don't have to",
        "can't"
      ],
      "ans": 1,
      "exp": "Sınıf kurallarına uymak ve sıraları düzenli tutmak bir zorunluluktur ('must')."
    },
    {
      "tag": "Diyalog",
      "q": "Which question does Ece ask her brother?",
      "opts": [
        "What time do you wake up?",
        "Where is the dishwasher?",
        "How much is your allowance?",
        "Which chore do you enjoy doing?"
      ],
      "ans": 3,
      "exp": "Kardeşi 'Köpeğimizi beslemeyi ve bahçede çiçekleri sulamayı severim' dediği için Ece hangi ev işini yapmaktan hoşlandığını sormuştur.",
      "box": "<div class='qz-chat'><div><b>Ece:</b> ________</div><div><b>Can:</b> I love feeding our dog and watering the flowers in the garden!</div></div>"
    },
    {
      "tag": "Paragraf",
      "q": "Why do Buse's parents give her a weekly allowance?",
      "opts": [
        "Because she leaves her room untidy.",
        "Because she always complains about chores.",
        "Because she refuses to feed her puppy.",
        "Because she does her responsibilities happily without complaining."
      ],
      "ans": 3,
      "exp": "Metinde Buse'nin sorumluluklarını şikâyet etmeden yaptığı için haftalık harçlık (weekly allowance) aldığı belirtiliyor.",
      "box": "<div class='qz-note'>Buse feeds her puppy Pamuk every morning and dusts the shelves on weekends. Because she is responsible and never complains, her parents give her a weekly allowance to save for a guitar.</div>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which of the following is NOT a kitchen chore?",
      "opts": [
        "Loading the dishwasher",
        "Mowing the lawn",
        "Drying the dishes",
        "Setting the table"
      ],
      "ans": 1,
      "exp": "'Mowing the lawn' (çimleri biçmek) bahçe işidir, mutfak işi değildir."
    },
    {
      "tag": "Kurallar Posteri",
      "q": "According to the library rules poster, which statement is TRUE?",
      "opts": [
        "You must return borrowed books on time.",
        "You don't have to be quiet.",
        "You should talk loudly with your friends.",
        "You can eat snacks inside the library."
      ],
      "ans": 0,
      "exp": "Posterde ödünç alınan kitapları zamanında iade etmek gerektiği ('Return books on time') yazıyor.",
      "box": "<div class='qz-card'><b>📚 SCHOOL LIBRARY RULES</b><br>• Be quiet and don't disturb others.<br>• Don't eat or drink inside.<br>• Return borrowed books on time.<br>• Keep the tables clean and tidy.</div>"
    },
    {
      "tag": "Kelime / Eş Anlam",
      "q": "Which word is closest in meaning to 'untidy'?",
      "opts": [
        "fair",
        "neat",
        "messy",
        "clean"
      ],
      "ans": 2,
      "exp": "'Untidy' (dağınık) kelimesinin eş anlamlısı 'messy'dir."
    },
    {
      "tag": "Diyalog",
      "q": "What does 'take turns' mean in the dialogue?",
      "opts": [
        "To refuse doing any housework",
        "To wash the car twice a day",
        "To complain about your duty",
        "To share a task by doing it one after another"
      ],
      "ans": 3,
      "exp": "'Take turns' bir işi sırayla yapmak demektir (bu hafta ben, gelecek hafta sen).",
      "box": "<div class='qz-chat'><div><b>Mom:</b> Who is vacuuming the house this weekend?</div><div><b>Selin:</b> My brother and I <u>take turns</u>. I did it last week, so it's his turn today!</div></div>"
    },
    {
      "tag": "Paragraf",
      "q": "What made Emre decide to tidy up his bedroom?",
      "opts": [
        "His sister cleaned his room for him.",
        "He couldn't find his math notebook before school.",
        "He didn't have any homework.",
        "He wanted to buy a new desk."
      ],
      "ans": 1,
      "exp": "Emre okuldan önce matematik defterini bulamadığı için odasını toplamaya karar vermiştir.",
      "box": "<div class='qz-note'>Last month, Emre's room was always in a huge mess. One morning, he couldn't find his math notebook before school! That afternoon, he decided to tidy up his room for ten minutes every day.</div>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which match is WRONG?",
      "opts": [
        "Set – the table",
        "Make – the bed",
        "Iron – the floor",
        "Do – the laundry"
      ],
      "ans": 2,
      "exp": "Zemin (floor) ütülenmez (iron), silinir ('mop the floor') veya süpürülür ('vacuum the floor')."
    },
    {
      "tag": "Anket Grafiği",
      "q": "Look at the chart about teens' LEAST favorite chores. Which chore do teens dislike the MOST?",
      "opts": [
        "Ironing the clothes",
        "Watering the plants",
        "Taking out the garbage",
        "Setting the table"
      ],
      "ans": 0,
      "exp": "Grafikte gençlerin en az sevdiği (en çok şikâyet ettiği) iş %45 ile ütü yapmaktır (Ironing the clothes).",
      "box": "<div class='qz-bars'><b>😒 Teens' Least Favorite Chores</b><div><span>Ironing clothes</span><i style='width:45%'>45%</i></div><div><span>Doing the dishes</span><i style='width:30%'>30%</i></div><div><span>Taking out garbage</span><i style='width:15%'>15%</i></div><div><span>Setting the table</span><i style='width:10%'>10%</i></div></div>"
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "Complete the sentence: 'Sharing household chores equally among family members is very ________.'",
      "opts": [
        "fair",
        "dangerous",
        "untidy",
        "selfish"
      ],
      "ans": 0,
      "exp": "Ev işlerini aile bireyleri arasında eşit paylaşmak adildir ('fair')."
    },
    {
      "tag": "Diyalog",
      "q": "What is the little brother's duty after dinner?",
      "opts": [
        "Hanging out the clothes",
        "Washing the car",
        "Setting the table before dinner",
        "Loading the dishwasher"
      ],
      "ans": 2,
      "exp": "Diyalogda küçük kardeşin görevinin yemekten önce sofrayı kurmak (set the table) olduğu belirtiliyor.",
      "box": "<div class='qz-chat'><div><b>Friend:</b> How does your family share kitchen duties?</div><div><b>Mert:</b> My little brother sets the table before dinner, and I load the dishwasher after we eat.</div></div>"
    },
    {
      "tag": "Kelime / Zıt Anlam",
      "q": "Which word is the OPPOSITE of 'obey' (rules)?",
      "opts": [
        "break",
        "share",
        "respect",
        "follow"
      ],
      "ans": 0,
      "exp": "Kurallara uymak ('obey') fiilinin zıttı kuralları çiğnemek ('break / disobey') fiilidir."
    },
    {
      "tag": "Paragraf",
      "q": "What reward did the family enjoy after finishing Saturday cleaning?",
      "opts": [
        "They went to a shopping mall.",
        "They ordered homemade pide and watched a movie.",
        "They went camping in the mountains.",
        "They bought a new vacuum cleaner."
      ],
      "ans": 1,
      "exp": "Metinde temizlik bitince ödül olarak ev yapımı pide söyleyip birlikte film izledikleri yazıyor.",
      "box": "<div class='qz-note'>On Saturday morning, everyone did their duty: Mom hung out the clothes, Dad washed the car, and we mopped the floor. As a nice reward, we ordered homemade pide and watched a funny movie together!</div>"
    },
    {
      "tag": "Dil Bilgisi / Sorumluluk",
      "q": "Which sentence is grammatically CORRECT?",
      "opts": [
        "She have to make her bed every morning.",
        "I am responsible for taking out the garbage.",
        "We must to arrive on time.",
        "I am responsible to take out the garbage."
      ],
      "ans": 1,
      "exp": "'Be responsible for + V-ing' yapısı doğrudur. 'She has to' ve 'We must arrive' olması gerekir."
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "After washing the clothes in the washing machine, what do you usually do next?",
      "opts": [
        "Do grocery shopping",
        "Mow the lawn",
        "Hang out the clothes to dry",
        "Set the table"
      ],
      "ans": 2,
      "exp": "Çamaşırlar yıkandıktan sonra kuruması için asılır/serilir ('hang out the clothes')."
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which of the following is NOT a school rule?",
      "opts": [
        "Mop the kitchen floor at home.",
        "Raise your hand before speaking.",
        "Arrive at class on time.",
        "Keep your classroom clean."
      ],
      "ans": 0,
      "exp": "Evdeki mutfak zeminini silmek bir ev işidir, okul kuralı değildir."
    },
    {
      "tag": "Diyalog",
      "q": "Why is Mom happy with Kerem?",
      "opts": [
        "Because he forgot to do his homework.",
        "Because he complained about the dishes.",
        "Because he broke a plate.",
        "Because he tidied up his desk and made his bed without being asked."
      ],
      "ans": 3,
      "exp": "Anne, Kerem'in söylenmeden masasını toplayıp yatağını yaptığı için çok mutlu olduğunu söylüyor.",
      "box": "<div class='qz-chat'><div><b>Mom:</b> Wow, Kerem! You made your bed and tidied up your desk without me asking. Thank you!</div><div><b>Kerem:</b> You're welcome, Mom! Teamwork makes everything easier.</div></div>"
    },
    {
      "tag": "Tablo Analizi",
      "q": "Who is in charge of an OUTDOOR chore on Sunday?",
      "opts": [
        "Dad",
        "Mom",
        "Buse",
        "Both Dad and Buse"
      ],
      "ans": 3,
      "exp": "Tabloda Pazar günü baba çimleri biçiyor (Mowing the lawn) ve Buse bahçedeki bitkileri suluyor (Watering the garden plants) — ikisi de açık hava işidir.",
      "box": "<table class='qz-tbl'><tr><th>Person</th><th>Sunday Chore</th></tr><tr><td>Mom</td><td>Ironing clothes inside</td></tr><tr><td>Dad</td><td>Mowing the lawn</td></tr><tr><td>Buse</td><td>Watering the garden plants</td></tr></table>"
    }
  ],
  "8": [
    {
      "tag": "Biyografi Kartı",
      "q": "According to the biography card, what did Prof. Dr. Aziz Sancar win in 2015?",
      "opts": [
        "An Olympic gold medal",
        "A telescope design award",
        "A space travel ticket",
        "The Nobel Prize in Chemistry"
      ],
      "ans": 3,
      "exp": "Kartta Prof. Dr. Aziz Sancar'ın 2015 yılında DNA onarımı çalışmalarıyla Nobel Kimya Ödülü'nü kazandığı yazıyor.",
      "box": "<div class='qz-card'><b>🔬 SCIENTIST PROFILE: Prof. Dr. Aziz Sancar</b><br>📍 <b>Born:</b> Mardin, Türkiye (1946)<br>🧪 <b>Field:</b> Biochemistry & Molecular Biology<br>🏆 <b>Achievement:</b> Won the 2015 Nobel Prize in Chemistry for his research on DNA repair.</div>"
    },
    {
      "tag": "Kelime / Fark",
      "q": "What is the difference between 'invent' and 'discover'?",
      "opts": [
        "'Discover' is only for machines; 'invent' is only for planets.",
        "'Invent' means creating something new; 'discover' means finding something that already exists.",
        "There is no difference at all.",
        "They have completely opposite meanings about cooking."
      ],
      "ans": 1,
      "exp": "'Invent' daha önce olmayan bir şeyi icat etmek (telefon gibi); 'discover' ise doğada zaten var olan bir şeyi keşfetmek (yerçekimi, yeni gezegen gibi) demektir."
    },
    {
      "tag": "Diyalog",
      "q": "What are the students currently doing in the laboratory?",
      "opts": [
        "They are writing a birthday invitation.",
        "They are heating water and observing how ice melts.",
        "They are repairing a car engine.",
        "They are playing a computer game."
      ],
      "ans": 1,
      "exp": "Defne şu an laboratuvarda buzun eriyip sıvıya dönüşmesini gözlemlediklerini (observing an ice cube melting) söylüyor.",
      "box": "<div class='qz-chat'><div><b>Dad:</b> What are you doing in science class today, Defne?</div><div><b>Defne:</b> We are in the laboratory! Right now, we are observing a solid ice cube turning into a liquid and measuring the temperature.</div></div>"
    },
    {
      "tag": "Kelime / Araçlar",
      "q": "Which scientific tool helps scientists see tiny cells that are invisible to the naked eye?",
      "opts": [
        "A strainer",
        "A microscope",
        "A compass",
        "A telescope"
      ],
      "ans": 1,
      "exp": "Çıplak gözle görülemeyen küçücük hücreleri incelemek için mikroskop (microscope) kullanılır."
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which of the following is NOT one of the three basic states of matter mentioned in the text?",
      "opts": [
        "Solid",
        "Liquid",
        "Gravity",
        "Gas"
      ],
      "ans": 2,
      "exp": "Maddenin üç hali katı (solid), sıvı (liquid) ve gazdır (gas); yerçekimi (gravity) bir kuvvettir.",
      "box": "<div class='qz-note'>In today's experiment, we learned about the three states of matter: solid, liquid, and gas. When you heat solid ice, it melts into liquid water and later turns into gas!</div>"
    },
    {
      "tag": "Paragraf",
      "q": "What did Kerem build for the school science fair?",
      "opts": [
        "A simple electric fan",
        "A talking robot",
        "A giant telescope",
        "A solar-powered car"
      ],
      "ans": 0,
      "exp": "Metinde Kerem'in pil, bakır tel, motor ve mıknatıs kullanarak basit bir elektrikli vantilatör (a simple electric fan) yaptığı yazıyor.",
      "box": "<div class='qz-note'>At the science fair, Kerem built a simple electric fan using a small battery, copper wire, a motor, and a strong magnet. When electricity flowed through the wires, the fan started spinning!</div>"
    },
    {
      "tag": "Dil Bilgisi / Şimdiki Zaman",
      "q": "Choose the correct option: 'Look! The scientist ________ the test tubes in the lab right now.'",
      "opts": [
        "examines",
        "is examining",
        "was examining",
        "examined"
      ],
      "ans": 1,
      "exp": "'Look!' ve 'right now' ifadeleri şu an gerçekleşen bir eylemi (Present Continuous: is examining) gerektirir."
    },
    {
      "tag": "Tablo Analizi",
      "q": "Look at the table of great inventions and discoveries. Which match is CORRECT?",
      "opts": [
        "Marie Curie – Discovered radium",
        "Isaac Newton – Invented the telephone",
        "Thomas Edison – Discovered penicillin",
        "Alexander Graham Bell – Discovered gravity"
      ],
      "ans": 0,
      "exp": "Marie Curie radyum elementini keşfetmiştir (discovered radium). Diğer eşleştirmeler çapraz/yanlıştır.",
      "box": "<table class='qz-tbl'><tr><th>Scientist / Inventor</th><th>Famous Work</th></tr><tr><td>Alexander Graham Bell</td><td>Invented the telephone</td></tr><tr><td>Isaac Newton</td><td>Discovered gravity</td></tr><tr><td>Marie Curie</td><td>Discovered radium & polonium</td></tr><tr><td>Alexander Fleming</td><td>Discovered penicillin</td></tr></table>"
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "Before starting an experiment, a scientist writes a ________ — a scientific guess about what will happen.",
      "opts": [
        "brochure",
        "souvenir",
        "hypothesis",
        "chore"
      ],
      "ans": 2,
      "exp": "Deneyden önce sonucu tahmin eden bilimsel varsayıma 'hypothesis' (hipotez) denir."
    },
    {
      "tag": "Diyalog",
      "q": "Which question does Mert ask?",
      "opts": [
        "Did you buy a new phone?",
        "How often do you use a battery?",
        "What is the most important invention in history for you?",
        "Where is the nearest hospital?"
      ],
      "ans": 2,
      "exp": "Zeynep 'Bence matbaa veya internet, çünkü bilgiyi hızla yayıyor' diye en önemli icadı söylediğine göre Mert bunu sormuştur.",
      "box": "<div class='qz-chat'><div><b>Mert:</b> ________</div><div><b>Zeynep:</b> In my opinion, it is the printing press because it helped spread knowledge all over the world.</div></div>"
    },
    {
      "tag": "Anket Grafiği",
      "q": "Look at the student votes for the greatest invention. Which statement is CORRECT?",
      "opts": [
        "The compass received more votes than the wheel.",
        "Nobody voted for the wheel.",
        "Electricity is the least popular choice.",
        "The Internet is the top choice among students."
      ],
      "ans": 3,
      "exp": "Grafikte %45 oy ile öğrencilerin en çok seçtiği icat İnternet'tir.",
      "box": "<div class='qz-bars'><b>💡 Greatest Invention (Student Votes)</b><div><span>The Internet</span><i style='width:45%'>45%</i></div><div><span>Electricity</span><i style='width:30%'>30%</i></div><div><span>The Wheel</span><i style='width:15%'>15%</i></div><div><span>The Compass</span><i style='width:10%'>10%</i></div></div>"
    },
    {
      "tag": "Kelime / Araçlar",
      "q": "Defne wants to observe the Moon and Jupiter from her balcony at night. What does she need?",
      "opts": [
        "A battery",
        "A microscope",
        "A magnet",
        "A telescope"
      ],
      "ans": 3,
      "exp": "Ay'ı ve gezegenleri gözlemlemek için teleskop (telescope) kullanılır."
    },
    {
      "tag": "Paragraf",
      "q": "According to the text, what keeps us on Earth and keeps planets moving in space?",
      "opts": [
        "Gravity",
        "Electricity",
        "Chemicals",
        "Batteries"
      ],
      "ans": 0,
      "exp": "Metinde bizi Dünya'da tutan ve gezegenleri yörüngede hareket ettiren görünmez kuvvetin yerçekimi (gravity) olduğu anlatılıyor.",
      "box": "<div class='qz-note'>Gravity is an invisible force in the universe. It pulls everything toward the center of the Earth so we don't float away, and it also keeps planets orbiting around the Sun!</div>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which of the following is NOT safe behavior in a school laboratory?",
      "opts": [
        "Wearing safety goggles during experiments",
        "Washing your hands after the lab",
        "Tasting unknown chemicals in test tubes",
        "Following the teacher's instructions carefully"
      ],
      "ans": 2,
      "exp": "Deney tüplerindeki bilinmeyen kimyasalların tadına bakmak (tasting unknown chemicals) son derece tehlikelidir."
    },
    {
      "tag": "Kelime / Eş Anlam",
      "q": "What does 'prove' mean in the sentence: 'They repeated the experiment three times to prove their idea'?",
      "opts": [
        "To stop doing research",
        "To forget the results",
        "To hide the equipment",
        "To show that something is true with evidence"
      ],
      "ans": 3,
      "exp": "'Prove' bir fikrin veya sonucun kanıtlarla doğru olduğunu ispatlamak/kanıtlamak demektir."
    },
    {
      "tag": "Diyalog",
      "q": "Choose the best option to complete the conversation.",
      "opts": [
        "He went to the bakery.",
        "He prefers jazz to pop.",
        "He is mowing the lawn.",
        "He is conducting an experiment on solar energy."
      ],
      "ans": 3,
      "exp": "Ali 'Ağabeyin şu an bilim laboratuvarında ne yapıyor?' diye sorduğu için şimdiki zamanda güneş enerjisi üzerine deney yaptığını belirten ifade gelmelidir.",
      "box": "<div class='qz-chat'><div><b>Ali:</b> What is your brother doing in the science lab right now?</div><div><b>Selin:</b> ________</div></div>"
    },
    {
      "tag": "Paragraf",
      "q": "Why do scientists sometimes fail during an experiment?",
      "opts": [
        "Because they never use any materials.",
        "Because they don't like technology.",
        "Because science requires testing, learning from results, and trying again.",
        "Because experiments always work on the first try."
      ],
      "ans": 2,
      "exp": "Metinde deneylerin ilk seferde her zaman tutmadığı, bilim insanlarının sonuçları gözlemleyip tekrar deneyerek çözüme ulaştığı anlatılıyor.",
      "box": "<div class='qz-note'>Great inventions rarely happen overnight. Scientists observe a problem, test materials, and analyze each result. Even if an experiment fails at first, they learn from it and keep trying until they find a smart solution.</div>"
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "Every star, planet, and object around us is made of tiny particles called ________.",
      "opts": [
        "telescopes",
        "atoms",
        "solutions",
        "machines"
      ],
      "ans": 1,
      "exp": "Maddeleri oluşturan en küçük yapı taşları atomlardır ('atoms')."
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which question does NOT have an answer in the text?",
      "opts": [
        "Where does he live today?",
        "How did it change communication?",
        "Who invented the World Wide Web?",
        "When did he invent it?"
      ],
      "ans": 0,
      "exp": "Metinde kimin icat ettiği (Tim Berners-Lee), ne zaman icat ettiği (1989) ve iletişimi nasıl değiştirdiği var; bugün nerede yaşadığı yazmıyor.",
      "box": "<div class='qz-note'>In 1989, British scientist Tim Berners-Lee invented the World Wide Web. His invention completely changed how people share information and communicate across the globe.</div>"
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "Complete the sentence: 'We used a thermometer to ________ the temperature of the boiling water.'",
      "opts": [
        "measure",
        "spread",
        "refuse",
        "conquer"
      ],
      "ans": 0,
      "exp": "Termometre ile sıcaklığı ölçmek için 'measure' fiili kullanılır."
    }
  ],
  "9": [
    {
      "tag": "Haber Bülteni",
      "q": "According to the news report, what caused the flood in the coastal town?",
      "opts": [
        "Heavy rain during an autumn storm",
        "An avalanche in the mountains",
        "A long summer drought",
        "A volcanic eruption"
      ],
      "ans": 0,
      "exp": "Haberde sonbahar fırtınasındaki şiddetli yağmurun (heavy rain) alçak sokaklarda sele (flood) yol açtığı belirtiliyor.",
      "box": "<div class='qz-card'><b>📰 BREAKING WEATHER NEWS</b><br>Last night, a strong autumn storm hit the coastal town. Heavy rain and strong winds caused a small flood in low streets. Luckily, early warnings helped families move to safe shelters on time!</div>"
    },
    {
      "tag": "Kelime / Eşleştirme",
      "q": "Which natural disaster happens when there is NO rain for a very long time and the soil becomes completely dry?",
      "opts": [
        "Hurricane",
        "Drought",
        "Avalanche",
        "Flood"
      ],
      "ans": 1,
      "exp": "Uzun süre yağmur yağmaması sonucu oluşan kuraklık 'drought'tur."
    },
    {
      "tag": "Deprem Güvenliği",
      "q": "According to the school safety drill, what should you do FIRST when you feel an earthquake tremor?",
      "opts": [
        "Stand next to glass windows",
        "Stay calm, drop down, and protect your head",
        "Run to the elevator immediately",
        "Turn on all the lights"
      ],
      "ans": 1,
      "exp": "Deprem anında sakin kalıp çökmek ve başı korumak (drop, cover, hold on) ilk adımdır.",
      "box": "<div class='qz-note'>During our earthquake drill, our teacher reminded us: If you feel a sudden tremor, stay calm, drop down next to a sturdy object, and protect your head. After the shaking stops, evacuate the building quickly.</div>"
    },
    {
      "tag": "Kelime / Eşleştirme",
      "q": "Which disaster is a huge mass of snow sliding rapidly down a mountain?",
      "opts": [
        "Wildfire",
        "Landslide",
        "Tornado",
        "Avalanche"
      ],
      "ans": 3,
      "exp": "Dağdan hızla kayan büyük kar kütlesi çığdır ('avalanche')."
    },
    {
      "tag": "Diyalog",
      "q": "What does Emir think will be a major problem in the future?",
      "opts": [
        "Not enough shopping malls",
        "Too much snow in summer",
        "Too many forests",
        "Water shortage because of wasting water"
      ],
      "ans": 3,
      "exp": "Emir insanların suyu israf etmesi yüzünden gelecekte su kıtlığı (water shortage) yaşanacağını düşünüyor.",
      "box": "<div class='qz-chat'><div><b>Zeynep:</b> What do you think will be the biggest threat to Earth in the future?</div><div><b>Emir:</b> I think there will be serious water shortages because people waste too much clean water!</div></div>"
    },
    {
      "tag": "Acil Durum Çantası",
      "q": "Look at the earthquake kit list. Which item is MISSING from the list?",
      "opts": [
        "A flashlight",
        "A whistle",
        "A first aid kit",
        "Drinking water"
      ],
      "ans": 1,
      "exp": "Listede su, fener, ilk yardım çantası ve kuru gıda var; düdük (whistle) listede yer almıyor.",
      "box": "<div class='qz-card'><b>🎒 FAMILY EARTHQUAKE KIT</b><br>• Bottled drinking water<br>• A first aid kit<br>• A flashlight & extra batteries<br>• Dry food & warm blankets</div>"
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "Complete the sentence: 'Hot rock and lava pushed up from under the ground and made the volcano ________.'",
      "opts": [
        "measure",
        "recycle",
        "evacuate",
        "erupt"
      ],
      "ans": 3,
      "exp": "Yanardağın lav ve kül püskürtmesi 'erupt' fiili ile ifade edilir."
    },
    {
      "tag": "Anket Grafiği",
      "q": "Look at the chart about causes of forest wildfires. Which statement is CORRECT?",
      "opts": [
        "Human carelessness is the biggest cause of wildfires.",
        "Campfires cause 50% of all wildfires.",
        "Lightning causes more wildfires than human carelessness.",
        "Glass bottles never cause fires."
      ],
      "ans": 0,
      "exp": "Grafikte insan dikkatsizliği (Human carelessness — %55) orman yangınlarının en büyük sebebidir.",
      "box": "<div class='qz-bars'><b>🔥 Causes of Wildfires</b><div><span>Human carelessness</span><i style='width:55%'>55%</i></div><div><span>Campfires</span><i style='width:20%'>20%</i></div><div><span>Glass bottles</span><i style='width:15%'>15%</i></div><div><span>Lightning</span><i style='width:10%'>10%</i></div></div>"
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which of the following is NOT an eco-friendly precaution against global warming?",
      "opts": [
        "Saving energy and water at home",
        "Leaving lights and TVs plugged in all night",
        "Using public transportation",
        "Planting more trees"
      ],
      "ans": 1,
      "exp": "Işıkları ve televizyonları bütün gece fişte/açık bırakmak enerji israfıdır; çevre dostu bir önlem değildir."
    },
    {
      "tag": "Kelime / Zıt Anlam",
      "q": "Which word is the OPPOSITE of 'destroy'?",
      "opts": [
        "collapse",
        "damage",
        "protect",
        "ruin"
      ],
      "ans": 2,
      "exp": "'Destroy' (yıkmak, yok etmek) fiilinin zıt anlamlısı 'protect' (korumak) fiilidir."
    },
    {
      "tag": "Paragraf",
      "q": "Why are early warnings so important for natural disasters?",
      "opts": [
        "They cause more damage to buildings.",
        "They stop volcanoes from erupting.",
        "They give people time to evacuate and move to safe shelters.",
        "They make storms stronger."
      ],
      "ans": 2,
      "exp": "Erken uyarılar (early warnings) insanlara tahliye olup güvenli barınaklara geçmeleri için zaman kazandırır.",
      "box": "<div class='qz-note'>We cannot stop a hurricane or a volcanic eruption. However, scientists study natural forces to give early warnings. Early warnings save lives by giving people time to evacuate and reach safe shelters.</div>"
    },
    {
      "tag": "Kelime / Eşleştirme",
      "q": "What is a 'landslide'?",
      "opts": [
        "A sudden movement of rock and soil down a steep hill",
        "A spinning column of air",
        "An electric flash in the sky",
        "A huge wave in the ocean"
      ],
      "ans": 0,
      "exp": "'Landslide' (heyelan) dik yamaçlardan toprak ve kayaların aniden aşağı kaymasıdır."
    },
    {
      "tag": "Diyalog",
      "q": "Which question does the reporter ask the scientist?",
      "opts": [
        "How can we reduce earthquake damage?",
        "Do you like rainy weather?",
        "Where did you buy your first aid kit?",
        "What is your favorite season?"
      ],
      "ans": 0,
      "exp": "Bilim insanı 'Sağlam binalar inşa ederek ve her aileye acil durum planı hazırlayarak' dediği için soru deprem hasarını nasıl azaltabileceğimizi sorar.",
      "box": "<div class='qz-chat'><div><b>Reporter:</b> ________</div><div><b>Scientist:</b> By constructing strong buildings and making sure every family has an emergency plan!</div></div>"
    },
    {
      "tag": "Kelime / Bağlam",
      "q": "Read the sentence: 'Bright ________ lit up the dark sky, followed by loud ________ a few seconds later.'",
      "opts": [
        "lightning / thunder",
        "shelter / warning",
        "lava / tremor",
        "drought / flood"
      ],
      "ans": 0,
      "exp": "Gökyüzünü aydınlatan şimşek ('lightning'), ardından gelen ise gök gürültüsüdür ('thunder')."
    },
    {
      "tag": "Tablo Analizi",
      "q": "Look at the disaster & precaution table. Which precaution matches 'Wildfire'?",
      "opts": [
        "Move to higher ground during heavy rain",
        "Never leave glass bottles or light fires in dry woods",
        "Build earthquake-resistant houses",
        "Avoid shouting in snowy mountain areas"
      ],
      "ans": 1,
      "exp": "Kuru ormanlarda cam şişe bırakmamak ve ateş yakmamak orman yangını (Wildfire) önlemidir.",
      "box": "<table class='qz-tbl'><tr><th>Disaster</th><th>Key Precaution</th></tr><tr><td>Earthquake</td><td>Build strong houses & prepare a first aid kit</td></tr><tr><td>Wildfire</td><td>Never leave glass bottles or light fires in dry woods</td></tr><tr><td>Avalanche</td><td>Avoid loud noises in snowy mountain zones</td></tr><tr><td>Flood</td><td>Move to higher ground during heavy rain</td></tr></table>"
    },
    {
      "tag": "Kelime / Anlam",
      "q": "What does 'evacuate' mean during an emergency?",
      "opts": [
        "To ignore the warning",
        "To stay inside a damaged building",
        "To leave a dangerous place safely",
        "To wait for the storm indoors"
      ],
      "ans": 2,
      "exp": "'Evacuate' tehlikeli bir yeri güvenli bir şekilde tahliye etmek/boşaltmak demektir."
    },
    {
      "tag": "Olumsuz Kök",
      "q": "Which of the following is FALSE according to the text about deforestation?",
      "opts": [
        "Planting trees protects nature.",
        "Trees give us oxygen.",
        "Deforestation helps reduce global warming.",
        "Cutting down forests harms wildlife habitats."
      ],
      "ans": 2,
      "exp": "Ormansızlaşma (deforestation) küresel ısınmayı azaltmaz, tam tersine artırır; bu yüzden küresel ısınmayı azalttığını söyleyen ifade yanlıştır.",
      "box": "<div class='qz-note'>Trees are the lungs of our planet. They produce oxygen, absorb carbon dioxide, and provide homes for wildlife. Cutting down forests—called deforestation—harms nature and speeds up global warming.</div>"
    },
    {
      "tag": "Dil Bilgisi / Tahmin",
      "q": "Choose the correct option: 'If we don't protect forests, many wild animals ________ their habitats.'",
      "opts": [
        "are losing",
        "lost",
        "will lose",
        "lose yesterday"
      ],
      "ans": 2,
      "exp": "If Clause Type 1 (gerçekleşebilir gelecek sonuç): 'If + Present Simple, ... will + V1' → 'will lose'."
    },
    {
      "tag": "Diyalog",
      "q": "Who helps people affected by a disaster?",
      "opts": [
        "Only tourists",
        "Astronomers",
        "Waiters",
        "Rescuers and firefighters"
      ],
      "ans": 3,
      "exp": "Afetlerden etkilenen insanlara (victims) itfaiyeciler ve arama-kurtarma ekipleri (rescuers and firefighters) yardım eder."
    },
    {
      "tag": "Paragraf",
      "q": "What is the best title for this paragraph?",
      "opts": [
        "Famous Tourist Attractions",
        "How to Cook Healthy Meals",
        "History of the Telephone",
        "Simple Steps to Protect Our Planet"
      ],
      "ans": 3,
      "exp": "Paragrafta gezegenimizi korumak için atılacak basit adımlar (ağaç dikmek, su ve enerji tasarrufu, geri dönüşüm) anlatıldığı için en uygun başlık 'Simple Steps to Protect Our Planet'tir.",
      "box": "<div class='qz-note'>Everyone can help protect nature! Turn off the tap while brushing your teeth, unplug unused chargers, recycle paper and plastic, and plant a tree every spring. Small daily habits create a big positive change for Earth.</div>"
    }
  ]
};

// 動物データ
    const animals = [
      {
        id: 1,
        nameJp: "ライオン",
        nameEn: "Lion",
        category: "哺乳類",
        emoji: "🦁",
        description: "アフリカの草原に住む「百獣の王」。オスは立派なたてがみを持ち、メスと一緒に群れで生活します。",
        habitat: "アフリカ",
        size: "体長 1.7〜2.5m",
        diet: "肉食",
        lifespan: "10〜14年",
        funFact: "ライオンの鳴き声は約8km先まで届くよ！遠くの仲間に「ここにいるよ」と伝えているんだ。"
      },
      {
        id: 2,
        nameJp: "ジャイアントパンダ",
        nameEn: "Giant Panda",
        category: "哺乳類",
        emoji: "🐼",
        description: "中国の竹林に住む白黒の人気者。ほぼ竹だけを食べて生活する珍しいクマの仲間です。",
        habitat: "中国",
        size: "体長 1.2〜1.8m",
        diet: "草食（主に竹）",
        lifespan: "20〜30年",
        funFact: "パンダの手には「第六の指」と呼ばれる特別な骨があって、竹を上手に握れるんだよ！"
      },
      {
        id: 3,
        nameJp: "アフリカゾウ",
        nameEn: "African Elephant",
        category: "哺乳類",
        emoji: "🐘",
        description: "陸上で一番大きな動物。長い鼻と大きな耳が特徴で、とても賢くて家族思いです。",
        habitat: "アフリカ",
        size: "体長 5〜7.5m",
        diet: "草食",
        lifespan: "60〜70年",
        funFact: "ゾウは亡くなった仲間の骨を見つけると、静かに触れながら偲ぶことがあるんだ。"
      },
      {
        id: 4,
        nameJp: "キリン",
        nameEn: "Giraffe",
        category: "哺乳類",
        emoji: "🦒",
        description: "世界で一番首が長い動物。高い木の葉を食べることができ、心臓もとても強力です。",
        habitat: "アフリカ",
        size: "身長 4.5〜5.5m",
        diet: "草食",
        lifespan: "20〜25年",
        funFact: "キリンの舌は約50cmもある青黒い色！トゲのある木の葉も上手に食べられるよ。"
      },
      {
        id: 5,
        nameJp: "トラ",
        nameEn: "Tiger",
        category: "哺乳類",
        emoji: "🐯",
        description: "美しい縞模様を持つ大型のネコ科動物。単独で生活し、優れたハンターです。",
        habitat: "アジア",
        size: "体長 1.4〜2.8m",
        diet: "肉食",
        lifespan: "10〜15年",
        funFact: "トラの縞模様は一匹一匹違っていて、人間の指紋と同じように個体識別に使えるよ！"
      },
      {
        id: 6,
        nameJp: "ホッキョクグマ",
        nameEn: "Polar Bear",
        category: "哺乳類",
        emoji: "🐻‍❄️",
        description: "北極圏に住む白いクマ。厚い脂肪と毛皮で極寒の海でも泳ぐことができます。",
        habitat: "北極圏",
        size: "体長 2〜2.5m",
        diet: "肉食",
        lifespan: "20〜30年",
        funFact: "ホッキョクグマの毛皮の下の皮膚は黒い色！太陽の熱を効率よく吸収するためなんだ。"
      },
      {
        id: 7,
        nameJp: "コウテイペンギン",
        nameEn: "Emperor Penguin",
        category: "鳥類",
        emoji: "🐧",
        description: "南極に住む一番大きなペンギン。オスが卵を足の上で温めるなど、家族愛が深いです。",
        habitat: "南極",
        size: "身長 約1.2m",
        diet: "魚・イカ・オキアミ",
        lifespan: "15〜20年",
        funFact: "コウテイペンギンはマイナス40度の極寒でも、みんなで円になって温め合うんだよ。"
      },
      {
        id: 8,
        nameJp: "フクロウ",
        nameEn: "Owl",
        category: "鳥類",
        emoji: "🦉",
        description: "夜行性の猛禽類。首を270度も回せ、静かに飛ぶことができる優れたハンターです。",
        habitat: "世界各地",
        size: "種類による",
        diet: "肉食（小動物）",
        lifespan: "10〜20年",
        funFact: "フクロウの羽は特別な構造で、飛ぶときの音をほとんど出さない「消音飛行」ができるよ！"
      },
      {
        id: 9,
        nameJp: "フラミンゴ",
        nameEn: "Flamingo",
        category: "鳥類",
        emoji: "🦩",
        description: "長い脚と曲がったくちばしが特徴。えさの甲殻類の色素でピンク色になります。",
        habitat: "温暖な地域",
        size: "身長 1.2〜1.5m",
        diet: "甲殻類・藻類",
        lifespan: "20〜30年",
        funFact: "フラミンゴは片足で立つことが多いけど、これは体温を保つための賢い方法なんだ！"
      },
      {
        id: 10,
        nameJp: "ハシビロコウ",
        nameEn: "Shoebill",
        category: "鳥類",
        emoji: "🦤",
        description: "靴のような大きなくちばしを持つ珍しい鳥。動かずに獲物を待つ「静かな狩人」です。",
        habitat: "アフリカ中部",
        size: "身長 約1.2m",
        diet: "魚・両生類",
        lifespan: "約35年",
        funFact: "ハシビロコウは「動かない鳥」として有名で、何時間もほとんど動かないことがあるよ。"
      },
      {
        id: 11,
        nameJp: "ウミガメ",
        nameEn: "Sea Turtle",
        category: "爬虫類",
        emoji: "🐢",
        description: "海を回遊する大きなカメ。生まれた浜に戻って産卵する不思議な習性を持ちます。",
        habitat: "熱帯・亜熱帯の海",
        size: "甲長 0.7〜1.5m",
        diet: "種類による",
        lifespan: "50〜80年以上",
        funFact: "ウミガメは生まれた浜の砂の匂いを覚えていて、何十年後でもその浜に帰ってくるんだ！"
      },
      {
        id: 12,
        nameJp: "カメレオン",
        nameEn: "Chameleon",
        category: "爬虫類",
        emoji: "🦎",
        description: "色を変えたり、目を別々に動かしたりできる不思議なトカゲ。舌は体長の1.5倍もあります。",
        habitat: "アフリカ・マダガスカル",
        size: "種類による",
        diet: "昆虫",
        lifespan: "2〜10年",
        funFact: "カメレオンの舌は体長の1.5〜2倍もあり、0.07秒で獲物をキャッチする超高速兵器！"
      },
      {
        id: 13,
        nameJp: "ニシキヘビ",
        nameEn: "Python",
        category: "爬虫類",
        emoji: "🐍",
        description: "大きな体で獲物を締めつけるヘビ。毒はなく、力で獲物を倒します。",
        habitat: "アジア・アフリカ・豪州",
        size: "体長 3〜7m",
        diet: "肉食",
        lifespan: "20〜30年",
        funFact: "ニシキヘビは獲物を丸飲みしたあと、何週間も動かずに消化することがあるよ。"
      },
      {
        id: 14,
        nameJp: "アマガエル",
        nameEn: "Tree Frog",
        category: "両生類",
        emoji: "🐸",
        description: "木の上で生活する小さなカエル。吸盤のような足で葉や枝にしっかりつかまっています。",
        habitat: "日本など",
        size: "体長 3〜4cm",
        diet: "昆虫",
        lifespan: "約5年",
        funFact: "アマガエルは天気が変わる前に鳴くことが多く、「雨鳴き」と呼ばれて親しまれているよ。"
      },
      {
        id: 15,
        nameJp: "ウーパールーパー",
        nameEn: "Axolotl",
        category: "両生類",
        emoji: "🦎",
        description: "メキシコに住む水生の両生類。外に出たエラが特徴で、再生能力がとても高いです。",
        habitat: "メキシコ",
        size: "体長 15〜30cm",
        diet: "小動物・昆虫",
        lifespan: "10〜15年",
        funFact: "ウーパールーパーは足やエラ、心臓の一部まで再生できる驚異の再生能力を持っているよ！"
      },
      {
        id: 16,
        nameJp: "クラゲ",
        nameEn: "Jellyfish",
        category: "無脊椎動物",
        emoji: "🪼",
        description: "体の95%が水分の不思議な生き物。毒を持つ種類もいて、優雅に海を漂います。",
        habitat: "世界の海",
        size: "種類による",
        diet: "プランクトンなど",
        lifespan: "数ヶ月〜数年",
        funFact: "ある種のクラゲは「不死」と呼ばれ、老化すると若い状態に戻れる能力を持っているよ！"
      },
      {
        id: 17,
        nameJp: "タコ",
        nameEn: "Octopus",
        category: "無脊椎動物",
        emoji: "🐙",
        description: "8本の腕と高い知能を持つ海の生き物。体の色や形を変えてカモフラージュできます。",
        habitat: "世界の海",
        size: "種類による",
        diet: "甲殻類・貝類",
        lifespan: "1〜5年",
        funFact: "タコは道具を使ったり、パズルを解いたりできるほど賢く、水族館では脱走することもあるよ！"
      },
      {
        id: 18,
        nameJp: "イルカ",
        nameEn: "Dolphin",
        category: "哺乳類",
        emoji: "🐬",
        description: "海に住む賢い哺乳類。超音波で周囲を把握し、仲間と協力して狩りをします。",
        habitat: "世界の海",
        size: "体長 2〜4m",
        diet: "魚・イカ",
        lifespan: "20〜40年",
        funFact: "イルカは片半球ずつ眠るので、泳ぎながらでも休むことができるんだ！"
      },
      {
        id: 19,
        nameJp: "カワウソ",
        nameEn: "Otter",
        category: "哺乳類",
        emoji: "🦦",
        description: "水辺で遊ぶのが大好きな可愛い動物。石を使って貝を割るなど、道具を使う賢さもあります。",
        habitat: "河川・海岸",
        size: "体長 0.6〜1m",
        diet: "魚・甲殻類",
        lifespan: "10〜15年",
        funFact: "カワウソはお腹の上で石を使って貝を割る「ツール使い」の達人だよ！"
      },
      {
        id: 20,
        nameJp: "レッサーパンダ",
        nameEn: "Red Panda",
        category: "哺乳類",
        emoji: "🦊",
        description: "赤い毛皮としま模様のしっぽが可愛い動物。木登りが得意で、竹も食べます。",
        habitat: "ヒマラヤ周辺",
        size: "体長 50〜60cm",
        diet: "竹・果実・昆虫",
        lifespan: "8〜14年",
        funFact: "レッサーパンダはジャイアントパンダとは違う科の動物で、「ネコ科に近い」とも言われているよ。"
      },
      {
        id: 21,
        nameJp: "ハチドリ",
        nameEn: "Hummingbird",
        category: "鳥類",
        emoji: "🐦",
        description: "世界最小クラスの鳥。羽を高速で羽ばたかせて空中停止し、花の蜜を吸います。",
        habitat: "アメリカ大陸",
        size: "体長 5〜13cm",
        diet: "花の蜜・昆虫",
        lifespan: "3〜5年",
        funFact: "ハチドリの羽ばたきは1秒間に50回以上！心臓は1分間に1000回以上打つこともあるよ。"
      },
      {
        id: 22,
        nameJp: "カブトムシ",
        nameEn: "Japanese Rhinoceros Beetle",
        category: "昆虫",
        emoji: "🪲",
        description: "日本の夏の定番昆虫。オスの大きな角でライバルと戦います。子どもに大人気！",
        habitat: "日本など",
        size: "体長 3〜8cm",
        diet: "樹液",
        lifespan: "成虫で2〜3ヶ月",
        funFact: "カブトムシの角は実は「クチクラ」という外骨格の一部で、中は空洞なんだよ。"
      },
      {
        id: 23,
        nameJp: "ホタル",
        nameEn: "Firefly",
        category: "昆虫",
        emoji: "✨",
        description: "夜に光る幻想的な昆虫。光は求愛やコミュニケーションに使われ、日本の夏の風物詩です。",
        habitat: "日本など湿った場所",
        size: "体長 1〜2cm",
        diet: "幼虫は巻貝など",
        lifespan: "成虫で1〜2週間",
        funFact: "ホタルの光は熱をほとんど出さない「冷光」で、エネルギー効率がほぼ100%なんだ！"
      },
      {
        id: 24,
        nameJp: "サメ",
        nameEn: "Shark",
        category: "魚類",
        emoji: "🦈",
        description: "海の頂点捕食者。優れた嗅覚と電気感知能力を持ち、何億年もほぼ姿を変えずに生き続けています。",
        habitat: "世界の海",
        size: "種類による（最大12m超）",
        diet: "肉食",
        lifespan: "20〜100年以上",
        funFact: "サメの歯は一生の間に何万本も生え変わり、常に鋭い歯を保てる仕組みになっているよ！"
      },
      {
        id: 25,
        nameJp: "マンボウ",
        nameEn: "Ocean Sunfish",
        category: "魚類",
        emoji: "🐟",
        description: "世界で一番重い硬骨魚。円盤のような体で海面近くを漂い、クラゲを主なえさにします。",
        habitat: "温暖な海",
        size: "体長 1.5〜3m",
        diet: "クラゲなど",
        lifespan: "約10年",
        funFact: "マンボウは一度に3億個もの卵を産むことができ、脊椎動物の中で最多記録なんだよ！"
      }
    ];

    // カテゴリー一覧（重複なし）
    const categories = ["すべて", ...new Set(animals.map(a => a.category))];

    // 状態
    let currentCategory = "すべて";
    let currentSearch = "";

    // DOM要素
    const grid = document.getElementById("animalGrid");
    const emptyState = document.getElementById("emptyState");
    const countEl = document.getElementById("count");
    const searchInput = document.getElementById("searchInput");
    const categoryButtons = document.getElementById("categoryButtons");
    const modalOverlay = document.getElementById("modalOverlay");
    const modalClose = document.getElementById("modalClose");

    // カテゴリーボタン生成
    function renderCategories() {
      categoryButtons.innerHTML = categories.map(cat => `
        <button class="cat-btn ${cat === currentCategory ? "active" : ""}" data-cat="${cat}">
          ${cat}
        </button>
      `).join("");

      categoryButtons.querySelectorAll(".cat-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          currentCategory = btn.dataset.cat;
          renderCategories();
          renderAnimals();
        });
      });
    }

    // 動物カード生成
    function renderAnimals() {
      const filtered = animals.filter(a => {
        const matchCat = currentCategory === "すべて" || a.category === currentCategory;
        const q = currentSearch.toLowerCase().trim();
        const matchSearch = !q ||
          a.nameJp.includes(q) ||
          a.nameEn.toLowerCase().includes(q) ||
          a.description.includes(q) ||
          a.funFact.includes(q);
        return matchCat && matchSearch;
      });

      countEl.textContent = filtered.length;

      if (filtered.length === 0) {
        grid.innerHTML = "";
        emptyState.style.display = "block";
        return;
      }

      emptyState.style.display = "none";
      grid.innerHTML = filtered.map(a => `
        <article class="animal-card" data-id="${a.id}" tabindex="0" role="button" aria-label="${a.nameJp}の詳細を見る">
          <div class="card-emoji">${a.emoji}</div>
          <div class="card-body">
            <div class="card-name-jp">${a.nameJp}</div>
            <div class="card-name-en">${a.nameEn}</div>
            <span class="card-category">${a.category}</span>
            <p class="card-desc">${a.description}</p>
          </div>
        </article>
      `).join("");

      // カードクリック
      grid.querySelectorAll(".animal-card").forEach(card => {
        card.addEventListener("click", () => openModal(Number(card.dataset.id)));
        card.addEventListener("keydown", e => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openModal(Number(card.dataset.id));
          }
        });
      });
    }

    // モーダルを開く
    function openModal(id) {
      const a = animals.find(x => x.id === id);
      if (!a) return;

      document.getElementById("modalEmoji").textContent = a.emoji;
      document.getElementById("modalNameJp").textContent = a.nameJp;
      document.getElementById("modalNameEn").textContent = a.nameEn;
      document.getElementById("modalCategory").textContent = a.category;
      document.getElementById("modalDesc").textContent = a.description;

      document.getElementById("modalInfo").innerHTML = `
        <div class="info-item">
          <div class="label">生息地</div>
          <div class="value">${a.habitat}</div>
        </div>
        <div class="info-item">
          <div class="label">大きさ</div>
          <div class="value">${a.size}</div>
        </div>
        <div class="info-item">
          <div class="label">食べ物</div>
          <div class="value">${a.diet}</div>
        </div>
        <div class="info-item">
          <div class="label">寿命</div>
          <div class="value">${a.lifespan}</div>
        </div>
      `;

      document.getElementById("modalFact").innerHTML = `
        <strong>✨ おもしろ豆知識</strong>
        ${a.funFact}
      `;

      modalOverlay.classList.add("active");
      document.body.style.overflow = "hidden";
    }

    // モーダルを閉じる
    function closeModal() {
      modalOverlay.classList.remove("active");
      document.body.style.overflow = "";
    }

    // イベント
    searchInput.addEventListener("input", e => {
      currentSearch = e.target.value;
      renderAnimals();
    });

    modalClose.addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", e => {
      if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeModal();
    });

    // 初期化
    renderCategories();
    renderAnimals();

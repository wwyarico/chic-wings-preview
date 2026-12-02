/* CHIC WINGS — Shared Catalog (Pure Studio Cutouts Only), Certificates (Image Previews), Blog & Bilingual Data */
window.CW_DATA = {
  // introZh is draft homepage copy based on the supplied samples, pending client approval.
  categories: [
    {
      id: 'lingerie',
      en: 'Lingerie',
      zh: '时尚内衣',
      introZh: '花卉蕾丝勾勒连体廓形',
      descEn: 'Architectural lace, sheer mesh and wire-free silhouettes crafted for fit and refinement.',
      descZh: '精工蕾丝、轻透网纱与无钢圈剪裁，兼顾版型承托与法式质感。',
      image: 'assets/products/garnet-front.webp',
      subs: [
        { id: 'bra', en: 'Bra', zh: '文胸' },
        { id: 'bralette', en: 'Bralette', zh: '无钢圈薄款文胸' },
        { id: 'jumpsuit', en: 'Jumpsuit', zh: '连体衣' }
      ]
    },
    {
      id: 'sleepwear',
      en: 'Sleepwear',
      zh: '睡衣家居服',
      introZh: '细肩带搭配蕾丝拼接',
      descEn: 'Breathable modal, organic cotton and delicate lace-trimmed camisoles and lounge sets.',
      descZh: '透气莫代尔、有机棉与精致蕾丝镶边吊带及家居套装。',
      image: 'assets/products/sleepwear-front.webp',
      subs: []
    },
    {
      id: 'bonded',
      en: 'Bonded',
      zh: '无痕贴合',
      introZh: '平整裤口延续简洁线条',
      descEn: 'Ultrasonic laser-cut edges and heat-bonded seams for an invisible second-skin finish.',
      descZh: '超声波激光裁切与热压贴合工艺，实现隐形第二层肌肤体验。',
      image: 'assets/products/bonded-front.webp',
      subs: []
    },
    {
      id: 'shapewear',
      en: 'Shapewear',
      zh: '塑身美体',
      introZh: '高腰剪裁包覆腰腹',
      descEn: 'Targeted high-recovery compression microfiber engineered for all-day smoothing.',
      descZh: '高回弹分区微压科技面料，全天候舒适收腹提臀塑形。',
      image: 'assets/products/shapewear-front.webp',
      subs: []
    },
    {
      id: 'underwear',
      en: 'Underwear',
      zh: '日常内裤',
      introZh: '宽腰头搭配平角裤型',
      descEn: 'Everyday foundations for men, women and kids across China and Bangladesh hubs.',
      descZh: '覆盖男士、女士与童装日常基础内衣，中孟双基地稳定交付。',
      image: 'assets/products/mens-underwear-front.webp',
      subs: [
        { id: 'mens-underwear', en: "Men's Underwear", zh: '男士内衣' },
        { id: 'womens-underwear', en: "Women's Underwear", zh: '女士内衣' },
        { id: 'kids-underwear', en: "Kids' Underwear", zh: '童装内衣' }
      ]
    },
    {
      id: 'swimwear',
      en: 'Swimwear',
      zh: '泳装度假',
      introZh: '圆环点缀两件式泳装',
      descEn: 'Chlorine-resistant recycled polyamide and sculpted resort swimwear sets.',
      descZh: '抗氯再生锦纶与立体剪裁度假泳装系列。',
      image: 'assets/products/primrose-front.webp',
      subs: []
    },
    {
      id: 'activewear',
      en: 'Activewear',
      zh: '运动内衣',
      introZh: '交叉肩带勾勒背部线条',
      descEn: 'Moisture-wicking medium and high-support sports bras with breathable back architecture.',
      descZh: '吸湿排汗中高强度运动文胸，透气交叉美背结构。',
      image: 'assets/products/activewear-front.webp',
      subs: []
    }
  ],

  /* Pure studio cutout products only — ZERO homepage campaign images */
  products: [
    {
      id: 'garnet-lace-bodysuit',
      sku: 'CW-2601GLB',
      category: 'lingerie',
      sub: 'jumpsuit',
      featured: true,
      nameEn: 'Garnet Lace Bodysuit',
      nameZh: '酒红花卉蕾丝连体衣',
      shortEn: 'Floral lace with a deep V neckline',
      shortZh: '深V领口精工花卉蕾丝连体剪裁',
      descEn: 'Engineered with scalloped French-inspired floral lace, crisscrossing satin-finish back straps and a reinforced waist band for balanced lift without bulk.',
      descZh: '采用法式扇贝边花卉蕾丝、背部交叉缎面肩带与高腰收束结构，轻盈承托同时勾勒利落线条。',
      fabricEn: '86% Polyamide, 14% Elastane · Cotton-lined gusset',
      fabricZh: '86% 锦纶，14% 氨纶 · 纯棉底裆',
      fabricTag: 'lace',
      moqChina: 1000,
      moqBD: 3000,
      origin: 'China / Bangladesh',
      samplePrice: 38,
      colors: [
        { nameEn: 'Garnet', nameZh: '酒红', hex: '#6c2229' },
        { nameEn: 'Noir', nameZh: '曜黑', hex: '#1e1f1d' },
        { nameEn: 'Ivory', nameZh: '象牙白', hex: '#efeae0' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      images: [
        'assets/products/garnet-front.webp',
        'assets/products/garnet-back.webp',
        'assets/products/garnet-detail.webp'
      ]
    },
    {
      id: 'leopard-lace-set',
      sku: 'CW-2602LLS',
      category: 'lingerie',
      sub: 'bra',
      featured: true,
      nameEn: 'Leopard Lace Set',
      nameZh: '豹纹蕾丝长款文胸套装',
      shortEn: 'Longline bra and lace-trimmed brief',
      shortZh: '长款承托文胸配蕾丝花边内裤',
      descEn: 'A structured underwire longline bra paired with a mid-rise lace-trimmed brief. Custom digital print on breathable microfiber with soft brushed hook-and-eye closure.',
      descZh: '有钢圈长款承托文胸搭配中腰蕾丝边内裤，采用透气超细纤维数码印花与柔软磨毛背扣。',
      fabricEn: '82% Recycled Polyamide, 18% Elastane',
      fabricZh: '82% 再生锦纶，18% 氨纶',
      fabricTag: 'lace',
      moqChina: 1000,
      moqBD: 3000,
      origin: 'China / Bangladesh',
      samplePrice: 34,
      colors: [
        { nameEn: 'Espresso Leopard', nameZh: '摩卡豹纹', hex: '#6d5848' },
        { nameEn: 'Noir', nameZh: '曜黑', hex: '#232321' }
      ],
      sizes: ['32B', '34B', '34C', '36C', '36D', '38D'],
      images: [
        'assets/products/leopard-front.webp',
        'assets/products/leopard-back.webp',
        'assets/products/leopard-brief.webp',
        'assets/products/leopard-detail.webp'
      ]
    },
    {
      id: 'noir-dot-triangle-set',
      sku: 'CW-2603NDT',
      category: 'lingerie',
      sub: 'bralette',
      featured: true,
      nameEn: 'Noir Dot Triangle Set',
      nameZh: '黑波点薄纱三角杯套装',
      shortEn: 'Sheer mesh with a narrow black trim',
      shortZh: '轻透波点网纱配窄版包边',
      descEn: 'Featherweight Swiss-dot sheer tulle bralette with precision narrow satin elastic binding and matching high-leg brief. Ideal for contemporary European lingerie labels.',
      descZh: '轻若无物的瑞士波点薄纱三角杯，配以精致窄版缎面橡筋包边与高衩内裤，契合欧洲现代设计师品牌调性。',
      fabricEn: '88% Polyamide Mesh, 12% Elastane',
      fabricZh: '88% 锦纶网纱，12% 氨纶',
      fabricTag: 'mesh',
      moqChina: 1000,
      moqBD: 3000,
      origin: 'China / Bangladesh',
      samplePrice: 32,
      colors: [
        { nameEn: 'Noir Dot', nameZh: '黑波点', hex: '#1c1d1b' },
        { nameEn: 'Champagne', nameZh: '香槟金', hex: '#d7c6b0' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      images: [
        'assets/products/noir-front.webp',
        'assets/products/noir-back.webp',
        'assets/products/noir-brief.webp',
        'assets/products/noir-detail.webp'
      ]
    },
    {
      id: 'primrose-ring-set',
      sku: 'CW-2604PRS',
      category: 'swimwear',
      sub: '',
      featured: true,
      nameEn: 'Primrose Ring Set',
      nameZh: '嫩黄圆环褶皱比基尼套装',
      shortEn: 'Gathered bandeau and V-front brief',
      shortZh: '前中圆环褶皱抹胸配V型泳裤',
      descEn: 'Sculpted bandeau swim top with center resin ring detail, removable shoulder straps and self-tie back paired with a flattering V-front bikini bottom in a matching finish.',
      descZh: '前中树脂圆环褶皱抹胸，可拆卸肩带与后系带设计，搭配修饰腰线的V型泳裤。',
      fabricEn: '80% Recycled Polyamide, 20% Elastane (210 GSM)',
      fabricZh: '80% 再生锦纶，20% 氨纶 (210克重)',
      fabricTag: 'recycled',
      moqChina: 500,
      moqBD: 1000,
      origin: 'China / Bangladesh',
      samplePrice: 36,
      colors: [
        { nameEn: 'Primrose', nameZh: '嫩芽黄', hex: '#ebe288' },
        { nameEn: 'Sage Leaf', nameZh: '鼠尾草绿', hex: '#88a878' },
        { nameEn: 'Obsidian', nameZh: '黑曜石', hex: '#1d1f1d' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      images: [
        'assets/products/primrose-front.webp',
        'assets/products/primrose-back.webp',
        'assets/products/primrose-brief.webp',
        'assets/products/primrose-detail.webp'
      ]
    },
    {
      id: 'bonded-second-skin-brief',
      sku: 'CW-3310LUS',
      category: 'bonded',
      sub: '',
      featured: false,
      nameEn: 'Second-Skin Bonded Brief',
      nameZh: '3310LUS 无痕热贴合高弹内裤',
      shortEn: 'Laser-cut seamless bonded mid-rise brief',
      shortZh: '激光裁切热压无痕中腰内裤',
      descEn: 'Zero-stitch ultrasonic bonded waist and leg openings eliminate visible panty lines under tailored trousers and knitwear.',
      descZh: '全无车缝超声波热压贴合腰口与脚口，紧身穿搭完全隐痕。',
      fabricEn: '53% Polyamide, 47% Elastane · Bonded construction',
      fabricZh: '53% 锦纶，47% 氨纶 · 无痕贴合工艺',
      fabricTag: 'bonded',
      moqChina: 1000,
      moqBD: 3000,
      origin: 'China',
      samplePrice: 24,
      colors: [
        { nameEn: 'Blush Sand', nameZh: '裸粉沙', hex: '#dcc7bc' },
        { nameEn: 'Warm Taupe', nameZh: '暖灰褐', hex: '#a69382' },
        { nameEn: 'Noir', nameZh: '曜黑', hex: '#1e1f1d' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      images: [
        'assets/products/bonded-front.webp'
      ]
    },
    {
      id: 'sculpt-high-waist-shaper',
      sku: 'CW-4108SHP',
      category: 'shapewear',
      sub: '',
      featured: false,
      nameEn: 'Sculpt High-Waist Shaping Brief',
      nameZh: '高腰分区收腹塑身内裤',
      shortEn: 'Targeted core smoothing with raw-cut leg',
      shortZh: '腹部双层加压与无痕脚口剪裁',
      descEn: 'High-waisted silhouette engineered with double-layered front control panels and breathable gusset. Anti-roll silicone micro-dot waistband stays secure through 12 hours of wear.',
      descZh: '高腰版型结合前腹双层收紧面板与透气纯棉底裆，腰口内置防卷边微点硅胶条，久穿不卷边。',
      fabricEn: '62% Polyamide, 38% Elastane · High-recovery jersey',
      fabricZh: '62% 锦纶，38% 氨纶 · 高回弹塑形布',
      fabricTag: 'shaping',
      moqChina: 1000,
      moqBD: 3000,
      origin: 'China / Bangladesh',
      samplePrice: 28,
      colors: [
        { nameEn: 'Warm Taupe', nameZh: '暖褐肤', hex: '#a89686' },
        { nameEn: 'Cocoa', nameZh: '可可棕', hex: '#6f5547' },
        { nameEn: 'Noir', nameZh: '曜黑', hex: '#1f201e' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
      images: [
        'assets/products/shapewear-front.webp'
      ]
    },
    {
      id: 'oatmeal-lace-camisole',
      sku: 'CW-5204SLP',
      category: 'sleepwear',
      sub: '',
      featured: false,
      nameEn: 'Oatmeal Modal Lace Camisole',
      nameZh: '燕麦色莫代尔蕾丝吊带睡衣',
      shortEn: 'Brushed modal jersey with scalloped lace trim',
      shortZh: '柔肤莫代尔针织配细蕾丝花边',
      descEn: 'Relaxed A-line sleep camisole cut from Lenzing modal blend with delicate eyelash lace along the V-neckline and hem, finished with tonal mother-of-pearl buttons.',
      descZh: '宽松A字版型睡衣吊带，精选兰精莫代尔混纺面料，V领与下摆镶嵌细密睫毛蕾丝，点缀同色系贝壳扣。',
      fabricEn: '95% Lenzing Modal, 5% Elastane (190 GSM)',
      fabricZh: '95% 兰精莫代尔，5% 氨纶 (190克重)',
      fabricTag: 'modal',
      moqChina: 500,
      moqBD: 1000,
      origin: 'China / Bangladesh',
      samplePrice: 26,
      colors: [
        { nameEn: 'Oatmeal Heather', nameZh: '燕麦麻灰', hex: '#dfd7c8' },
        { nameEn: 'Sage Mist', nameZh: '薄雾青', hex: '#c8d4c0' },
        { nameEn: 'Slate', nameZh: '静谧灰', hex: '#6f7572' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      images: [
        'assets/products/sleepwear-front.webp'
      ]
    },
    {
      id: 'citron-criss-cross-sports-bra',
      sku: 'CW-6102ACT',
      category: 'activewear',
      sub: '',
      featured: false,
      nameEn: 'Citron Criss-Cross Sports Bra',
      nameZh: '柠檬黄交叉美背运动文胸',
      shortEn: 'Medium-high support with adjustable hook back',
      shortZh: '中高强度承托与四排背扣设计',
      descEn: 'Breathable double-knit interlock sports bra with architectural criss-cross elastic straps, removable molded cups and a wide 4-row padded back closure for customized ribcage support.',
      descZh: '双面透气针织运动文胸，背部四重交叉弹力肩带搭配可拆模杯与加宽四排软垫背扣，兼顾稳定支撑与穿脱便利。',
      fabricEn: '75% Recycled Nylon, 25% Spandex · Moisture-wicking',
      fabricZh: '75% 再生尼龙，25% 氨纶 · 吸湿速干',
      fabricTag: 'recycled',
      moqChina: 500,
      moqBD: 1000,
      origin: 'China / Bangladesh',
      samplePrice: 30,
      colors: [
        { nameEn: 'Citron', nameZh: '柠檬黄', hex: '#e2f17c' },
        { nameEn: 'Forest', nameZh: '深森绿', hex: '#243927' },
        { nameEn: 'Noir', nameZh: '曜黑', hex: '#1d1f1d' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      images: [
        'assets/products/activewear-front.webp',
        'assets/products/activewear-back.webp'
      ]
    },
    {
      id: 'everyday-womens-brief',
      sku: 'CW-1102WUW',
      category: 'underwear',
      sub: 'womens-underwear',
      featured: false,
      nameEn: 'Signature Everyday Women\'s Brief',
      nameZh: '经典日常女士纯棉莫代尔内裤',
      shortEn: 'Combed organic cotton with flat elastic trim',
      shortZh: '精梳有机棉配平缝柔感橡筋',
      descEn: 'High-volume everyday women\'s brief engineered for European department stores and DTC basics brands. Available in organic cotton or modal jersey with custom jacquard waistbands.',
      descZh: '专为欧洲百货及基础款品牌打造的走量女士内裤，可选有机棉或莫代尔面料，支持定制提花腰头。',
      fabricEn: '95% Organic Cotton, 5% Elastane (175 GSM)',
      fabricZh: '95% 有机棉，5% 氨纶 (175克重)',
      fabricTag: 'modal',
      moqChina: 1000,
      moqBD: 3000,
      origin: 'China / Bangladesh',
      samplePrice: 18,
      colors: [
        { nameEn: 'Noir', nameZh: '曜黑', hex: '#1e1f1d' },
        { nameEn: 'Sand', nameZh: '浅沙裸', hex: '#dcc7bc' },
        { nameEn: 'Oatmeal', nameZh: '燕麦白', hex: '#e5dfd3' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
      images: [
        'assets/products/noir-brief.webp',
        'assets/products/bonded-front.webp'
      ]
    },
    {
      id: 'mens-modal-boxer-brief',
      sku: 'CW-1201MUW',
      category: 'underwear',
      sub: 'mens-underwear',
      featured: false,
      nameEn: 'Sage Heather Men\'s Jersey Boxer',
      nameZh: '男士松柏灰绿纯棉莫代尔平角裤',
      shortEn: 'Soft-stretch jersey boxer with tonal button fly',
      shortZh: '柔肤弹力针织平角裤配同色门襟扣',
      descEn: 'Produced across our Xiamen and Chattogram lines for global menswear labels. Relaxed ergonomic leg cut, enclosed comfort elastic waistband and tonal one-button fly in breathable heather jersey.',
      descZh: '厦门与吉大港双基地成熟产线出品，采用舒适宽松剪裁、全包软感腰头与同色单扣前门襟，精选透气麻灰绿针织面料。',
      fabricEn: '95% Combed Cotton / Micro Modal Blend, 5% Elastane (185 GSM)',
      fabricZh: '95% 精梳棉 / 超细莫代尔混纺，5% 氨纶 (185克重)',
      fabricTag: 'modal',
      moqChina: 1000,
      moqBD: 3000,
      origin: 'China / Bangladesh',
      samplePrice: 20,
      colors: [
        { nameEn: 'Sage Heather', nameZh: '松柏麻灰绿', hex: '#6f9682' },
        { nameEn: 'Charcoal', nameZh: '炭黑灰', hex: '#2c2f2d' },
        { nameEn: 'Forest Navy', nameZh: '深海蓝', hex: '#233240' }
      ],
      sizes: ['S', 'M', 'L', 'XL', '2XL'],
      images: [
        'assets/products/mens-underwear-front.webp'
      ]
    }
  ],

  certificates: [
    { factory: 'xiamen', factoryEn: 'Xiamen, China', factoryZh: '中国厦门工厂', code: 'BSCI', titleEn: 'amfori BSCI Social Audit', titleZh: 'amfori BSCI 社会责任审核', valid: '2027-06-06', img: 'assets/certificates/img/xiamen-bsci-2027.webp' },
    { factory: 'xiamen', factoryEn: 'Xiamen, China', factoryZh: '中国厦门工厂', code: 'OEKO-TEX 100', titleEn: 'OEKO-TEX® Standard 100', titleZh: 'OEKO-TEX® Standard 100 生态纺织品认证', valid: '2027-02-28', img: 'assets/certificates/img/xiamen-oeko100-2027.webp' },
    { factory: 'xiamen', factoryEn: 'Xiamen, China', factoryZh: '中国厦门工厂', code: 'OEKO-TEX STeP', titleEn: 'OEKO-TEX® STeP Sustainable Textile Production', titleZh: 'OEKO-TEX® STeP 可持续纺织生产认证', valid: '2026-12-31', img: 'assets/certificates/img/xiamen-oekostep-2026.webp' },
    { factory: 'xiamen', factoryEn: 'Xiamen, China', factoryZh: '中国厦门工厂', code: 'ISO 9001', titleEn: 'ISO 9001 Quality Management System', titleZh: 'ISO 9001 质量管理体系认证', valid: '2027-11-19', img: 'assets/certificates/img/xiamen-iso9001-2027.webp' },
    { factory: 'xiamen', factoryEn: 'Xiamen, China', factoryZh: '中国厦门工厂', code: 'GOTS', titleEn: 'Global Organic Textile Standard (GOTS)', titleZh: 'GOTS 全球有机纺织品标准认证', valid: '2027-06-30', img: 'assets/certificates/img/xiamen-gots-2027.webp' },
    { factory: 'xiamen', factoryEn: 'Xiamen, China', factoryZh: '中国厦门工厂', code: 'SMETA', titleEn: 'Sedex SMETA Ethical Trade Audit', titleZh: 'Sedex SMETA 道德贸易审核', valid: '2026-05-16', img: 'assets/certificates/img/xiamen-smeta-2027.webp' },
    { factory: 'xiamen', factoryEn: 'Xiamen, China', factoryZh: '中国厦门工厂', code: 'FSC', titleEn: 'FSC Chain of Custody Certification', titleZh: 'FSC 森林管理委员会产销监管链认证', valid: '2030-11-02', img: 'assets/certificates/img/xiamen-fsc-2030.webp' },
    { factory: 'hunan', factoryEn: 'Hunan, China', factoryZh: '中国湖南工厂', code: 'BSCI', titleEn: 'Holly Wings amfori BSCI Audit', titleZh: '湖南工厂 amfori BSCI 社会责任审核', valid: '2027-04-30', img: 'assets/certificates/img/hunan-bsci-2027.webp' },
    { factory: 'hunan', factoryEn: 'Hunan, China', factoryZh: '中国湖南工厂', code: 'Higg FEM', titleEn: 'Higg Facility Environmental Module (FEM)', titleZh: 'Higg FEM 工厂环境模块评估', valid: '2025', img: 'assets/certificates/img/hunan-fem.webp' },
    { factory: 'bangladesh', factoryEn: 'Chattogram, Bangladesh', factoryZh: '孟加拉吉大港工厂', code: 'BSCI', titleEn: 'Chic Wings BD amfori BSCI Audit', titleZh: '孟加拉工厂 amfori BSCI 社会责任审核', valid: '2028-05-07', img: 'assets/certificates/img/bd-bsci-2028.webp' },
    { factory: 'bangladesh', factoryEn: 'Chattogram, Bangladesh', factoryZh: '孟加拉吉大港工厂', code: 'GOTS', titleEn: 'Chic Wings BD GOTS Organic Certification', titleZh: '孟加拉工厂 GOTS 有机纺织品认证', valid: '2026-12-03', img: 'assets/certificates/img/bd-gots.webp' },
    { factory: 'bangladesh', factoryEn: 'Chattogram, Bangladesh', factoryZh: '孟加拉吉大港工厂', code: 'GRS', titleEn: 'Global Recycled Standard (GRS)', titleZh: 'GRS 全球回收标准认证', valid: '2027-02-09', img: 'assets/certificates/img/bd-grs.webp' },
    { factory: 'bangladesh', factoryEn: 'Chattogram, Bangladesh', factoryZh: '孟加拉吉大港工厂', code: 'Higg FSLM', titleEn: 'Higg Facility Social & Labor Module (FSLM)', titleZh: 'Higg FSLM 工厂社会与劳工模块认证', valid: '2026', img: 'assets/certificates/img/bd-fslm.webp' }
  ],

  blogs: [
    {
      slug: 'bonded-seamless-technology-intimates',
      category: 'craft',
      catEn: 'Materials & Craft',
      catZh: '面料与工艺',
      date: '2026-11-18',
      readTimeEn: '4 min read',
      readTimeZh: '阅读约 4 分钟',
      image: 'assets/journal/cutting-room.webp',
      titleEn: 'Inside Ultrasonic Bonded Construction: How Invisible Intimates Hold Their Shape',
      titleZh: '解析超声波无痕贴合工艺：隐形内衣如何兼顾轻薄与耐洗回弹',
      excerptEn: 'Why leading European lingerie and shapewear brands are shifting core essentials from stitched elastic to precision heat-bonded seams.',
      excerptZh: '为什么越来越多的欧洲内衣与塑身品牌，正将核心基础款从传统车缝升级为精密热压贴合工艺。',
      bodyEn: [
        'Bonded edges can reduce bulk where elastic and folded fabric would otherwise sit against the body.',
        'Ask the team to confirm the fabric, bonding method and wash-test results for the specific style before placing a bulk order.',
        'For underwear in China, the minimum is 1,000 pieces per colour. With greige fabric available, sampling in substitute colours normally takes 7–10 days.'
      ],
      bodyZh: [
        '贴合边缘可减少传统折边或橡筋在穿着时产生的厚度。',
        '大货前可按款式向业务团队确认面料、贴合方式及洗涤测试结果。',
        '中国工厂内裤的起订量为每色 1,000 件。有现货坯布时，指定品质的替代色样衣通常需 7–10 天。'
      ]
    },
    {
      slug: 'dual-hub-sourcing-china-bangladesh',
      category: 'supply-chain',
      catEn: 'Supply Chain',
      catZh: '供应链策略',
      date: '2026-11-05',
      readTimeEn: '5 min read',
      readTimeZh: '阅读约 5 分钟',
      image: 'assets/journal/production-aisle.webp',
      titleEn: 'Sourcing in China and Bangladesh: Factory Capacity and Minimum Orders',
      titleZh: '中国与孟加拉采购指南：工厂产能与起订量',
      excerptEn: 'How our 34,300 m² footprint across Xiamen, Hunan and Chattogram lets international buyers match each collection tier to the optimal production line.',
      excerptZh: '华翼轻纺 34,300 ㎡ 跨国三大厂区布局，如何帮助全球品牌按款式复杂度与起订量匹配最优产线。',
      bodyEn: [
        'Global intimate apparel buyers rarely have a single sourcing need. Fashion-forward lace sets, sculpted swimwear and complex activewear demand rapid textile development, small MOQs (500–1,000 pcs/color) and close proximity to specialty trim mills in China.',
        'The Chattogram factory in Bangladesh covers 20,000 m² and has a monthly capacity of 1.5 million pieces.',
        'Because design, tech-pack engineering and pattern grading are unified under one XiaMen Chic Wings Innovation team, buyers enjoy consistent fit standards across all three factories without managing separate vendors.'
      ],
      bodyZh: [
        '全球内衣与贴身服饰买手的采购需求从来不是单一的：时尚蕾丝套装、立体剪裁泳装及复杂工艺运动文胸，更依赖中国完善的辅料供应链、快速开发能力以及 500–1,000 件的灵活起订量。',
        '孟加拉吉大港工厂面积为 20,000 ㎡，月产能为 150 万件。',
        '由于版型工程、工艺单标准与品质体系由华翼轻纺总部统一管控，客户只需对接一个团队，即可在三大厂区间灵活调配产能，保持完全一致的尺码与品质标准。'
      ]
    },
    {
      slug: 'oeko-tex-step-gots-sustainable-lingerie',
      category: 'sustainability',
      catEn: 'Sustainability',
      catZh: '可持续发展',
      date: '2026-10-22',
      readTimeEn: '4 min read',
      readTimeZh: '阅读约 4 分钟',
      image: 'assets/journal/certification-records.webp',
      titleEn: 'Verified Compliance: Inside Our OEKO-TEX® STeP, GOTS & GRS Certified Supply Chain',
      titleZh: '从面料到工厂的全链路认证：解读华翼 OEKO-TEX® STeP、GOTS 与 GRS 体系',
      excerptEn: 'A guide to reading the scope and dates on our factory certificates and audit reports.',
      excerptZh: '如何查阅工厂认证及审核文件的适用范围与日期。',
      bodyEn: [
        'Intimate apparel sits directly against the skin for 12 to 24 hours a day, making chemical safety and ethical manufacturing non-negotiable for department stores and modern DTC brands alike.',
        'The library contains 13 documents spanning factory certifications, audit reports and assessment records. Each document has its own scope and dates.',
        'Every certificate is publicly documented in our dedicated Certificates gallery so sourcing and compliance teams can inspect scope and expiry dates directly online.'
      ],
      bodyZh: [
        '贴身内衣每日与肌肤接触长达十余小时，化学安全与社会责任合规已成为欧美百货及设计师品牌的硬性准入门槛。',
        '资料库收录 13 份工厂认证、审核及评估文件，各文件的适用范围与日期以原件为准。',
        '可在认证页面查看各记录并核对原件。'
      ]
    },
    {
      slug: 'aw26-lingerie-trends-sheer-mesh-botanical',
      category: 'trends',
      catEn: 'Industry Trends',
      catZh: '流行趋势',
      date: '2026-10-08',
      readTimeEn: '3 min read',
      readTimeZh: '阅读约 3 分钟',
      image: 'assets/journal/resort-swim.webp',
      titleEn: 'AW26/SS27 Intimates & Resort Direction: Sculpted Swim, Sheer Mesh & Botanical Tones',
      titleZh: 'AW26/SS27 内衣趋势洞察：瑞士波点薄纱、精致动物纹与植物绿调',
      excerptEn: 'Key fabrications, hardware details and color palettes emerging from our design studio for European and North American collections.',
      excerptZh: '华翼设计研发中心结合欧美市场反馈，梳理新一季最受关注的网纱结构、金属配件与色彩方向。',
      bodyEn: [
        'Sheer Swiss-dot tulle paired with narrow satin elastic bindings continues to lead contemporary lingerie assortments. Rather than heavy padding, buyers are requesting breathable wire-free triangles and sculpted demi-cups that highlight natural silhouettes.',
        'In prints, muted espresso leopard and botanical florals are replacing high-contrast neon patterns—offering timeless shelf appeal that pairs effortlessly with garnet, noir and warm ivory basics.',
        'Use the style reference when asking the team about fabric availability and sampling times.'
      ],
      bodyZh: [
        '轻透瑞士波点薄纱搭配极窄缎面橡筋包边，正持续领跑欧洲现代内衣市场。相比厚重聚拢模杯，越来越多品牌倾向于轻盈透气的无钢圈三角杯与法式薄杯结构。',
        '印花方面，低饱和摩卡豹纹与复古植物花卉正在取代高对比度荧光图案，与酒红、曜黑及象牙白等经典色系形成高级而耐看的货盘组合。',
        '询问面料供应与打样周期时，请提供参考款号。'
      ]
    },
    {
      slug: 'how-to-prepare-tech-pack-fast-sampling',
      category: 'craft',
      catEn: 'Materials & Craft',
      catZh: '面料与工艺',
      date: '2026-09-24',
      readTimeEn: '5 min read',
      readTimeZh: '阅读约 5 分钟',
      image: 'assets/journal/sleepwear-sampling.webp',
      titleEn: 'Preparing a Tech Pack for a Sleepwear or Lingerie Fit Sample',
      titleZh: '打样准备：如何整理睡衣与内衣的工艺资料',
      excerptEn: 'A practical checklist covering BOM specs, greige fabric availability, color standards and size grading for faster lingerie development.',
      excerptZh: '从 BOM 清单、坯布库存、对色标准到尺码放码，一份帮助内衣品牌大幅提速打样周期的实操清单。',
      bodyEn: [
        'When greige fabric is available in our Xiamen material library, Chic Wings completes fit samples in substitute colors within 7–10 days, and requested lab-dip colors or custom prints within 15–21 days.',
        'To hit that timeline on the first try, share: (1) a reference garment or flat sketch with key seam callouts, (2) target fabric GSM and fiber content, (3) base size measurements (e.g., Size M or 34B), and (4) target retail price or MOQ tier.',
        'No full tech pack yet? Our in-house IDM (Innovation Design Manufacturing) team can translate a moodboard or physical reference directly into production-ready patterns.'
      ],
      bodyZh: [
        '在有现货坯布的前提下，华翼厦门打样中心可在 7–10 天内完成替代色版型样衣，15–21 天内完成指定染缸色或定制印花样衣。',
        '为了首版即精准到位，建议提供：① 参考实样或标明车缝细节的款式图；② 目标面料克重与成分；③ 基础码尺寸表（如 M 码或 34B）；④ 目标起订量及市场定位。',
        '如果尚未整理完整工艺单，华翼内部 IDM（创新设计制造）团队也可根据灵感图或参考成衣，协助完成全套制版与面辅料匹配。'
      ]
    },
    {
      slug: 'inside-xiamen-workroom-quality-control',
      category: 'supply-chain',
      catEn: 'Factory News',
      catZh: '工厂动态',
      date: '2026-09-10',
      readTimeEn: '3 min read',
      readTimeZh: '阅读约 3 分钟',
      image: 'assets/journal/fabric-review.webp',
      titleEn: 'Inside the Workroom: What to Check Before Packing',
      titleZh: '走进车间：成衣装箱前可以核对什么',
      excerptEn: 'Fabric stability, seam elasticity and finished measurements are useful points to agree on before bulk production.',
      excerptZh: '大货前可与工厂核对面料稳定性、缝线弹性和成衣尺寸。',
      bodyEn: [
        'Discuss the relaxation procedure for the chosen fabric before cutting and agree on a measurement method for the finished garment.',
        'Ask for the inspection plan, sampling criteria and any needle-detection requirements for the specific order.'
      ],
      bodyZh: [
        '裁剪前可与工厂确认所选面料的松布要求，并约定成衣的测量方法。',
        '请按订单确认检验方案、抽检标准，以及是否需要检针。'
      ]
    }
  ],

  partners: [
    { name: 'U.S. Polo Assn.', src: 'assets/partner-marks/polo.svg' },
    { name: 'Parah', src: 'assets/partner-marks/parah.svg' },
    { name: 'Yamamay', src: 'assets/partner-marks/yamamay.svg' },
    { name: 'Moschino', src: 'assets/partner-marks/moschino.svg' },
    { name: 'Aéropostale', src: 'assets/partner-marks/aero.svg' },
    { name: 'Femina', src: 'assets/partner-marks/femina.png' },
    { name: 'Coop', src: 'assets/partner-marks/coop.png' },
    { name: 'Bikkembergs', src: 'assets/partner-marks/bikkemberg.svg' },
    { name: 'Perofil', src: 'assets/partner-marks/perofil.svg' },
    { name: 'Pierre Cardin', src: 'assets/partner-marks/pierre.svg' },
    { name: 'Danish Endurance', src: 'assets/partner-marks/danish.svg' },
    { name: 'Chiara Ferragni', src: 'assets/partner-marks/chiara-eye.png' },
    { name: 'Just Cavalli', src: 'assets/partner-marks/just-word.png' },
    { name: 'Juventus', src: 'assets/partner-marks/juve.svg' },
    { name: 'Indefini', src: 'assets/partner-marks/indefini.png' },
    { name: 'Cagi', src: 'assets/partner-marks/cagi.svg' },
    { name: 'Gloria Jeans', src: 'assets/partner-marks/gloria.svg' },
    { name: 'Liabel', src: 'assets/partner-marks/liabel.svg' },
    { name: 'Henderson', src: 'assets/partner-marks/henderson-pl.svg' },
    { name: 'Pull&Bear', src: 'assets/partner-marks/pullbear.svg' },
    { name: 'Atlantic', src: 'assets/partner-marks/atlantic.svg' },
    { name: 'La Halle', src: 'assets/partner-marks/lahalle.svg' }
  ]
};

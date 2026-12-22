// =========================================================
// MFVECTOR GROUP — Unified Multi-Gateway & Wallet Payment Config
// عدّل هذا الملف فقط للتحكم المركزي في الدفع والتحميل لكل المشاريع
// =========================================================
window.MF_PAYMENTS = {
  // ===== 1. الاختيار النشط حاليًا =====
  activeGateway: "paddle",       // البوابة الرئيسية للمبيعات الدولية
  localGateway: "easykash",      // البوابة الرئيسية للمبيعات داخل مصر
  mode: "coming_soon",           // "coming_soon" | "sandbox" | "live"

  // العملات الافتراضية
  currencies: {
    global: "USD",
    local: "EGP",
    gulf: "SAR"
  },

  // ===== 2. جميع بوابات الدفع والمحافظ والبطاقات =====
  gateways: {
    // --- أ. البوابات الأساسية في الخطة الحالية ---
    paddle: {
      name: "Paddle",
      region: "global",
      type: "mor",               // Merchant of Record (فواتير وضرائب دولية نيابةً عنك)
      enabled: false,
      clientToken: "",
      environment: "sandbox",    // "sandbox" | "production"
      defaultCurrency: "USD"
    },
    easykash: {
      name: "EasyKash",
      region: "egypt",
      type: "local_gateway",     // محافظ إلكترونية + فوري + بطاقات محلية
      enabled: false,
      merchantId: "",
      checkoutBaseUrl: "",
      defaultCurrency: "EGP"
    },
    paymob: {
      name: "Paymob",
      region: "egypt_mena",
      type: "local_gateway",     // خيار مستقبلي (غالبًا يتطلب سجلًا تجاريًا وبطاقة ضريبية)
      enabled: false,
      integrationId: "",
      iframeId: "",
      defaultCurrency: "EGP"
    },

    // --- ب. بوابات عالمية إضافية للبرمجيات والمنتجات الرقمية ---
    lemonsqueezy: {
      name: "Lemon Squeezy",
      region: "global",
      type: "mor",               // بديل شهير لـ Paddle للمنتجات الرقمية والاشتراكات
      enabled: false,
      storeId: "",
      checkoutBaseUrl: "",
      defaultCurrency: "USD"
    },
    fastspring: {
      name: "FastSpring",
      region: "global",
      type: "mor",               // مخصص للبرمجيات وSaaS عالميًا
      enabled: false,
      storefrontUrl: "",
      defaultCurrency: "USD"
    },
    gumroad: {
      name: "Gumroad",
      region: "global",
      type: "marketplace_mor",   // سريع لبيع الملفات والأدوات الرقمية مباشرةً
      enabled: false,
      profileUrl: "",
      defaultCurrency: "USD"
    },
    paypal: {
      name: "PayPal",
      region: "global",
      type: "wallet",
      enabled: false,
      clientId: "",
      hostedButtonBaseUrl: "",
      defaultCurrency: "USD"
    },
    stripe: {
      name: "Stripe",
      region: "global",
      type: "direct_gateway",    // خيار مستقبلي عند توافر كيان/حساب مدعوم
      enabled: false,
      publishableKey: "",
      defaultCurrency: "USD"
    },
    verifone2co: {
      name: "2Checkout (Verifone)",
      region: "global",
      type: "mor",
      enabled: false,
      merchantCode: "",
      checkoutBaseUrl: "",
      defaultCurrency: "USD"
    },

    // --- ج. بوابات مصرية وعربية إضافية (MENA) ---
    kashier: {
      name: "Kashier",
      region: "egypt",
      type: "local_gateway",
      enabled: false,
      merchantId: "",
      checkoutBaseUrl: "",
      defaultCurrency: "EGP"
    },
    fawrypay: {
      name: "FawryPay",
      region: "egypt",
      type: "cash_and_card",     // دفع إلكتروني عبر بوابة فوري
      enabled: false,
      merchantCode: "",
      checkoutBaseUrl: "",
      defaultCurrency: "EGP"
    },
    tap: {
      name: "Tap Payments",
      region: "mena_gulf",       // الخليج ومصر والشرق الأوسط
      type: "regional_gateway",
      enabled: false,
      publicKey: "",
      checkoutBaseUrl: "",
      defaultCurrency: "SAR"
    },
    paytabs: {
      name: "PayTabs",
      region: "mena_gulf",
      type: "regional_gateway",
      enabled: false,
      profileId: "",
      checkoutBaseUrl: "",
      defaultCurrency: "EGP"
    },

    // --- د. طرق الدفع المباشر داخل مصر (تحويل فوري ومحافظ وفوري) ---
    instapay: {
      name: "InstaPay",
      region: "egypt",
      type: "instant_transfer",  // تحويل بنكي فوري عبر إنستا باي
      enabled: false,
      ipaAddress: "",            // مثال: username@instapay (اتركه فارغًا حتى التفعيل)
      recipientName: "",
      defaultCurrency: "EGP"
    },
    vodafone_cash: {
      name: "Vodafone Cash",
      region: "egypt",
      type: "mobile_wallet",     // محفظة فودافون كاش
      enabled: false,
      walletNumber: "",          // رقم المحفظة عند التفعيل
      ussdTemplate: "*9*7*{number}*{amount}#",
      defaultCurrency: "EGP"
    },
    fawry: {
      name: "Fawry",
      region: "egypt",
      type: "cash_reference",    // كود/خدمة دفع مباشر عبر منافذ فوري
      enabled: false,
      serviceCode: "",           // كود الخدمة أو التاجر عند التفعيل
      checkoutBaseUrl: "",
      defaultCurrency: "EGP"
    },

    // --- هـ. البطاقات مسبقة الدفع والافتراضية (قابلة للتوسعة مستقبلًا) ---
    rizon: {
      name: "RIZON (Prepaid Card)",
      region: "global_prepaid",
      type: "prepaid_card",      // بطاقة مسبقة الدفع (للدفع أو الاستلام حسب استخدامك)
      enabled: false,
      cardLabel: "RIZON",
      paymentLink: "",           // رابط الدفع/الاستلام إن وُجد عند التفعيل
      notes: "",                 // تعليمات الدفع التي تظهر للمستخدم عند التفعيل
      defaultCurrency: "USD"
    }
    // لإضافة أي بطاقة مسبقة الدفع أخرى مستقبلًا، انسخ كتلة rizon وغيّر الاسم:
    // my_new_card: {
    //   name: "New Prepaid Card",
    //   region: "global_prepaid",
    //   type: "prepaid_card",
    //   enabled: false,
    //   cardLabel: "",
    //   paymentLink: "",
    //   notes: "",
    //   defaultCurrency: "USD"
    // }
  },

  // ===== 3. إعدادات الأسعار والروابط لكل مشروع (أضف أي كود جديد هنا) =====
  products: {
    "DESK-001": {
      priceUSD: null,            // مثال عند الإطلاق: 29
      priceEGP: null,            // مثال عند الإطلاق: 499
      priceSAR: null,            // مثال عند الإطلاق: 109
      billing: "one_time",       // "one_time" | "monthly" | "yearly" | "free"
      downloadUrl: "",           // رابط التحميل المباشر عند جاهزية الملف
      links: {
        // الأساسية
        paddle: "",              // Price ID من لوحة Paddle
        easykash: "",
        paymob: "",
        // العالمية الإضافية
        lemonsqueezy: "",
        fastspring: "",
        gumroad: "",
        paypal: "",
        stripe: "",
        verifone2co: "",
        // المصرية والعربية الإضافية
        kashier: "",
        fawrypay: "",
        tap: "",
        paytabs: "",
        // التحويل المباشر والمحافظ وفوري
        instapay: "",            // رابط/عنوان الدفع الخاص بالمنتج أو يُقرأ من gateways.instapay
        vodafone_cash: "",
        fawry: "",
        // البطاقات مسبقة الدفع
        rizon: ""
      }
    }
    // انسخ نفس الكتلة لأي مشروع آخر عند تصميمه (DESK-002 ... DESK-100 أو IP-xxxx)
  },

  // ===== 4. دوال مساعدة موحدة للاستخدام داخل جميع صفحات المشاريع =====
  getEnabledGateways() {
    return Object.entries(this.gateways)
      .filter(([, cfg]) => cfg.enabled)
      .map(([id, cfg]) => ({ id, ...cfg }));
  },

  getPrepaidCards() {
    return Object.entries(this.gateways)
      .filter(([, cfg]) => cfg.type === "prepaid_card")
      .map(([id, cfg]) => ({ id, ...cfg }));
  },

  getLocalDirectMethods() {
    const localTypes = ["instant_transfer", "mobile_wallet", "cash_reference"];
    return Object.entries(this.gateways)
      .filter(([, cfg]) => localTypes.includes(cfg.type))
      .map(([id, cfg]) => ({ id, ...cfg }));
  },

  resolve(code, preferredGateway) {
    const p = this.products[code] || {};
    const links = p.links || {};
    const gatewayId = preferredGateway || this.activeGateway;
    const g = this.gateways[gatewayId] || {};

    if (this.mode === "coming_soon") {
      return {
        ready: false,
        gateway: gatewayId,
        gatewayName: g.name || gatewayId,
        labelAr: "قريبًا",
        labelEn: "Coming Soon",
        buyUrl: "",
        downloadUrl: p.downloadUrl || "",
        options: []
      };
    }

    let buyUrl = links[gatewayId] || g.paymentLink || g.checkoutBaseUrl || "";
    if (gatewayId === "paddle" && buyUrl && !buyUrl.startsWith("http")) {
      buyUrl = `#paddle:${buyUrl}`;
    }

    const options = this.getEnabledGateways()
      .map(gw => {
        const raw = links[gw.id] || gw.paymentLink || gw.checkoutBaseUrl || "";
        const url = gw.id === "paddle" && raw && !raw.startsWith("http") ? `#paddle:${raw}` : raw;
        return { id: gw.id, name: gw.name, type: gw.type, region: gw.region, url };
      })
      .filter(opt => Boolean(opt.url || opt.type === "instant_transfer" || opt.type === "mobile_wallet"));

    const labelAr = p.billing === "free"
      ? "مجاني"
      : (p.priceUSD ? `$${p.priceUSD}` : (p.priceEGP ? `${p.priceEGP} ج.م` : "قريبًا"));
    const labelEn = p.billing === "free"
      ? "Free"
      : (p.priceUSD ? `$${p.priceUSD}` : (p.priceEGP ? `${p.priceEGP} EGP` : "Coming Soon"));

    return {
      ready: Boolean(g.enabled && (buyUrl || g.type === "instant_transfer" || g.type === "mobile_wallet")),
      gateway: gatewayId,
      gatewayName: g.name || gatewayId,
      labelAr,
      labelEn,
      buyUrl,
      downloadUrl: p.downloadUrl || "",
      options
    };
  }
};

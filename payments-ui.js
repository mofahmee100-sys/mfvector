// =========================================================
// MFVECTOR GROUP — Universal Payment UI Renderer
// يعرض تلقائيًا حالة الدفع وكل طرق الدفع الـ 17 لأي مشروع
// =========================================================
(function () {
  function getLang() {
    return localStorage.getItem("mfvector_lang") || "ar";
  }

  function getProjectCode() {
    const params = new URLSearchParams(location.search);
    const id = params.get("id");
    if (id) return id.toUpperCase();
    const match = location.pathname.match(/(desk-\d+)/i);
    return match ? match[1].toUpperCase() : "DESK-001";
  }

  const GROUP_LABELS = {
    global: { ar: "بوابات عالمية", en: "Global Gateways" },
    mena: { ar: "بوابات مصرية وعربية", en: "Egypt & MENA Gateways" },
    direct: { ar: "تحويل مباشر ومحافظ وفوري", en: "Direct Transfers & Wallets" },
    prepaid: { ar: "بطاقات مسبقة الدفع", en: "Prepaid Cards" }
  };

  function classifyGateway(cfg) {
    if (cfg.type === "prepaid_card") return "prepaid";
    if (["instant_transfer", "mobile_wallet", "cash_reference"].includes(cfg.type)) return "direct";
    if (["egypt", "egypt_mena", "mena_gulf"].includes(cfg.region)) return "mena";
    return "global";
  }

  function renderMethodsBox(container, code) {
    if (!container || !window.MF_PAYMENTS) return;
    const cfg = window.MF_PAYMENTS;
    const lang = getLang();
    const isAr = lang === "ar";
    const resolved = cfg.resolve(code);

    const groups = { global: [], mena: [], direct: [], prepaid: [] };
    Object.entries(cfg.gateways).forEach(([id, g]) => {
      const cat = classifyGateway(g);
      groups[cat].push({ id, ...g });
    });

    const title = isAr ? "طرق الدفع المدعومة والمُجهّزة" : "Supported & Prepared Payment Methods";
    const activeBadge = isAr ? "متاح الآن" : "Active";
    const soonBadge = isAr ? "مُجهّز — قريبًا" : "Prepared — Soon";

    let html = `
      <div style="margin-top:18px;padding-top:16px;border-top:1px solid rgba(255,255,255,0.08);">
        <div style="font-weight:700;color:#d4af37;font-size:0.92rem;margin-bottom:10px;">
          ${title} (${Object.keys(cfg.gateways).length})
        </div>
    `;

    Object.entries(groups).forEach(([key, list]) => {
      if (!list.length) return;
      html += `
        <div style="margin-bottom:10px;">
          <div style="font-size:0.78rem;color:#9ca3af;margin-bottom:6px;">${GROUP_LABELS[key][lang]}</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
      `;
      list.forEach(gw => {
        const isLive = Boolean(gw.enabled && cfg.mode !== "coming_soon");
        const border = isLive ? "rgba(212,175,55,0.75)" : "rgba(255,255,255,0.12)";
        const bg = isLive ? "rgba(212,175,55,0.16)" : "rgba(255,255,255,0.03)";
        const color = isLive ? "#f5e29f" : "#c0c4cc";
        const badge = isLive ? activeBadge : soonBadge;

        html += `
          <span title="${badge}" style="
            display:inline-flex;align-items:center;gap:5px;
            padding:4px 9px;border-radius:999px;font-size:0.74rem;
            border:1px solid ${border};background:${bg};color:${color};
          ">
            <span style="width:6px;height:6px;border-radius:50%;background:${isLive ? "#22c55e" : "#6b7280"};"></span>
            ${gw.name}
          </span>
        `;
      });
      html += `</div></div>`;
    });

    html += `
        <div style="font-size:0.76rem;color:#9ca3af;margin-top:8px;">
          ${isAr
            ? "الحالة الحالية: قيد التجهيز — سيتم تفعيل الدفع والتحميل تلقائيًا من ملف payments-config.js فور جاهزية كل مشروع."
            : "Current status: In preparation — payment & download will activate automatically via payments-config.js once ready."}
        </div>
      </div>
    `;

    container.innerHTML = html;

    // تحديث السعر وزر الشراء والتحميل تلقائيًا إن وُجدت عناصرها في الصفحة
    const priceEl = document.getElementById("priceValue");
    const buyEl = document.getElementById("buyBtn");
    const dlEl = document.getElementById("downloadBtn");

    if (priceEl && resolved.ready) {
      priceEl.textContent = isAr ? resolved.labelAr : resolved.labelEn;
    }
    if (buyEl && resolved.ready && resolved.buyUrl) {
      buyEl.href = resolved.buyUrl;
      buyEl.classList.remove("btn-disabled");
      buyEl.textContent = isAr ? "الشراء / الاشتراك الآن" : "Buy / Subscribe Now";
    }
    if (dlEl && resolved.downloadUrl) {
      dlEl.href = resolved.downloadUrl;
      dlEl.classList.remove("btn-disabled");
      dlEl.textContent = isAr ? "تحميل الآن" : "Download Now";
    }
  }

  function init() {
    const code = getProjectCode();
    let box = document.getElementById("mf-payments-box");
    if (!box) {
      const target = document.getElementById("metaList") || document.querySelector("aside.panel");
      if (target && target.parentNode) {
        box = document.createElement("div");
        box.id = "mf-payments-box";
        target.parentNode.appendChild(box);
      }
    }
    renderMethodsBox(box, code);

    const langBtn = document.getElementById("langToggle");
    if (langBtn && !langBtn.dataset.mfPayBound) {
      langBtn.dataset.mfPayBound = "1";
      langBtn.addEventListener("click", () => {
        setTimeout(() => renderMethodsBox(box, code), 20);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

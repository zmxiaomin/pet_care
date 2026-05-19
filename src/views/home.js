const pawIcon = `
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M8 10.5c1.1 0 2-.98 2-2.2S9.1 6.1 8 6.1 6 7.08 6 8.3s.9 2.2 2 2.2Zm8 0c1.1 0 2-.98 2-2.2s-.9-2.2-2-2.2-2 .98-2 2.2.9 2.2 2 2.2ZM6.9 13.1c.93-.86 1.79-1.61 2.48-2.56.68-.94 1.38-1.54 2.62-1.54s1.94.6 2.62 1.54c.69.95 1.55 1.7 2.48 2.56 1.36 1.26 1.07 3.55-.68 4.22-1.02.39-2.09-.13-3.11-.13h-2.62c-1.02 0-2.09.52-3.11.13-1.75-.67-2.04-2.96-.68-4.22Z" fill="currentColor"/>
  </svg>
`;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderOptions(options) {
  return options
    .map((option) => `<option>${escapeHtml(option)}</option>`)
    .join("");
}

export function renderHome(data) {
  const serviceOptions = data.pricing.map((item) => item.title);

  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(data.brand.title)}</title>
    <link rel="stylesheet" href="/styles.css" />
    <script src="/app.js" defer></script>
  </head>
  <body>
    <header class="nav">
      <div class="nav-inner">
        <a class="brand" href="#top" aria-label="${escapeHtml(data.brand.name)}首页">
          <span class="brand-mark" aria-hidden="true">${pawIcon}</span>
          ${escapeHtml(data.brand.name)}
        </a>
        <nav class="nav-links" id="navLinks" aria-label="主导航">
          ${data.navItems.map((item) => `<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`).join("")}
        </nav>
        <div class="nav-actions">
          <button class="icon-btn" id="menuBtn" type="button" aria-label="打开菜单">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
          <a class="btn btn-primary" href="#booking">立即预约</a>
        </div>
      </div>
    </header>

    <main id="top">
      <section class="hero" aria-label="宠物洗护店首屏">
        <div class="hero-inner">
          <span class="eyebrow">${escapeHtml(data.brand.tagline)}</span>
          <h1>${escapeHtml(data.brand.name)}</h1>
          <p>${escapeHtml(data.brand.description)}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#booking">预约洗护</a>
            <a class="btn btn-secondary" href="#services">查看服务</a>
          </div>
        </div>
        <div class="hero-strip" aria-label="门店亮点">
          ${data.highlights
            .map(
              (item) => `
          <div class="strip-item">
            <strong>${escapeHtml(item.value)}</strong>
            <span>${escapeHtml(item.label)}</span>
          </div>`,
            )
            .join("")}
        </div>
      </section>

      <section id="services">
        <div class="container">
          <div class="section-head">
            <h2>从基础清洁到精致造型，都按宠物状态来做</h2>
            <p>护理前先看皮肤、毛结、耳道和情绪，再选择水温、洗剂与吹干方式，减少应激。</p>
          </div>
          <div class="services">
            ${data.services
              .map(
                (service) => `
            <article class="service-card">
              <img src="${escapeHtml(service.image)}" alt="${escapeHtml(service.alt)}" />
              <div class="service-body">
                <h3>${escapeHtml(service.title)}</h3>
                <p>${escapeHtml(service.description)}</p>
                <div class="tags">
                  ${service.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
                </div>
              </div>
            </article>`,
              )
              .join("")}
          </div>
        </div>
      </section>

      <section class="care-band" id="process">
        <div class="container care-grid">
          <div class="care-photo">
            <img src="https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=1000&q=82" alt="护理师给宠物梳毛" />
          </div>
          <div>
            <div class="section-head">
              <h2>护理不是快进键，是一步一步让它安心</h2>
            </div>
            <div class="steps">
              ${data.process
                .map(
                  (step, index) => `
              <div class="step">
                <span class="step-num">${index + 1}</span>
                <div>
                  <h3>${escapeHtml(step.title)}</h3>
                  <p>${escapeHtml(step.description)}</p>
                </div>
              </div>`,
                )
                .join("")}
            </div>
          </div>
        </div>
      </section>

      <section id="pricing">
        <div class="container">
          <div class="section-head">
            <h2>清楚标价，按体型和毛量微调</h2>
            <p>最终价格会在入店评估后确认，重度毛结、特殊护理或攻击性安抚会提前沟通。</p>
          </div>
          <div class="pricing-wrap">
            <div class="price-table">
              ${data.pricing
                .map(
                  (item) => `
              <div class="price-row">
                <div>
                  <h3>${escapeHtml(item.title)}</h3>
                  <p>${escapeHtml(item.description)}</p>
                </div>
                <span class="price">${escapeHtml(item.price)}</span>
              </div>`,
                )
                .join("")}
            </div>

            <aside class="booking" id="booking">
              <h3>预约到店</h3>
              <form class="form-grid" id="bookingForm">
                <label>
                  宠物昵称
                  <input name="petName" type="text" placeholder="例如：奶盖" required />
                </label>
                <label>
                  宠物类型
                  <select name="petType" required>
                    <option value="">请选择</option>
                    ${renderOptions(data.petTypes)}
                  </select>
                </label>
                <label>
                  联系电话
                  <input name="phone" type="tel" placeholder="用于确认预约" required />
                </label>
                <label>
                  想预约的服务
                  <select name="service" required>
                    <option value="">请选择</option>
                    ${renderOptions(serviceOptions)}
                  </select>
                </label>
                <label>
                  备注
                  <textarea name="note" placeholder="毛结、皮肤敏感、接送需求等"></textarea>
                </label>
                <button class="btn btn-primary" type="submit">提交预约</button>
                <div class="toast" id="toast" role="status"></div>
              </form>
            </aside>
          </div>
        </div>
      </section>

      <section class="gallery-band" id="gallery">
        <div class="container">
          <div class="section-head">
            <h2>明亮分区，洗护区、猫区和等候区互不打扰</h2>
            <p>门店每天分时段消毒，所有毛巾、梳具、浴缸和美容台按宠物单独清洁。</p>
          </div>
          <div class="store-carousel" id="storeCarousel" aria-label="门店环境轮播">
            <div class="carousel-track">
              ${data.gallery
                .map(
                  (slide) => `
              <figure class="carousel-slide">
                <img src="${escapeHtml(slide.image)}" alt="${escapeHtml(slide.alt)}" />
                <figcaption class="slide-caption">
                  <strong>${escapeHtml(slide.title)}</strong>
                  <span>${escapeHtml(slide.description)}</span>
                </figcaption>
              </figure>`,
                )
                .join("")}
            </div>
            <button class="carousel-btn prev" type="button" aria-label="上一张门店环境图">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m15 18-6-6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <button class="carousel-btn next" type="button" aria-label="下一张门店环境图">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m9 18 6-6-6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <div class="carousel-dots" aria-label="选择门店区域">
              ${data.gallery
                .map(
                  (slide, index) => `
              <button class="carousel-dot${index === 0 ? " is-active" : ""}" type="button" aria-label="查看${escapeHtml(slide.title)}"></button>`,
                )
                .join("")}
            </div>
          </div>
        </div>
      </section>

      <section id="visit">
        <div class="container visit">
          <div class="visit-info">
            <div class="section-head">
              <h2>欢迎带它来小院洗个舒服澡</h2>
            </div>
            <div class="info-line">
              <strong>营业时间</strong>
              <span>${escapeHtml(data.visit.hours)}</span>
            </div>
            <div class="info-line">
              <strong>门店地址</strong>
              <span>${escapeHtml(data.visit.address)}</span>
            </div>
            <div class="info-line">
              <strong>预约电话</strong>
              <span>${escapeHtml(data.visit.phoneText)}</span>
            </div>
          </div>
          <div class="map" aria-label="门店位置示意图">
            <div class="map-pin" aria-label="${escapeHtml(data.brand.name)}位于${escapeHtml(data.visit.address)}">
              <div class="pin-bubble">${pawIcon}${escapeHtml(data.brand.name)}</div>
              <div class="pin-dot" aria-hidden="true">${pawIcon}</div>
            </div>
            ${data.visit.places.map((place) => `<span class="map-place">${escapeHtml(place)}</span>`).join("")}
            <div class="paw-route" aria-hidden="true">
              <span>●</span><span>●</span><span>●</span><span>●</span>
            </div>
            <div class="map-note">
              <h3>${escapeHtml(data.visit.storeName)}</h3>
              <p>${escapeHtml(data.visit.note)}</p>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer>
      <div class="footer-inner">
        <strong>${escapeHtml(data.brand.name)} ${escapeHtml(data.brand.subtitle)}</strong>
        <span>洗护 · 造型 · 护毛 · 接送预约</span>
      </div>
    </footer>
  </body>
</html>`;
}

(function () {
  const grid = document.querySelector('.products');
  if (!grid) return;

  const estimateHref = document.body.classList.contains('catalog-page')
    ? 'index.html#estimate'
    : '#estimate';

  const groups = [
    {
      id: 'single',
      label: 'одинарний',
      code: 'M',
      items: [
        ['assets/catalog/singles/a04-classic-arch.webp', '«Класика»'],
        ['assets/catalog/singles/a11-simple-wave.webp', '«Хвиля»'],
        ['assets/catalog/singles-v2/n01-chamfered-notch.webp', '«Грань»'],
        ['assets/catalog/singles/a05-gray-wave.webp', '«Срібна хвиля»'],
        ['assets/catalog/singles/a06-peaked-border.webp', '«Вершина»'],
        ['assets/catalog/singles-v2/n06-diagonal-shoulder.webp', '«Напрям»'],
        ['assets/catalog/singles/a07-oval-red.webp', '«Овал»'],
        ['assets/catalog/singles-v2/n08-stepped-edge.webp', '«Ритм»'],
        ['assets/catalog/singles/a12-arch-red-base.webp', '«Пам’ять»'],
        ['assets/catalog/singles/a14-medallion.webp', '«Медальйон»'],
        ['assets/catalog/singles-v2/n02-terraced-top.webp', '«Сходження»'],
        ['assets/catalog/singles/a09-inset-arch.webp', '«Арка»'],
        ['assets/catalog/singles/a02-black-red-wave.webp', '«Гармонія»'],
        ['assets/catalog/singles/a08-gray-accent-wave.webp', '«Світла лінія»'],
        ['assets/catalog/singles/a15-combined-wave.webp', '«Обрій»'],
        ['assets/catalog/singles-v2/n03-red-band.webp', '«Рубіж»'],
        ['assets/catalog/singles-v2/n04-vertical-channel.webp', '«Вертикаль»'],
        ['assets/catalog/singles-v2/n05-rough-edge.webp', '«Природний край»'],
        ['assets/catalog/singles/a10-asymmetric-side.webp', '«Силует»'],
        ['assets/catalog/singles-v2/n07-corner-blocks.webp', '«Кутова лінія»'],
        ['assets/catalog/singles-v2/n11-red-vertical-inset.webp', '«Теракота»'],
        ['assets/catalog/singles-v2/n13-diagonal-inlay.webp', '«Діагональ»'],
        ['assets/catalog/singles-v2/n09-real-labradorite.webp', '«Глибина каменю»'],
        ['assets/catalog/singles-v2/n10-gray-supported-ledge.webp', '«Світла рамка»'],
        ['assets/catalog/singles-v2/n12-faceted-crown.webp', '«Кристал»'],
        ['assets/catalog/singles-v2/n14-low-horizon.webp', '«Горизонт»'],
        ['assets/catalog/singles-v2/n15-stone-bridge.webp', '«Єдність»'],
        ['assets/catalog/singles/a13-leaf-wave.webp', '«Листок»'],
        ['assets/catalog/singles/a03-drape.webp', '«Драпірування»'],
        ['assets/catalog/singles/a01-floral-wave.webp', '«Лілія»']
      ]
    },
    {
      id: 'double',
      label: 'подвійний',
      code: 'D',
      items: [
        ['assets/catalog/doubles-wide/01-economy.webp', '«Базовий дует»'],
        ['assets/catalog/doubles-wide/02-classic-slabs.webp', '«Класична пара»'],
        ['assets/catalog/doubles-wide/03-wave-gravel.webp', '«Тиха хвиля»'],
        ['assets/catalog/doubles-wide/04-wave-vase.webp', '«Подвійна хвиля»'],
        ['assets/catalog/doubles-wide/05-pokostivsky.webp', '«Світлий контур»'],
        ['assets/catalog/doubles-wide/06-black-red.webp', '«Контраст»'],
        ['assets/catalog/doubles-wide/07-leznikivsky.webp', '«Лезниківський дует»'],
        ['assets/catalog/doubles-wide/08-book.webp', '«Дві сторінки»'],
        ['assets/catalog/doubles-wide/09-double-slabs.webp', '«Дві плити»'],
        ['assets/catalog/doubles-wide/10-gray-ribbon.webp', '«Стрічка пам’яті»'],
        ['assets/catalog/doubles-wide/11-labradorite.webp', '«Лабрадоритова пара»'],
        ['assets/catalog/doubles-wide/12-arched-slab.webp', '«Спільний обрій»'],
        ['assets/catalog/doubles-wide/13-scroll-gray.webp', '«Сувій»'],
        ['assets/catalog/doubles-wide/14-red-twin.webp', '«Червоний дует»'],
        ['assets/catalog/doubles-wide/15-arch.webp', '«Арка єдності»'],
        ['assets/catalog/doubles-wide/16-red-book.webp', '«Книга родини»'],
        ['assets/catalog/doubles-wide/17-labradorite-elite.webp', '«Лінія єдності»']
      ]
    },
    {
      id: 'family',
      label: 'сімейний',
      code: 'F',
      items: [
        ['assets/catalog/family/01-trio-classic.webp', '«Родинна класика»'],
        ['assets/catalog/family/06-trio-simple.webp', '«Три покоління»'],
        ['assets/catalog/family/02-united-wave.webp', '«Єдина хвиля»'],
        ['assets/catalog/family-additions/former-n06-horizon-steps.webp', '«Родинний горизонт»'],
        ['assets/catalog/family-additions/former-n08-rising-planes.webp', '«Сходи поколінь»'],
        ['assets/catalog/family/07-trio-wave.webp', '«Родинна хвиля»'],
        ['assets/catalog/family/04-family-book.webp', '«Книга поколінь»'],
        ['assets/catalog/family/05-double-book-family.webp', '«Дві книги пам’яті»'],
        ['assets/catalog/family/03-four-steles.webp', '«Чотири стели»'],
        ['assets/catalog/family/08-four-balance.webp', '«Рівновага»'],
        ['assets/catalog/family/09-four-combined.webp', '«Поєднання»'],
        ['assets/catalog/family/10-four-light-premium.webp', '«Світла композиція»'],
        ['assets/catalog/family/11-five-stepped.webp', '«П’ять поколінь»'],
        ['assets/catalog/family/12-four-labradorite-elite.webp', '«Родинний лабрадорит»'],
        ['assets/catalog/family/13-five-grand-complex.webp', '«Родинна спадщина»']
      ]
    },
    {
      id: 'military',
      label: 'для військових',
      code: 'V',
      items: [
        ['assets/catalog/military/m01-cross-grass.webp', '«Честь»'],
        ['assets/catalog/military/m03-shield-cross-grass.webp', '«Оберіг»'],
        ['assets/catalog/military/m02-flag-columns-combined.webp', '«Сила»'],
        ['assets/catalog/military/m04-red-black-flag-gravel.webp', '«Прапор»'],
        ['assets/catalog/military/m05-gray-portal-grass.webp', '«Варта»'],
        ['assets/catalog/military/m06-shield-wings-dark-gravel.webp', '«Щит»'],
        ['assets/catalog/military/m07-labradorite-combined.webp', '«Незламність»'],
        ['assets/catalog/military/m08-ukraine-map-grass.webp', '«Україна»'],
        ['assets/catalog/military/m09-cossack-cross-red-gravel.webp', '«Козацький хрест»'],
        ['assets/catalog/military/m11-soldier-engraving-vase.webp', '«Захисник»'],
        ['assets/catalog/military/m12-red-columns-full-slab.webp', '«Гідність»'],
        ['assets/catalog/military/m13-labradorite-flag-gravel.webp', '«Варта України»'],
        ['assets/catalog/military/m10-red-arch-two-flags.webp', '«Свобода»'],
        ['assets/catalog/military/m14-red-dome-two-lamps.webp', '«Вічна варта»'],
        ['assets/catalog/military/m15-marble-cross-flag.webp', '«Світла пам’ять»']
      ]
    },
    {
      id: 'elite',
      label: 'елітний',
      code: 'E',
      items: [
        ['assets/catalog/elite/e01-drapery-arch.webp', '«Тиха завіса»'],
        ['assets/catalog/elite/e04-green-leaf.webp', '«Зелена пам’ять»'],
        ['assets/catalog/elite/e07-red-lilies.webp', '«Лілії пам’яті»'],
        ['assets/catalog/elite/e11-willow-relief.webp', '«Вербова тиша»'],
        ['assets/catalog/elite/e02-red-portal.webp', '«Червона брама»'],
        ['assets/catalog/elite/e09-red-heart.webp', '«Серце пам’яті»'],
        ['assets/catalog/elite/e13-rose-arch.webp', '«Трояндова арка»'],
        ['assets/catalog/elite/e06-stone-halo.webp', '«Коло вічності»'],
        ['assets/catalog/elite/e03-labradorite-wave.webp', '«Хвиля лабрадориту»'],
        ['assets/catalog/elite/e08-triptych-spheres.webp', '«Рівновага форм»'],
        ['assets/catalog/elite/e12-red-cross-sail.webp', '«Вітрило віри»'],
        ['assets/catalog/elite/e14-labradorite-steps.webp', '«Сходи пам’яті»'],
        ['assets/catalog/elite/e05-marble-angel.webp', '«Янгол-охоронець»'],
        ['assets/catalog/elite/e15-marble-swan.webp', '«Білий лебідь»'],
        ['assets/catalog/elite/e10-classic-portico.webp', '«Класичний портик»']
      ]
    },
    {
      id: 'crosses',
      label: 'гранітний хрест',
      code: 'C',
      items: [
        ['assets/catalog/crosses/c01-black-orthodox.webp', '«Православний класичний»'],
        ['assets/catalog/crosses/c02-gray-latin.webp', '«Світлий хрест»'],
        ['assets/catalog/crosses/c03-cossack-cross.webp', '«Козацький»'],
        ['assets/catalog/crosses/c04-red-orthodox.webp', '«Червоний православний»'],
        ['assets/catalog/crosses/c05-layered-orthodox.webp', '«Подвійний контур»'],
        ['assets/catalog/crosses/c06-labradorite-cross.webp', '«Лабрадоритовий хрест»'],
        ['assets/catalog/crosses/c07-red-supports.webp', '«Контраст»'],
        ['assets/catalog/crosses/c08-carved-trefoil.webp', '«Трилисник»'],
        ['assets/catalog/crosses/c11-three-stone-cross.webp', '«Кам’яна мозаїка»'],
        ['assets/catalog/crosses/c09-cross-portal.webp', '«Каплиця»'],
        ['assets/catalog/crosses/c10-drapery-cross.webp', '«Драпірування»'],
        ['assets/catalog/crosses/c12-labradorite-orthodox.webp', '«Православна опора»']
      ]
    }
  ];

  const complexItems = [
    ['assets/catalog/complexes/k01.webp', '«Класичний спокій»'],
    ['assets/catalog/complexes/k02.webp', '«Чиста лінія»'],
    ['assets/catalog/complexes/k03.webp', '«Зелена пам’ять»'],
    ['assets/catalog/complexes/k04.webp', '«Світлий контур»'],
    ['assets/catalog/complexes/k05.webp', '«Квітуча тиша»'],
    ['assets/catalog/complexes/k06.webp', '«Теплий акцент»'],
    ['assets/catalog/complexes/k07.webp', '«Плавна лінія»'],
    ['assets/catalog/complexes/k08.webp', '«Світла рівновага»'],
    ['assets/catalog/complexes/k09.webp', '«Єдиний обрій»'],
    ['assets/catalog/complexes/k10.webp', '«Арка пам’яті»'],
    ['assets/catalog/complexes/k11.webp', '«Дві долі»'],
    ['assets/catalog/complexes/k12.webp', '«Сучасний ритм»'],
    ['assets/catalog/complexes/k13.webp', '«Родинне тепло»'],
    ['assets/catalog/complexes/k14.webp', '«Стримана класика»'],
    ['assets/catalog/complexes/k15.webp', '«Моноліт»'],
    ['assets/catalog/complexes/k16.webp', '«Вічна брама»'],
    ['assets/catalog/complexes/k17.webp', '«Світло віри»']
  ];

  const allowed = new Set(groups.flatMap(group => group.items.map(([path]) => path)));
  const existing = new Map();

  grid.querySelectorAll('.product[data-kind="memorial"]').forEach(card => {
    const image = card.querySelector('img[data-full]');
    if (!image || !allowed.has(image.dataset.full)) {
      card.remove();
      return;
    }
    existing.set(image.dataset.full, card);
  });

  function thumbnailPath(fullPath) {
    return fullPath.replace(/\.webp$/, '-thumb.webp');
  }

  function createCard(fullPath, title, kind = 'memorial') {
    const card = document.createElement('article');
    card.className = 'product';
    card.dataset.kind = kind;

    const visual = document.createElement('div');
    visual.className = 'product__visual';
    const image = document.createElement('img');
    image.src = thumbnailPath(fullPath);
    image.dataset.full = fullPath;
    image.loading = 'lazy';
    image.decoding = 'async';
    visual.append(image);

    const body = document.createElement('div');
    body.className = 'product__body';
    const meta = document.createElement('div');
    meta.className = 'product__meta';
    const heading = document.createElement('h3');
    heading.textContent = title;
    const bottom = document.createElement('div');
    bottom.className = 'product__bottom';
    bottom.innerHTML = '<div><small>ціна</small><div class="price">за запитом</div></div>';
    const link = document.createElement('a');
    link.className = 'more';
    link.href = estimateHref;
    link.textContent = 'Дізнатись ціну →';
    bottom.append(link);
    body.append(meta, heading, bottom);
    card.append(visual, body);
    return card;
  }

  let globalOrder = 0;
  groups.forEach(group => {
    group.items.forEach(([fullPath, title], index) => {
      const card = existing.get(fullPath) || createCard(fullPath, title);
      const image = card.querySelector('img');
      const meta = card.querySelector('.product__meta');
      const heading = card.querySelector('h3');
      const number = String(index + 1).padStart(2, '0');

      card.dataset.kind = 'memorial';
      card.dataset.sub = group.id;
      card.dataset.order = String(globalOrder++);
      image.src = thumbnailPath(fullPath);
      image.dataset.full = fullPath;
      image.alt = `${group.label} ${title.replace(/[«»]/g, '')}`;
      meta.textContent = `${group.label} · ${group.code}-${number}`;
      heading.textContent = title;
      grid.append(card);
    });
  });

  grid.querySelectorAll('.product[data-kind="complex"]').forEach(card => card.remove());
  complexItems.forEach(([fullPath, title], index) => {
    const card = createCard(fullPath, title, 'complex');
    const image = card.querySelector('img');
    const meta = card.querySelector('.product__meta');
    const number = String(index + 1).padStart(2, '0');

    card.dataset.sub = 'full';
    card.dataset.order = String(index);
    image.alt = `меморіальний комплекс ${title.replace(/[«»]/g, '')}`;
    meta.textContent = `меморіальний комплекс · K-${number}`;
    grid.append(card);
  });
})();

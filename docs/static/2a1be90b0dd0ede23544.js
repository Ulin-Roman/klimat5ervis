(() => {
  'use strict';

  const card = document.querySelector('#main-content [data-ks-product-card].ks-pdp-has-buy-layout');
  const summary = card?.querySelector('.ks-pdp-summary');
  if (!summary || summary.querySelector('.ks-pdp-area-options')) return;

  // The ids and area labels below are verified against the matching storefront product pages.
  const verifiedSeries = [
    {
      name: 'Ballu Olympio Edge',
      title: /Ballu\s+BSO-(?:07|09|12|18|24)HN8_22Y\s+Olympio Edge\s*$/i,
      products: [
        ['7713', '15–20 м²'],
        ['7714', '25–30 м²'],
        ['7715', 'до 35 м²'],
        ['7716', '50–60 м²'],
        ['7717', '70–80 м²'],
      ],
    },
    {
      name: 'Dahatsu Onyx DC Inverter',
      title: /Dahatsu\s+DH-(?:07|09|12|18|24)\s+I\s+Onyx DC Inverter\s*$/i,
      products: [
        ['7175', '15–20 м²'],
        ['7176', '25–30 м²'],
        ['7177', '35–40 м²'],
        ['7178', '50–60 м²'],
        ['7179', '70–80 м²'],
      ],
    },
  ];

  const id = card.dataset.ksProductCard;
  const title = card.querySelector('.product-card__name--desktop')?.textContent.trim() || '';
  const series = verifiedSeries.find((entry) =>
    entry.title.test(title) && entry.products.some(([productId]) => productId === id)
  );
  const facts = [...summary.querySelectorAll('.ks-pdp-summary__facts > div')];
  const explicitArea = facts.find((fact) => /площадь/i.test(fact.querySelector('dt')?.textContent || ''));
  const combinedArea = facts.find((fact) => /(?:btu|охлаждающая способность)/i.test(fact.querySelector('dt')?.textContent || ''));
  const rawArea = explicitArea?.querySelector('dd')?.textContent.trim()
    || combinedArea?.querySelector('dd')?.textContent.trim()
    || '';
  const area = rawArea.match(/(?:до\s+)?\d+(?:[.,]\d+)?(?:\s*[-–—]\s*\d+(?:[.,]\d+)?)?\s*(?:м\s*[²2]|м\.?\s*кв\.?)/iu)?.[0]
    .replace(/\s*[-–—]\s*/g, '–')
    .replace(/\s*(?:м\s*[²2]|м\.?\s*кв\.?)$/iu, ' м²');

  if (!series && !area) return;

  const block = document.createElement(series ? 'nav' : 'div');
  block.className = 'ks-pdp-area-options';
  if (series) block.setAttribute('aria-label', 'Модели серии по рекомендуемой площади');

  const label = document.createElement('p');
  label.className = 'ks-pdp-area-label';
  label.textContent = 'Рекомендуемая площадь';

  const row = document.createElement('div');
  row.className = 'ks-pdp-area-values';

  for (const [productId, squareMeters] of series?.products || [[id, area]]) {
    const isLink = Boolean(series && productId !== id);
    const choice = document.createElement(isLink ? 'a' : 'span');
    choice.className = 'ks-pdp-area-choice';
    choice.textContent = productId === id && area ? area : squareMeters;
    if (isLink) {
      choice.href = `/klimat5ervis/category/nastennye-split-sistemy/${productId}/`;
      choice.setAttribute('aria-label', `${series.name}, ${squareMeters}`);
    } else if (series) {
      choice.setAttribute('aria-current', 'page');
    }
    row.append(choice);
  }

  block.append(label, row);
  const heading = summary.querySelector('h2');
  if (heading) heading.before(block);
  else summary.prepend(block);
  if (explicitArea && area) explicitArea.setAttribute('data-ks-area-displayed', '');
})();

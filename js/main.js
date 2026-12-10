const data = portfolioData;
const personalProjectGrid = document.getElementById('personal-project-grid');
const teamProjectGrid = document.getElementById('team-project-grid');
const skillsGrid = document.getElementById('skills-grid');
const contactLinks = document.getElementById('contact-links');

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function link(label, url) {
  const a = el('a', '', label);
  a.href = url;
  if (/^https?:\/\//i.test(url)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  return a;
}
for (const project of data.projects) {
  const card = el(project.page ? 'a' : 'article', 'project-card' + (project.page ? ' project-card-link' : ''));
  if (project.page) card.href = project.page;
  const media = el('div', 'project-image');
  if (project.image) {
    const img = document.createElement('img');
    img.src = project.image;
    img.alt = `${project.title} 대표 이미지`;
    img.loading = 'lazy';
    media.append(img);
  } else media.textContent = project.title;
  const body = el('div', 'project-content');
  body.append(el('div', 'project-meta', project.category), el('h3', '', project.title), el('p', '', project.description));
  const tags = el('div', 'tag-list');
  for (const tag of project.tags) tags.append(el('span', 'tag', tag));
  body.append(tags);
  const links = el('div', 'project-links');
  if (project.page) links.append(el('span', 'project-detail-cta', '상세 보기 →'));
  else {
    if (project.github) links.append(link('GitHub ↗', project.github));
    if (project.demo) links.append(link('플레이 / 영상 ↗', project.demo));
  }
  body.append(links);
  card.append(media, body);
  const container = project.group === 'team' ? teamProjectGrid : personalProjectGrid;
  container.append(card);
}
for (const skill of data.skills) {
  const card = el('details', 'skill-box');
  const heading = el('summary', 'skill-summary');
  const headingText = el('span', 'skill-heading');
  headingText.append(el('span', 'skill-icon', skill.icon), el('span', 'skill-title', skill.title));
  heading.append(headingText, el('span', 'skill-chevron', '⌄'));
  card.append(heading);
  card.append(el('p', 'skill-subtitle', skill.detail));
  const content = el('div', 'skill-detail');
  const list = el('ul', 'skill-list');
  for (const point of skill.points) list.append(el('li', '', point));
  content.append(list);
  card.append(content);
  skillsGrid.append(card);
}
// Contact: each item is a single accessible, clickable card.
const contactItems = [
  { label: 'EMAIL', value: data.email, href: data.email ? `mailto:${data.email}` : '', icon: '✉' },
  { label: '전화번호', value: data.phone, href: data.phone ? `tel:${data.phone.replace(/[^+\d]/g, '')}` : '', icon: '☎' },
  { label: 'GITHUB', value: data.github ? data.github.replace(/^https?:\/\//i, '') : '', href: data.github, icon: '⌘' }
];
for (const item of contactItems) {
  if (!item.value) continue;
  const card = link(item.value, item.href);
  card.className = 'contact-card';
  card.textContent = '';
  card.append(el('span', 'contact-card-icon', item.icon));
  const info = el('span', 'contact-card-info');
  info.append(el('span', 'contact-card-label', item.label), el('span', 'contact-card-value', item.value));
  card.append(info, el('span', 'contact-card-arrow', '↗'));
  contactLinks.append(card);
}
document.getElementById('footer-name').textContent = `${data.name} · Portfolio`;

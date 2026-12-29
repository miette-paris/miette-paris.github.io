// Language menu, and the old ?lang=xx links. The pages themselves are static, one per language.
const select = document.getElementById('lang');
select?.addEventListener('change', () => { location.href = select.value; });
if (location.pathname === '/') {
  const known = [...select.options].map((o) => o.lang);
  const asked = new URLSearchParams(location.search).get('lang');
  const wanted = asked ?? (navigator.languages ?? [navigator.language]).map((l) => l.slice(0, 2).toLowerCase()).find((l) => known.includes(l));
  if (wanted && wanted !== 'en' && known.includes(wanted)) location.replace(`/${wanted}/`);
}

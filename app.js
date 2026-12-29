const NEW_SITE = 'https://contributors.top';
// The dot can be percent-encoded in a badge's address. "contributors.top" does not match.
const OLD_NAME = /contributor(\.|%2e)top/gi;
const byId = (id) => document.getElementById(id);

// An old link, e.g. the one behind a badge, leads to the same page of the new site.
const { pathname, search, hash } = location;
if (pathname !== '/') {
  const go = byId('go');
  go.href = NEW_SITE + pathname + search + hash;
  go.textContent = 'Open this page on contributors.top';
}

const update = () => {
  const old = byId('old').value;
  const count = (old.match(OLD_NAME) ?? []).length;
  byId('new').value = old.replace(OLD_NAME, 'contributors$1top');
  byId('result').hidden = count === 0;
  byId('status').textContent =
    old.trim() === '' ? '' : count === 0 ? 'No contributor.top address in this text.' : `Replaced in ${count} ${count === 1 ? 'place' : 'places'}.`;
};
byId('old').addEventListener('input', update);
update(); // the browser may have kept the text over a reload

byId('copy').addEventListener('click', async () => {
  const field = byId('new');
  try {
    await navigator.clipboard.writeText(field.value);
    byId('status').textContent = 'Copied.';
  } catch {
    field.select(); // no clipboard access: ready for Ctrl+C
  }
});

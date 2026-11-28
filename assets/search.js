const field = document.querySelector('.journal-search input');
const status = document.querySelector('#search-status');
const results = document.querySelector('#search-results');
const query = new URLSearchParams(location.search).get('q')?.trim() ?? '';

const normalize = (text) => text.toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

function resultItem(post) {
    const item = document.createElement('li');
    const category = document.createElement('p');
    const heading = document.createElement('h2');
    const link = document.createElement('a');
    const description = document.createElement('p');

    category.className = 'meta';
    category.textContent = post.category;
    link.href = post.url;
    link.textContent = post.title;
    heading.append(link);
    description.textContent = post.description;
    item.append(category, heading, description);
    return item;
}

async function search(terms) {
    status.textContent = 'Searching the journal…';
    try {
        const response = await fetch('/search-index.json');
        if (!response.ok) throw new Error('Search index unavailable');
        const posts = await response.json();
        const matches = posts.map((post) => {
            const title = normalize(post.title);
            const summary = normalize(`${post.category} ${post.description} ${post.app}`);
            const body = normalize(post.body);
            const scores = terms.map((term) => (
                title.includes(term) ? 3 : summary.includes(term) ? 2 : body.includes(term) ? 1 : 0
            ));
            return { post, score: scores.includes(0) ? 0 : scores.reduce((sum, score) => sum + score, 0) };
        }).filter(({ score }) => score > 0).sort((a, b) => b.score - a.score);

        const label = matches.length === 1 ? 'result' : 'results';
        status.textContent = matches.length
            ? `${matches.length} ${label} for “${query}”`
            : `No results for “${query}”. Try another title, topic, or app name.`;
        results.replaceChildren(...matches.map(({ post }) => resultItem(post)));
    } catch {
        status.textContent = 'Search is unavailable. Try again or browse the archive.';
    }
}

field.value = query;
const terms = normalize(query).split(' ').filter(Boolean);
if (terms.length) {
    search(terms);
} else {
    status.textContent = 'Enter a title, topic, or app name.';
}

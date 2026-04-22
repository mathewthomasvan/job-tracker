let jobs = [];

fetch("https://jobtracker-backend-three.vercel.app/jobs")
  .then(res => res.json())
  .then(data => {
    jobs = data;
    renderJobs();
  })
  .catch(err => {
    console.error("Failed to load jobs from backend:", err);
  });

const jobListEl = document.getElementById('jobList');
const excludedListEl = document.getElementById('excludedList');

const categoryFilterEl = document.getElementById('categoryFilter');
const tierFilterEl = document.getElementById('tierFilter');
const statusFilterEl = document.getElementById('statusFilter');

function isNew(postingDate) {
  const posted = new Date(postingDate);
  const now = new Date();
  const diffDays = (now - posted) / (1000 * 60 * 60 * 24);
  return diffDays <= 7;
}

function isClosingSoon(closingDate) {
  if (!closingDate) return false;
  const closing = new Date(closingDate);
  const now = new Date();
  const diffDays = (closing - now) / (1000 * 60 * 60 * 24);
  return diffDays >= 0 && diffDays <= 7;
}

function renderJobs() {
  jobListEl.innerHTML = '';

  const category = categoryFilterEl.value;
  const tier = tierFilterEl.value;
  const status = statusFilterEl.value;

  const filtered = jobs.filter(job => {
    if (job.status !== 'active') return false;

    if (category !== 'all' && job.category !== category) return false;
    if (tier !== 'all' && String(job.tier) !== tier) return false;

    if (status === 'new' && !isNew(job.postingDate)) return false;
    if (status === 'closing' && !isClosingSoon(job.closingDate)) return false;

    return true;
  });

  filtered.forEach(job => {
    const card = document.createElement('div');
    card.className = 'job-card';

    const title = document.createElement('h3');
    title.textContent = job.title;
    card.appendChild(title);

    const meta = document.createElement('div');
    meta.className = 'job-meta';
    meta.textContent = `${job.company} • ${job.location}`;
    card.appendChild(meta);

    const badges = document.createElement('div');

    const tierBadge = document.createElement('span');
    tierBadge.className = `badge badge-tier${job.tier}`;
    tierBadge.textContent = `Tier ${job.tier}`;
    badges.appendChild(tierBadge);

    if (isNew(job.postingDate)) {
      const newBadge = document.createElement('span');
      newBadge.className = 'badge badge-new';
      newBadge.textContent = 'New';
      badges.appendChild(newBadge);
    }

    if (isClosingSoon(job.closingDate)) {
      const closingBadge = document.createElement('span');
      closingBadge.className = 'badge badge-closing';
      closingBadge.textContent = 'Closing soon';
      badges.appendChild(closingBadge);
    }

    card.appendChild(badges);

    const why = document.createElement('p');
    why.textContent = job.whyFit;
    card.appendChild(why);

    if (job.redFlags && job.redFlags.length > 0) {
      const rf = document.createElement('p');
      rf.style.color = '#b71c1c';
      rf.textContent = `Red flags: ${job.redFlags.join(', ')}`;
      card.appendChild(rf);
    }

    const actions = document.createElement('div');
    actions.className = 'job-actions';
    const link = document.createElement('a');
    link.href = job.link;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'View posting';
    actions.appendChild(link);
    card.appendChild(actions);

    jobListEl.appendChild(card);
  });
}

function renderExcluded() {
  if (!excludedJobs) return;
  excludedListEl.innerHTML = '';
  excludedJobs.forEach(job => {
    const li = document.createElement('li');
    li.textContent = `${job.title} at ${job.company} — excluded because: ${job.reason}`;
    excludedListEl.appendChild(li);
  });
}

categoryFilterEl.addEventListener('change', renderJobs);
tierFilterEl.addEventListener('change', renderJobs);
statusFilterEl.addEventListener('change', renderJobs);

renderJobs();
renderExcluded();

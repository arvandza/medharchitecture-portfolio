for (const form of document.querySelectorAll('form[data-medh-enquiry]')) {
  form.hidden = false;
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const email = String(data.get('email') ?? '').trim();
    const phone = String(data.get('telepon') ?? '').trim();
    const topic = data.get('topik') ?? form.dataset.topic;
    const message = [
      'Halo MedhArchitecture, saya ingin mendiskusikan proyek.',
      `Nama: ${data.get('nama')}`,
      email && `Email: ${email}`,
      phone && `Telepon: ${phone}`,
      topic && `Topik: ${topic}`,
      `Pesan: ${data.get('pesan')}`,
    ].filter(Boolean).join('\n');

    const url = new URL(form.action);
    url.searchParams.set('text', message);
    window.open(url.href, '_blank', 'noopener,noreferrer');
  });
}

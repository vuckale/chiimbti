const resultCard = (() => {
  const { CHARS, TYPES } = characterData;
  const portraitRoot = new URL('../assets/portraits/', document.currentScript.src);
  const weeding = { title: '草むしり検定証', label: 'Weeding certificate', color: '#b7d893', icon: 'weed' };
  const cards = {
    chiikawa: { ...weeding, stamp: '5級' },
    hachiware: { ...weeding, stamp: '5級' },
    usagi: { ...weeding, stamp: '2級' },
    kurimanju: { title: '飲酒免許証', label: 'Alcohol license', stamp: '合格', color: '#efc473', icon: 'mug' },
    shisa: { title: 'スーパーアルバイター', label: 'Super Part-Timer', stamp: '合格', color: '#f3a681', icon: 'ramen' },
    // The following are fan designs, not in-story qualifications.
    rakko: { title: '討伐ランキング', label: 'Top-ranked hunter', stamp: '1位', color: '#94c8df', icon: 'trophy', fan: true },
    furuhonya: { title: '古本屋さん', label: 'Bookseller', stamp: '古本', color: '#d3b0dc', icon: 'book', fan: true },
    momonga: { title: 'かわいさ自慢', label: 'Cuteness club', stamp: '推し', color: '#f4b4ce', icon: 'star', fan: true }
  };

  // Small vector emblems stay printable even on devices without emoji fonts.
  const emblems = {
    weed: ['#94c87e', 'M-33 21L-45 -13L-13 0L-3 -26L12 0L43 -17L33 21Q0 27 -33 21Z'],
    mug: ['#ffd374', 'M-27 -12H15V26H-27Z M15 -6H30Q40 13 15 16 M-14 0V15 M1 0V15'],
    ramen: ['#f89775', 'M-39 -4H39Q30 25 0 25T-39 -4Z M-15 -13Q-24 -19 -15 -26 M0 -13Q-9 -19 0 -26 M15 -13Q6 -19 15 -26'],
    trophy: ['#ffda67', 'M-21 -23H21Q21 8 0 12Q-21 8 -21 -23Z M-21 -17H-34Q-32 0 -17 1 M21 -17H34Q32 0 17 1 M0 12V24 M-15 24H15'],
    book: ['#ddaedb', 'M0 -14Q-15 -25 -33 -20V19Q-15 14 0 25Q15 14 33 19V-20Q15 -25 0 -14V25'],
    star: ['#ffdc75', 'M0 -30L10 -10L31 -7L16 8L20 29L0 19L-20 29L-16 8L-31 -7L-10 -10Z']
  };

  function emblem(ctx, key) {
    const [color, outline] = emblems[key];
    ctx.save();
    ctx.translate(315, 41);
    ctx.lineJoin = ctx.lineCap = 'round';
    ctx.fillStyle = color;
    const path = new Path2D(outline);
    ctx.fill(path);
    ctx.stroke(path);
    if (key === 'mug') {
      ctx.fillStyle = '#fff';
      const foam = new Path2D('M-28 -8Q-37 -25 -18 -23Q-6 -33 5 -24Q22 -28 17 -8Z');
      ctx.fill(foam);
      ctx.stroke(foam);
    }
    ctx.restore();
  }

  function issueDate(completedAt) {
    if (!completedAt) return '';
    const date = new Date(completedAt);
    return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
      .map(value => String(value).padStart(2, '0')).join('.');
  }

  // Draw the preview and share the same pixels. The CSS tilt stays off the PNG.
  function draw(canvas, type, portrait, name, date) {
    const { char, nick } = TYPES[type];
    const character = CHARS[char];
    const card = cards[char];
    const ja = i18n.getLanguage() === 'ja';
    const label = ja ? (card.fan ? 'ファンカード' : 'MBTI診断結果') : card.label + (card.fan ? ' · Fan card' : '');
    const nickname = i18n.translate(nick);
    const match = i18n.translate(character.name);
    const ink = '#412e2a';
    const red = '#b83b32';
    const ctx = canvas.getContext('2d');
    ctx.setTransform(canvas.width / 1000, 0, 0, canvas.height / 610, 0, 0);
    ctx.clearRect(0, 0, 1000, 610);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 5;

    function box(x, y, w, h, radius, fill) {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, radius);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.stroke();
    }
    function text(value, x, y, size, width, color = ink) {
      ctx.font = `bold ${size}px "Zen Maru Gothic", "Yu Gothic", system-ui, sans-serif`;
      ctx.fillStyle = color;
      ctx.fillText(value, x, y, width);
    }

    canvas.closest('.cert-stage').style.setProperty('--card-edge', card.color);
    canvas.setAttribute('aria-label', [card.title, label, card.stamp, name, type, nickname, match, date].filter(Boolean).join(' · '));
    box(3, 3, 994, 604, 56, card.color);
    box(26, 26, 948, 558, 34, '#fffbef');
    ctx.stroke(new Path2D('M604 26V584 M26 232H604 M26 488H604'));
    emblem(ctx, card.icon);
    text(card.title, 315, 121, 62, 532);
    text(label.toUpperCase(), 315, 189, 31, 522);

    text(type, 297, name ? 312 : 328, name ? 110 : 122, 458);
    text(nickname, 297, name ? 388 : 432, 40, 440);
    if (name) text(name, 285, 449, 44, 454);
    text('Chii × MBTI', date ? 164 : 305, 535, 32, 242);
    if (date) text(date, 421, 535, 32, 235);

    box(638, 63, 302, 388, 16, '#fff');
    if (portrait.naturalWidth) {
      // The source has a Japanese caption below the illustration.
      ctx.drawImage(portrait, 0, 0, 90, 116, 650, 78, 278, 358);
    } else {
      text(character.kana, 789, 257, 150, 265);
    }
    text(match, 789, 510, 48, 337);

    ctx.save();
    ctx.translate(581, 431);
    ctx.rotate(-0.25);
    ctx.strokeStyle = red;
    box(-65, -65, 130, 130, 65, '#fff8ec');
    ctx.lineWidth = 3;
    box(-55, -55, 110, 110, 55, '#fff8ec');
    text(card.stamp, 0, 0, 48, 96, red);
    ctx.restore();
  }

  function download(file) {
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.download = file.name;
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  function mount(root, type, completedAt) {
    const canvas = root.querySelector('.certificate canvas');
    const tools = root.querySelector('.cert-tools');
    const input = tools.querySelector('input');
    const status = tools.querySelector('.status');
    const buttons = tools.querySelectorAll('button');
    const portrait = new Image();
    const date = issueDate(completedAt);
    function message(value) {
      status.textContent = value;
      i18n.localize(status);
    }
    function paint() {
      draw(canvas, type, portrait, input.value.trim(), date);
    }
    function ready() {
      paint();
      buttons.forEach(button => button.disabled = false);
    }
    portrait.onload = portrait.onerror = ready;
    buttons.forEach(button => button.disabled = true);
    portrait.src = new URL(TYPES[type].char + '.png', portraitRoot).href;
    paint();
    document.fonts.ready.then(paint);
    input.addEventListener('input', () => {
      status.textContent = '';
      paint();
    });
    canvas.addEventListener('languagechange', paint);

    tools.addEventListener('click', async event => {
      const action = event.target.closest('button')?.dataset.cardAction;
      if (!action) return;
      status.textContent = '';
      try {
        const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
        if (!blob) throw new Error('PNG encoding failed');
        const file = new File([blob], `chii-${type}.png`, { type: blob.type });
        if (action === 'save') return download(file);
        if (navigator.share && navigator.canShare?.({ files: [file] })) {
          await navigator.share({ files: [file] });
          return;
        }
        if (navigator.clipboard?.write && window.ClipboardItem) {
          try {
            await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
            message('Card copied. Paste it into a message.');
            return;
          } catch {
            // Browsers can expose the clipboard API while denying image writes.
          }
        }
        download(file);
        message('Card downloaded. Attach the PNG to your message.');
      } catch (error) {
        if (error.name !== 'AbortError') message(action === 'share' ? 'Sharing failed. Try Save PNG.' :
          'Could not save this image. Try opening the site over HTTPS.');
      }
    });
  }

  function refresh() {
    document.querySelectorAll('.certificate canvas').forEach(canvas =>
      canvas.dispatchEvent(new Event('languagechange')));
  }
  return { mount, refresh };
})();

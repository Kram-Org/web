const dialog = document.querySelector('dialog');
const tools = document.querySelector('#wallet-tools');

function showQR(symbol, address) {
  const frame = dialog.querySelector('.qr-image');
  const image = new Image();
  image.alt = `QR code for the ${symbol} address below`;
  image.addEventListener('error', () => {
    image.replaceWith('QR code unavailable. Use the address below.');
  });
  image.src = `assets/${symbol.toLowerCase()}.png`;
  frame.replaceChildren(image);
  dialog.querySelector('h2').textContent = `${symbol} address`;
  dialog.querySelector('code').textContent = address;
  dialog.showModal();
}

for (const row of document.querySelectorAll('.wallets li')) {
  const symbol = row.querySelector('small').textContent;
  const address = row.querySelector('code');
  row.append(tools.content.cloneNode(true));
  const copy = row.querySelector('.copy');
  const label = copy.querySelector('span');
  const status = row.querySelector('output');
  const qr = row.querySelector('.qr');
  copy.setAttribute('aria-label', `Copy ${symbol} address`);
  qr.setAttribute('aria-label', `Show ${symbol} QR code`);
  qr.title = `Show ${symbol} QR code`;
  qr.addEventListener('click', () => showQR(symbol, address.textContent));

  let reset;
  copy.addEventListener('click', async () => {
    if (copy.hasAttribute('aria-busy')) return;
    clearTimeout(reset);
    copy.classList.remove('done');
    copy.setAttribute('aria-busy', 'true');
    label.textContent = 'Copying';
    status.textContent = '';
    status.classList.remove('manual');
    try {
      await navigator.clipboard.writeText(address.textContent);
      label.textContent = 'Copied';
      copy.classList.add('done');
      status.textContent = `${symbol} address copied.`;
      reset = setTimeout(() => {
        label.textContent = 'Copy';
        copy.classList.remove('done');
        status.textContent = '';
      }, 2400);
    } catch {
      // Clipboard access can be unavailable on local files or plain HTTP.
      label.textContent = 'Copy';
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.classList.add('manual');
      status.textContent = `Copy the selected ${symbol} address manually.`;
    } finally {
      copy.removeAttribute('aria-busy');
    }
  });
}

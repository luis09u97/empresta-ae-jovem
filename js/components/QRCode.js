const hashCode = (value) => [...value].reduce((hash, char) => ((hash << 5) - hash + char.charCodeAt(0)) | 0, 0);

export const QRCode = (value, size = 'sm') => {
  const seed = Math.abs(hashCode(value));
  const cells = Array.from({ length: 81 }, (_, index) => {
    const row = Math.floor(index / 9);
    const column = index % 9;
    const finder = ((row < 3 && column < 3) || (row < 3 && column > 5) || (row > 5 && column < 3));
    const active = finder || ((seed >> (index % 24)) & 1) === 1;
    return `<i class="${active ? 'is-active' : ''}"></i>`;
  }).join('');
  return `<span class="qr-code qr-code--${size}" role="img" aria-label="QR Code simulado do equipamento ${value}">${cells}</span>`;
};

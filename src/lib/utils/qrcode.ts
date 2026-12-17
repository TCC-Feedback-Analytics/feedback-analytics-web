import QRCode from 'qrcode';

/**
 * Imagem PNG do QR Code (data URL), gerada no navegador. Antes vinha do
 * api.qrserver.com, que recebia o endereço do formulário com o id da empresa;
 * aqui nenhum dado sai para terceiros (LGPD).
 */
export function buildQrCodeDataUrl(data: string, size = 300): Promise<string> {
  return QRCode.toDataURL(data, { width: size, margin: 2 });
}

/**
 * Baixa a imagem do QR Code com o nome `<prefix>-<name>.png`. O link aponta direto
 * para a data URL: um `fetch` nela é bloqueado pelo `connect-src` do CSP (vercel.json).
 */
export function downloadQrCode(dataUrl: string, prefix: string, name: string): void {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `${prefix}-${name.toLowerCase().replace(/\s+/g, '-')}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

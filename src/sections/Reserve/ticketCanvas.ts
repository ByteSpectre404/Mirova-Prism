import { BRAND, FINISHES, MODELS } from '../../content/brand';
import { formatLkr, getPriceLkr } from '../../lib/pricing';
import type { ReservationRecord } from '../../lib/reservation';

export function downloadTicketPng(record: ReservationRecord): void {
  const width = 1080;
  const height = 620;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const modelName = MODELS[record.model].name;
  const finishName = FINISHES.find((f) => f.id === record.finish)?.name ?? record.finish;
  const priceLabel = formatLkr(getPriceLkr(record.model, record.storage));

  ctx.fillStyle = '#14181C';
  ctx.fillRect(0, 0, width, height);

  const foil = ctx.createLinearGradient(0, 0, 0, height);
  foil.addColorStop(0, '#6C4CF1');
  foil.addColorStop(0.25, '#19C3D6');
  foil.addColorStop(0.5, '#B7E34A');
  foil.addColorStop(0.75, '#FFB23E');
  foil.addColorStop(1, '#E8458B');
  ctx.fillStyle = foil;
  ctx.fillRect(0, 0, 18, height);

  ctx.strokeStyle = '#38414B';
  ctx.lineWidth = 2;
  ctx.strokeRect(42, 42, width - 84, height - 84);

  ctx.fillStyle = '#E6E9EC';
  ctx.font = '600 28px "Familjen Grotesk", sans-serif';
  ctx.fillText(`${BRAND.company} ${BRAND.series}`, 76, 108);

  ctx.fillStyle = '#AEB7C0';
  ctx.font = '500 22px "Familjen Grotesk", sans-serif';
  ctx.fillText(`Launch allocation · ${BRAND.launchDateShort}`, 76, 144);

  ctx.fillStyle = '#E6E9EC';
  ctx.font = '700 62px "Familjen Grotesk", sans-serif';
  ctx.fillText(record.reservationNumber, 76, 250);

  ctx.strokeStyle = '#2F3842';
  ctx.beginPath();
  ctx.moveTo(76, 294);
  ctx.lineTo(width - 76, 294);
  ctx.stroke();

  ctx.fillStyle = '#AEB7C0';
  ctx.font = '500 20px "Familjen Grotesk", sans-serif';
  ctx.fillText('Holder', 76, 352);
  ctx.fillText('Configuration', 420, 352);
  ctx.fillText('Region', 76, 464);
  ctx.fillText('Launch price', 420, 464);

  ctx.fillStyle = '#E6E9EC';
  ctx.font = '600 28px "Familjen Grotesk", sans-serif';
  ctx.fillText(record.name, 76, 392);
  ctx.fillText(`${modelName} · ${finishName} · ${record.storage}`, 420, 392);
  ctx.fillText(record.country, 76, 504);
  ctx.fillText(priceLabel, 420, 504);

  const link = document.createElement('a');
  link.download = `${record.reservationNumber.toLowerCase()}-mirova-prism.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

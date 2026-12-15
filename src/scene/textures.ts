import * as THREE from 'three';

function finalizeColorTexture(canvas: HTMLCanvasElement, maxAniso: number): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, maxAniso || 4);
  tex.needsUpdate = true;
  return tex;
}

export function createHardwoodTableTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#362115';
  ctx.fillRect(0, 0, 1024, 1024);

  const plankHeight = 128;
  for (let p = 0; p < 8; p++) {
    const y0 = p * plankHeight;
    const toneShift = (p % 3 - 1) * 8;
    const r = 56 + toneShift;
    const g = 33 + Math.floor(toneShift * 0.6);
    const b = 20 + Math.floor(toneShift * 0.4);
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(0, y0, 1024, plankHeight - 2);

    for (let i = 0; i < 160; i++) {
      const gy = y0 + Math.random() * (plankHeight - 4);
      const alpha = 0.04 + Math.random() * 0.09;
      ctx.strokeStyle =
        i % 2 === 0 ? `rgba(18, 9, 4, ${alpha})` : `rgba(118, 76, 44, ${alpha * 0.7})`;
      ctx.lineWidth = 0.8 + Math.random() * 2.2;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      const wave = (Math.random() - 0.5) * 10;
      ctx.bezierCurveTo(340, gy + wave, 680, gy - wave, 1024, gy + (Math.random() - 0.5) * 6);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(14, 7, 3, 0.75)';
    ctx.fillRect(0, y0 + plankHeight - 2, 1024, 2);
  }

  const tex = finalizeColorTexture(canvas, maxAniso);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

export function createCrateWoodTexture(maxAniso: number, baseHex = '#6d472b'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 280; i++) {
    const y = Math.random() * 512;
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(32, 18, 8, 0.2)' : 'rgba(165, 118, 72, 0.14)';
    ctx.lineWidth = 0.8 + Math.random() * 2.2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + (Math.random() - 0.5) * 14, 340, y + (Math.random() - 0.5) * 14, 512, y);
    ctx.stroke();
  }

  // Plank grooves
  for (let k = 1; k < 4; k++) {
    ctx.fillStyle = 'rgba(26, 14, 6, 0.42)';
    ctx.fillRect(0, k * 128 - 2, 512, 3);
  }

  ctx.strokeStyle = 'rgba(28, 15, 6, 0.4)';
  ctx.lineWidth = 5;
  ctx.strokeRect(2, 2, 508, 508);

  return finalizeColorTexture(canvas, maxAniso);
}

export function createLinenPackingTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#4f3823';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 512; i += 4) {
    ctx.fillStyle = i % 8 === 0 ? 'rgba(225, 198, 150, 0.06)' : 'rgba(24, 15, 7, 0.08)';
    ctx.fillRect(i, 0, 2, 512);
    ctx.fillRect(0, i, 512, 2);
  }

  // Subtle woven shadow vignette around interior perimeter
  const grad = ctx.createRadialGradient(256, 256, 120, 256, 256, 340);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(16, 10, 4, 0.42)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  return finalizeColorTexture(canvas, maxAniso);
}

export function createPaperEdgeTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#efe3c8';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 5) {
    ctx.fillStyle = y % 10 === 0 ? 'rgba(120, 92, 52, 0.25)' : 'rgba(255, 250, 238, 0.35)';
    ctx.fillRect(0, y, 256, 2);
  }
  return finalizeColorTexture(canvas, maxAniso);
}

export function createBoxLidLabelTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#6c462a';
  ctx.fillRect(0, 0, 1024, 640);
  for (let i = 0; i < 220; i++) {
    const y = Math.random() * 640;
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(35, 19, 9, 0.18)' : 'rgba(160, 112, 68, 0.12)';
    ctx.lineWidth = 1 + Math.random() * 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y + (Math.random() - 0.5) * 8);
    ctx.stroke();
  }

  ctx.save();
  ctx.translate(512, 320);
  ctx.rotate(-0.015);
  ctx.fillStyle = '#efe5d0';
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 18;
  ctx.fillRect(-380, -210, 760, 420);
  ctx.shadowBlur = 0;

  ctx.strokeStyle = '#785630';
  ctx.lineWidth = 3;
  ctx.strokeRect(-362, -192, 724, 384);
  ctx.strokeStyle = '#9e7b49';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(-354, -184, 708, 368);

  ctx.fillStyle = '#8b2635';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PARAMARIBO  →  AZERBAIJAN', 0, -124);

  ctx.strokeStyle = 'rgba(120, 86, 48, 0.45)';
  ctx.beginPath();
  ctx.moveTo(-250, -96);
  ctx.lineTo(250, -96);
  ctx.stroke();

  ctx.fillStyle = '#1d1610';
  ctx.font = '700 50px "Playfair Display", Georgia, serif';
  ctx.fillText('SURINAME: THE UNBOXING', 0, -24);

  ctx.fillStyle = '#2f5d42';
  ctx.font = 'italic 600 28px "Playfair Display", Georgia, serif';
  ctx.fillText('Bir qutu. Bir ölkə. Min mədəniyyət.', 0, 30);

  ctx.fillStyle = '#5c4b37';
  ctx.font = '500 17px "JetBrains Mono", monospace';
  ctx.fillText('PARCEL NO. SR-1975-AZ  ·  KÜTLƏ: 10 MƏDƏNİ İRS', 0, 96);
  ctx.fillText('TƏDQİQAT ARXİVİ  ·  MULTİKULTURALİZM', 0, 128);

  ctx.save();
  ctx.translate(256, -122);
  ctx.rotate(0.08);
  ctx.fillStyle = '#2f5d42';
  ctx.fillRect(-44, -52, 88, 104);
  ctx.strokeStyle = '#f5efe2';
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 3]);
  ctx.strokeRect(-42, -50, 84, 100);
  ctx.setLineDash([]);
  ctx.fillStyle = '#f5efe2';
  ctx.font = '700 12px sans-serif';
  ctx.fillText('SURINAME', 0, -26);
  ctx.fillStyle = '#e5b84b';
  ctx.font = '700 26px serif';
  ctx.fillText('★', 0, 8);
  ctx.fillStyle = '#f5efe2';
  ctx.font = '600 11px monospace';
  ctx.fillText('175c POST', 0, 34);
  ctx.restore();

  ctx.save();
  ctx.translate(210, -88);
  ctx.strokeStyle = 'rgba(40, 32, 26, 0.52)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 42, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(40, 32, 26, 0.65)';
  ctx.font = '700 10px monospace';
  ctx.fillText('PARAMARIBO', 0, -8);
  ctx.fillText('AIRMAIL', 0, 12);
  ctx.restore();

  ctx.restore();

  return finalizeColorTexture(canvas, maxAniso);
}

export function createEngravedBottomMessageTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#2c1a0e';
  ctx.fillRect(0, 0, 1024, 640);
  for (let i = 0; i < 180; i++) {
    const y = Math.random() * 640;
    ctx.strokeStyle = 'rgba(18, 9, 4, 0.25)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  ctx.strokeStyle = '#d4aa53';
  ctx.lineWidth = 4;
  ctx.strokeRect(52, 52, 920, 536);
  ctx.strokeStyle = 'rgba(212, 170, 83, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(68, 68, 888, 504);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#e7c97f';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillText('SURINAME: THE UNBOXING  ·  GİZLİ YEKUN MESAJI', 512, 134);

  ctx.fillStyle = '#fbf0d8';
  ctx.font = 'italic 600 32px "Playfair Display", Georgia, serif';
  ctx.fillText('“Bir ölkəni anlamaq üçün onun yalnız bir mədəniyyətini deyil,', 512, 236);
  ctx.fillText('bütün mədəniyyətlərinin bir-biri ilə necə yaşadığını', 512, 290);
  ctx.fillText('anlamaq lazımdır.”', 512, 344);

  ctx.strokeStyle = 'rgba(231, 201, 127, 0.5)';
  ctx.beginPath();
  ctx.moveTo(312, 410);
  ctx.lineTo(712, 410);
  ctx.stroke();

  ctx.fillStyle = '#dfbe75';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Alagöz Məmmədova  ·  Mingəçevir Dövlət Universiteti', 512, 466);
  ctx.fillStyle = '#b99d66';
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Multikulturalizm Kursu Təqdimatı', 512, 504);

  return finalizeColorTexture(canvas, maxAniso);
}

export function createSurinameFlagTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 340;
  const ctx = canvas.getContext('2d')!;

  const h = canvas.height;
  const u = h / 10;
  ctx.fillStyle = '#377e3f';
  ctx.fillRect(0, 0, 512, u * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, u * 2, 512, u);
  ctx.fillStyle = '#b40a2d';
  ctx.fillRect(0, u * 3, 512, u * 4);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, u * 7, 512, u);
  ctx.fillStyle = '#377e3f';
  ctx.fillRect(0, u * 8, 512, u * 2);

  ctx.fillStyle = '#ecc81d';
  const cx = 256;
  const cy = 170;
  const outerR = 54;
  const innerR = 21;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();

  return finalizeColorTexture(canvas, maxAniso);
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  grad.addColorStop(0, 'rgba(6, 10, 7, 0.72)');
  grad.addColorStop(0.55, 'rgba(6, 10, 7, 0.34)');
  grad.addColorStop(1, 'rgba(6, 10, 7, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function createEnvelopeTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 360;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ede0c6';
  ctx.fillRect(0, 0, 512, 360);

  // Subtle airmail red/green border ticks
  for (let x = 12; x < 500; x += 28) {
    ctx.fillStyle = (x / 28) % 2 === 0 ? '#8b2635' : '#2f5d42';
    ctx.fillRect(x, 8, 16, 6);
    ctx.fillRect(x, 346, 16, 6);
  }

  ctx.strokeStyle = '#bfa882';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, 476, 324);

  ctx.fillStyle = '#3b2b1d';
  ctx.font = 'italic 600 24px Georgia, serif';
  ctx.fillText('Paramaribo → Mingəçevir', 46, 195);
  ctx.font = '18px Georgia, serif';
  ctx.fillText('Surinam Respublikasından məktub', 46, 232);

  // Postage stamps
  ctx.fillStyle = '#2f5d42';
  ctx.fillRect(408, 32, 68, 82);
  ctx.fillStyle = '#f5efe2';
  ctx.font = 'bold 11px sans-serif';
  ctx.fillText('SURINAME', 414, 52);
  ctx.fillStyle = '#ecc81d';
  ctx.font = '24px serif';
  ctx.fillText('★', 430, 84);

  // Cancellation waves
  ctx.strokeStyle = 'rgba(40,30,22,0.5)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(315, 52 + i * 11);
    ctx.bezierCurveTo(345, 44 + i * 11, 365, 60 + i * 11, 398, 52 + i * 11);
    ctx.stroke();
  }

  return finalizeColorTexture(canvas, maxAniso);
}

export function createLetterTextTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#f7efdc';
  ctx.fillRect(0, 0, 512, 680);

  ctx.strokeStyle = '#c8b38a';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, 464, 632);

  ctx.fillStyle = '#8b2635';
  ctx.font = 'italic 600 22px Georgia, serif';
  ctx.fillText('Salam, mən Surinamam.', 48, 86);

  ctx.fillStyle = '#3c2e20';
  for (let i = 0; i < 16; i++) {
    ctx.fillRect(48, 128 + i * 28, 390 - (i % 3) * 35, 3);
  }
  return finalizeColorTexture(canvas, maxAniso);
}

export function createBookCoverTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#194534';
  ctx.fillRect(0, 0, 512, 680);

  // Leather grain speckles
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.04)';
    ctx.fillRect(Math.random() * 512, Math.random() * 680, 2, 2);
  }

  ctx.strokeStyle = '#d4aa53';
  ctx.lineWidth = 10;
  ctx.strokeRect(26, 26, 460, 628);
  ctx.lineWidth = 2;
  ctx.strokeRect(42, 42, 428, 596);

  ctx.fillStyle = '#e8c878';
  ctx.textAlign = 'center';
  ctx.font = '700 44px Georgia, serif';
  ctx.fillText('SURİNAM', 256, 215);
  ctx.fillText('DİL', 256, 275);
  ctx.fillText('KİTABÇASI', 256, 335);

  ctx.font = '500 20px sans-serif';
  ctx.fillText('7 DİL · SÖZ VƏ MƏDƏNİYYƏT', 256, 435);
  return finalizeColorTexture(canvas, maxAniso);
}

export function createBanknoteTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 768, 384);
  grad.addColorStop(0, '#ebe3ca');
  grad.addColorStop(0.5, '#dfebd4');
  grad.addColorStop(1, '#e8d7b3');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 384);

  ctx.strokeStyle = 'rgba(47, 93, 66, 0.25)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 24; i++) {
    ctx.beginPath();
    ctx.ellipse(384, 192, 120 + i * 12, 40 + i * 6, 0.2, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.strokeStyle = '#2f5d42';
  ctx.lineWidth = 6;
  ctx.strokeRect(16, 16, 736, 352);

  ctx.fillStyle = '#1b4736';
  ctx.font = '700 28px Georgia, serif';
  ctx.fillText('CENTRALE BANK VAN SURINAME', 46, 72);

  ctx.fillStyle = '#8b2635';
  ctx.font = '700 66px Georgia, serif';
  ctx.fillText('SRD', 46, 165);

  ctx.fillStyle = '#c59b47';
  ctx.beginPath();
  ctx.arc(570, 175, 68, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2f5d42';
  ctx.font = '700 44px serif';
  ctx.textAlign = 'center';
  ctx.fillText('★', 570, 190);
  ctx.textAlign = 'left';

  ctx.fillStyle = 'rgba(139, 38, 53, 0.94)';
  ctx.fillRect(46, 265, 676, 58);
  ctx.fillStyle = '#fdf8ef';
  ctx.textAlign = 'center';
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('SUVERENİR — ÖDƏNİŞ VASİTƏSİ DEYİL', 384, 303);

  return finalizeColorTexture(canvas, maxAniso);
}

export function createDossierCoverTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#c9ad7c';
  ctx.fillRect(0, 0, 512, 680);
  ctx.strokeStyle = '#927549';
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, 476, 644);

  ctx.save();
  ctx.translate(260, 220);
  ctx.rotate(-0.14);
  ctx.strokeStyle = '#9e1c24';
  ctx.lineWidth = 8;
  ctx.strokeRect(-190, -56, 380, 112);
  ctx.fillStyle = '#9e1c24';
  ctx.textAlign = 'center';
  ctx.font = '700 44px "JetBrains Mono", monospace';
  ctx.fillText('MƏXFİ DOSYE', 0, 16);
  ctx.restore();

  ctx.fillStyle = '#2a1d11';
  ctx.textAlign = 'center';
  ctx.font = '700 24px Georgia, serif';
  ctx.fillText('Multikulturalizmin', 256, 385);
  ctx.fillText('görünməyən tərəfi', 256, 420);

  ctx.fillStyle = '#5b442d';
  ctx.font = '500 15px monospace';
  ctx.fillText('ARXİV SƏNƏDİ № 10 · TƏNQİDİ TƏHLİL', 256, 540);
  return finalizeColorTexture(canvas, maxAniso);
}

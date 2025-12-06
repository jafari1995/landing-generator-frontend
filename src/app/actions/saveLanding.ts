'use server';

import fs from 'fs/promises';
import path from 'path';

function sanitizeLandingName(name: string) {
  // Keep only letters, numbers, dash and underscore
  return name.replace(/[^a-zA-Z0-9-_]/g, '');
}

export async function saveLanding(landingName: string, html: string, css: string) {
  if (!landingName || !html || !css) {
    throw new Error('Missing data');
  }

  const sanitizedLandingName = sanitizeLandingName(landingName);

  const landingDir = path.join(process.cwd(), 'public', 'landings', sanitizedLandingName);

  await fs.mkdir(landingDir, { recursive: true });
  await fs.writeFile(path.join(landingDir, 'index.html'), html, 'utf8');
  await fs.writeFile(path.join(landingDir, 'styles.css'), css, 'utf8');

  return { message: 'Landing saved successfully', path: `/landings/${sanitizedLandingName}` };
}

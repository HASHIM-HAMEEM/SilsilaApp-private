/**
 * Upload the two provided Shajra PDFs to Cloud Storage and publish them to Firestore.
 *
 * Usage:
 *   GOOGLE_APPLICATION_CREDENTIALS=/path/to/key.json npx tsx scripts/publish-shajra-pdfs.ts
 */
import { randomUUID } from 'crypto';
import { basename } from 'path';
import { getStorage } from 'firebase-admin/storage';
import { getAdminApp, getAdminFirestore } from '../server/firebase-admin';
import { SHAJRA_SCAN_PDF_ID, SHAJRA_TEXT_PDF_ID } from '../lib/shajra-documents';

const SOURCE_FILES = [
  {
    id: SHAJRA_SCAN_PDF_ID,
    order: 1,
    localPath: '/Users/fin./Downloads/SHAJRA DAWOODI SAHAB.pdf',
    title: 'SHAJRA DAWOODI SAHAB',
    description:
      'Six-page high-resolution scanned Shajra PDF for Dawoodi Sahab. This is the original scanned reference document.',
  },
  {
    id: SHAJRA_TEXT_PDF_ID,
    order: 2,
    localPath: '/Users/fin./Downloads/Shajra_Tayyiba._Dawoodi.pdf',
    title: 'Shajra Tayyiba — Dawoodi',
    description:
      'Twenty-four-page Shajra Tayyiba booklet. The text-based Shajra screen in the app is sourced from this PDF.',
  },
] as const;

async function uploadPdf(file: (typeof SOURCE_FILES)[number]) {
  const storage = getStorage(getAdminApp());
  const bucket = storage.bucket();
  const destination = `documents/shajra/${file.id}-${basename(file.localPath)}`;
  const token = randomUUID();

  await bucket.upload(file.localPath, {
    destination,
    metadata: {
      contentType: 'application/pdf',
      cacheControl: 'public, max-age=31536000',
      metadata: {
        firebaseStorageDownloadTokens: token,
      },
    },
  });

  const encodedPath = encodeURIComponent(destination);
  const downloadUrl = `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodedPath}?alt=media&token=${token}`;

  return {
    id: file.id,
    title: file.title,
    description: file.description,
    fileUrl: downloadUrl,
    updatedAt: new Date().toISOString(),
    order: file.order,
  };
}

async function main() {
  const db = getAdminFirestore();
  const uploaded = [];

  for (const file of SOURCE_FILES) {
    uploaded.push(await uploadPdf(file));
  }

  await db.collection('config').doc('pdfs').set({
    list: uploaded,
    updatedAt: new Date().toISOString(),
  });

  console.log(JSON.stringify({ published: uploaded }, null, 2));
}

main().catch((error) => {
  console.error('Failed to publish Shajra PDFs:', error);
  process.exit(1);
});

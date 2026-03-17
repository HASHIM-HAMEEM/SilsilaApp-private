import { Asset } from 'expo-asset';
import type { PDFDocument } from '@/types';
import { SHAJRA_SCAN_PDF_ID, SHAJRA_TEXT_PDF_ID } from './shajra-documents';

const BUNDLED_PDF_ASSETS: Record<string, number> = {
  [SHAJRA_SCAN_PDF_ID]: require('../assets/pdfs/shajra-dawoodi-sahab.pdf'),
  [SHAJRA_TEXT_PDF_ID]: require('../assets/pdfs/shajra-tayyiba-dawoodi.pdf'),
};

export const BUNDLED_PDFS: PDFDocument[] = [
  {
    id: SHAJRA_SCAN_PDF_ID,
    title: 'SHAJRA DAWOODI SAHAB',
    description: 'Six-page scanned Shajra reference PDF for Dawoodi Sahab.',
    fileUrl: `bundle://${SHAJRA_SCAN_PDF_ID}`,
    updatedAt: '2026-03-14T00:44:00.000Z',
    order: 1,
  },
  {
    id: SHAJRA_TEXT_PDF_ID,
    title: 'Shajra Tayyiba — Dawoodi',
    description:
      'Twenty-four-page Shajra Tayyiba PDF. The text-based Shajra screen in the app is sourced from this document.',
    fileUrl: `bundle://${SHAJRA_TEXT_PDF_ID}`,
    updatedAt: '2026-03-13T03:57:00.000Z',
    order: 2,
  },
];

export function getBundledPdfs(remotePdfs: PDFDocument[]): PDFDocument[] {
  const seen = new Set(BUNDLED_PDFS.map(pdf => pdf.id));
  const extras = remotePdfs.filter(pdf => !seen.has(pdf.id));
  return [...BUNDLED_PDFS, ...extras].map((pdf, index) => ({ ...pdf, order: index + 1 }));
}

export async function resolvePdfUrl(fileUrl: string): Promise<string> {
  if (!fileUrl.startsWith('bundle://')) {
    return fileUrl;
  }

  const bundleId = fileUrl.replace('bundle://', '');
  const moduleId = BUNDLED_PDF_ASSETS[bundleId];
  if (!moduleId) {
    return '';
  }

  const asset = Asset.fromModule(moduleId);
  if (asset.uri?.startsWith('http://') || asset.uri?.startsWith('https://')) {
    return asset.uri;
  }

  await asset.downloadAsync();
  if (asset.uri?.startsWith('http://') || asset.uri?.startsWith('https://')) {
    return asset.uri;
  }

  return asset.localUri ?? asset.uri;
}

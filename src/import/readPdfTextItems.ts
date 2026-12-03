import type { PDFDocumentProxy } from 'pdfjs-dist/legacy/build/pdf.mjs';
import type { TextItem } from '../domain/statement/TextItem';
import { loadPdfJs } from './loadPdfJs';

const X = 4;
const Y = 5;

export async function readPdfTextItems(file: File): Promise<TextItem[]> {
  const pdfjs = await loadPdfJs();
  const data = new Uint8Array(await file.arrayBuffer());
  const document = await pdfjs.getDocument({ data }).promise;
  const pages = Array.from({ length: document.numPages }, (_, index) => index + 1);
  return (await Promise.all(pages.map((page) => pageItems(document, page)))).flat();
}

async function pageItems(document: PDFDocumentProxy, page: number): Promise<TextItem[]> {
  const content = await (await document.getPage(page)).getTextContent();
  return content.items.flatMap((item) => {
    if (!('str' in item)) return [];
    return [{ page, x: Number(item.transform[X]), y: Number(item.transform[Y]), text: item.str }];
  });
}

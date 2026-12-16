import type * as PdfJs from 'pdfjs-dist';
import { itemsToText, TextItem } from './parseBill';

let pdfjsPromise: Promise<typeof PdfJs> | undefined;

// pdf.js v4 is an ES module with top-level await, which does not survive being bundled by Mix. The browser loads it
// directly instead (it registers itself as globalThis.pdfjsLib), and only once a PDF actually has to be read.
function loadPdfJs(): Promise<typeof PdfJs> {
  pdfjsPromise ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.type = 'module';
    script.src = '/js/pdf.v4.min.js';
    script.onload = () => {
      const pdfjs = (window as unknown as { pdfjsLib: typeof PdfJs }).pdfjsLib;
      pdfjs.GlobalWorkerOptions.workerSrc = '/js/pdf.worker.v4.min.js';
      resolve(pdfjs);
    };
    script.onerror = () => {
      script.remove();
      pdfjsPromise = undefined;
      reject(new Error('Failed to load pdf.js'));
    };
    document.head.appendChild(script);
  });
  return pdfjsPromise;
}

/** Extracts the text of every page. Runs entirely in the browser; the file never leaves it. */
export async function extractPdfText(data: ArrayBuffer): Promise<string> {
  // pdf.js transfers the buffer to its worker, so hand it a copy and keep the original for hashing
  const pdfjs = await loadPdfJs();
  const doc = await pdfjs.getDocument({ data: new Uint8Array(data.slice(0)) }).promise;
  try {
    const pages: string[] = [];
    for (let i = 1; i <= doc.numPages; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      const page = await doc.getPage(i);
      // eslint-disable-next-line no-await-in-loop
      const content = await page.getTextContent();
      pages.push(itemsToText(content.items.filter(item => 'str' in item) as TextItem[]));
    }
    return pages.join('\n');
  } finally {
    await doc.destroy();
  }
}

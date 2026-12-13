import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import type * as FileSystemType from 'expo-file-system';
import { Alert, Platform } from 'react-native';
import { InvoiceData, generateInvoiceHtml } from '../utils/invoiceTemplate';

let NativeFileSystem: typeof FileSystemType | null = null;
if (Platform.OS !== 'web') {
  try {
    NativeFileSystem = require('expo-file-system');
  } catch {}
}

export interface GeneratePdfResult {
  success: boolean;
  filePath?: string;
  error?: string;
}

function normalizeFileUri(uri: string): string {
  if (!uri) return uri;
  if (uri.startsWith('file://') || uri.startsWith('content://')) {
    return uri;
  }
  return uri.startsWith('/') ? `file://${uri}` : `file:///${uri}`;
}

function sanitizeFileNamePart(value: string): string {
  const cleaned = String(value || 'INV')
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return cleaned || 'INV';
}

function showPdfError(title: string, message: string): void {
  if (Platform.OS === 'web') {
    try {
      const g = globalThis as any;
      if (g && typeof g.alert === 'function') {
        g.alert(`${title}: ${message}`);
      }
    } catch {}
    return;
  }
  Alert.alert(title, message);
}

/**
 * Generates an actual .pdf file in the app's sandboxed cache directory
 * using the native WebKit print engine (via expo-print), then writes it into
 * Expo's scoped cacheDirectory so Sharing.shareAsync always has read access.
 */
export async function generateInvoicePdf(invoiceData: InvoiceData): Promise<string> {
  const html = generateInvoiceHtml(invoiceData);
  const result = await Print.printToFileAsync({
    html,
    base64: true,
    margins: {
      left: 15,
      top: 15,
      right: 15,
      bottom: 15,
    },
  });

  const baseDir = NativeFileSystem?.cacheDirectory || NativeFileSystem?.documentDirectory;
  if (NativeFileSystem && baseDir) {
    const safeBill = sanitizeFileNamePart(invoiceData.billNumber);
    const targetUri = normalizeFileUri(`${baseDir}Bill_${safeBill}.pdf`);

    if (result.base64) {
      await NativeFileSystem.writeAsStringAsync(targetUri, result.base64, {
        encoding: NativeFileSystem.EncodingType.Base64,
      });

      // Best-effort cleanup of expo-print's unscoped temporary file
      if (result.uri) {
        try {
          await NativeFileSystem.deleteAsync(result.uri, { idempotent: true });
        } catch {}
      }

      return targetUri;
    }

    if (result.uri) {
      const sourceUri = normalizeFileUri(result.uri);
      try {
        await NativeFileSystem.copyAsync({
          from: sourceUri,
          to: targetUri,
        });
        return targetUri;
      } catch {
        return sourceUri;
      }
    }
  }

  return normalizeFileUri(result.uri);
}

/**
 * Shares a generated PDF file via the Android/iOS Native Share Sheet.
 * expo-sharing automatically wraps the file in an Android FileProvider content:// URI
 * with FLAG_GRANT_READ_URI_PERMISSION so WhatsApp, Gmail, Drive, etc. can open it.
 */
export async function shareInvoicePdf(uri: string, billNumber: string): Promise<boolean> {
  const isSharingAvailable = await Sharing.isAvailableAsync();
  if (!isSharingAvailable) {
    showPdfError('Sharing Unavailable', 'File sharing is not available on this device.');
    return false;
  }

  const safeUri = normalizeFileUri(uri);
  await Sharing.shareAsync(safeUri, {
    mimeType: 'application/pdf',
    dialogTitle: `Share Bill #${billNumber}`,
    UTI: 'com.adobe.pdf',
  });
  return true;
}

/**
 * End-to-end helper: generates a real .pdf invoice file on the device and
 * launches the native Android/iOS Share Sheet (or browser Print-to-PDF on Web).
 */
export async function generateAndShareInvoicePdf(
  invoiceData: InvoiceData
): Promise<GeneratePdfResult> {
  try {
    // Web platform fallback: opens browser Print / Save as PDF dialog
    if (Platform.OS === 'web') {
      const html = generateInvoiceHtml(invoiceData);
      await Print.printAsync({ html });
      return { success: true };
    }

    const uri = await generateInvoicePdf(invoiceData);
    const shared = await shareInvoicePdf(uri, invoiceData.billNumber);

    return {
      success: shared,
      filePath: uri,
      error: shared ? undefined : 'Sharing is not available on this device.',
    };
  } catch (err: any) {
    console.error('[pdfService] Failed to generate or share PDF invoice:', err);
    const message = err?.message || 'Could not generate the PDF bill. Please try again.';
    showPdfError('PDF Generation Failed', message);
    return {
      success: false,
      error: message,
    };
  }
}

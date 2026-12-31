/**
 * Reads an uploaded image file and compresses it cleanly to a JPEG Data URL
 * so multiple portfolio photographs fit comfortably inside localStorage.
 */
export function compressImageFile(
  file: File,
  maxDimension = 1400,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('이미지 파일만 업로드할 수 있습니다.'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('파일을 읽을 수 없습니다.'));
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new Image();
      img.onerror = () => reject(new Error('이미지를 불러올 수 없습니다.'));
      img.onload = () => {
        const { naturalWidth, naturalHeight } = img;
        let targetW = naturalWidth;
        let targetH = naturalHeight;

        if (naturalWidth > maxDimension || naturalHeight > maxDimension) {
          if (naturalWidth >= naturalHeight) {
            targetW = maxDimension;
            targetH = Math.round((naturalHeight / naturalWidth) * maxDimension);
          } else {
            targetH = maxDimension;
            targetW = Math.round((naturalWidth / naturalHeight) * maxDimension);
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }

        // Fill subtle warm paper ground in case of transparent PNGs
        ctx.fillStyle = '#f2e6ce';
        ctx.fillRect(0, 0, targetW, targetH);
        ctx.drawImage(img, 0, 0, targetW, targetH);

        try {
          const compressed = canvas.toDataURL('image/jpeg', quality);
          resolve(compressed);
        } catch {
          resolve(dataUrl);
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export function createPhotoId(): string {
  return `photo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

type CompressImageOptions = {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  maxSizeInBytes?: number;
};

const DEFAULT_OPTIONS: Required<CompressImageOptions> = {
  maxWidth: 1920,
  maxHeight: 1920,
  quality: 0.8,
  maxSizeInBytes: 2 * 1024 * 1024,
};

const isImageFile = (file: File) => file.type.startsWith("image/");

const getTargetSize = (
  width: number,
  height: number,
  maxWidth: number,
  maxHeight: number,
) => {
  const widthRatio = maxWidth / width;
  const heightRatio = maxHeight / height;
  const ratio = Math.min(1, widthRatio, heightRatio);

  return {
    width: Math.max(1, Math.round(width * ratio)),
    height: Math.max(1, Math.round(height * ratio)),
  };
};

const blobToFile = (blob: Blob, fileName: string, fileType: string) =>
  new File([blob], fileName, {
    type: fileType,
    lastModified: Date.now(),
  });

const compressWithCanvas = async (
  file: File,
  options: Required<CompressImageOptions>,
) => {
  const imageUrl = URL.createObjectURL(file);

  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("Failed to load image for compression"));
      element.src = imageUrl;
    });

    const { width, height } = getTargetSize(
      image.naturalWidth || image.width,
      image.naturalHeight || image.height,
      options.maxWidth,
      options.maxHeight,
    );

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d");
    if (!context) {
      return file;
    }

    context.drawImage(image, 0, 0, width, height);

    const outputType = file.type === "image/png" || file.type === "image/webp"
      ? file.type
      : "image/jpeg";

    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, outputType, options.quality);
    });

    if (!blob || blob.size >= file.size) {
      return file;
    }

    const fileName = file.name.replace(/\.[^.]+$/, "") || file.name;
    const extension = outputType === "image/png"
      ? ".png"
      : outputType === "image/webp"
        ? ".webp"
        : ".jpg";

    return blobToFile(blob, `${fileName}${extension}`, outputType);
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
};

export const compressImageFile = async (
  file: File,
  options: CompressImageOptions = {},
) => {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return file;
  }

  if (!isImageFile(file)) {
    return file;
  }

  const mergedOptions = {
    ...DEFAULT_OPTIONS,
    ...options,
  };

  if (file.size <= mergedOptions.maxSizeInBytes) {
    return file;
  }

  return compressWithCanvas(file, mergedOptions);
};

export const appendCompressedImage = async (
  formData: FormData,
  fieldName: string,
  file: File | null | undefined,
  options: CompressImageOptions = {},
) => {
  if (!file) {
    return;
  }

  const compressedFile = await compressImageFile(file, options);
  formData.append(fieldName, compressedFile);
};
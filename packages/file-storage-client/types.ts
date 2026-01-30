export interface UploadFileArgs {
  key: string;
  file: File;
  metadata?: Record<string, string>;
}

export interface DownloadFileArgs {
  key: string;
}

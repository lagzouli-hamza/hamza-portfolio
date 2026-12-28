export const openLink = (url: string) => {
  window.open(url, "_blank", "noopener,noreferrer");
};

export const downloadFile = (url: string, fileName: string) => {
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  link.click();
};

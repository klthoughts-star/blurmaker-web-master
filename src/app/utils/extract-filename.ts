export const extractFileName = (filePath: string): string => {
    const normalizedPath = filePath.replace(/\\/g, '/');
    return normalizedPath.substring(normalizedPath.lastIndexOf('/') + 1);
};
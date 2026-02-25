const importedJsonFiles = import.meta.glob('../data/*.json', { eager: true });

export const indexData = Object.values(importedJsonFiles).map(file => ({
  id: file.default.id,
  title: file.default.title,
  thumbnail: file.default.thumbnail
}));

export const projectsData = Object.values(importedJsonFiles).reduce((acc, file) => {
  acc[file.default.id] = file.default;
  return acc;
}, {});

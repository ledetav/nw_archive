import projectDates from 'virtual:project-order';

const importedJsonFiles = import.meta.glob('../data/*.json', { eager: true });

function getProjectTimestamp(filePath, projectData) {
  // 1. Приоритет: явное поле createdAt или order в JSON
  if (projectData.createdAt) {
    const parsed = new Date(projectData.createdAt).getTime();
    if (!isNaN(parsed)) return parsed;
  }
  if (projectData.order !== undefined) {
    return Number(projectData.order) * 1000;
  }

  // 2. Автоматическая дата из плагина (git дата создания или birthtime на диске)
  const fileName = filePath.split('/').pop();
  if (projectDates && projectDates[fileName]) {
    return projectDates[fileName];
  }

  return 0;
}

const sortedProjectEntries = Object.entries(importedJsonFiles)
  .map(([path, file]) => {
    const project = file.default;
    const timestamp = getProjectTimestamp(path, project);
    const fileName = path.split('/').pop();
    const isHidden = fileName.startsWith('_') || project?.hidden === true || project?.isTemplate === true;
    return {
      path,
      project,
      timestamp,
      isHidden,
    };
  })
  .sort((a, b) => a.timestamp - b.timestamp);

// На главной странице отображаются только опубликованные (не скрытые и не шаблоны) ТЗ
export const indexData = sortedProjectEntries
  .filter(({ isHidden }) => !isHidden)
  .map(({ project }) => ({
    id: project.id,
    title: project.title,
    thumbnail: project.thumbnail,
  }));

export const projectsData = sortedProjectEntries.reduce((acc, { project }) => {
  if (project && project.id) {
    acc[project.id] = project;
  }
  return acc;
}, {});

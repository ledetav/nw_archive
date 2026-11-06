/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo } from 'react';

export const ProjectDesignContext = createContext(null);

export function ProjectDesignProvider({ projectData, children }) {
  const value = useMemo(() => {
    const designSystem = projectData?.designSystem || {};
    const bulletIcon =
      designSystem.bulletIcon ||
      designSystem.markerIcon ||
      designSystem.listIcon ||
      null;
    const dividerIcon =
      designSystem.dividerIcon || designSystem.ornamentIcon || null;
    const inlineDividerIcon =
      designSystem.inlineDividerIcon || dividerIcon || null;
    const stepperIcon =
      designSystem.stepperIcon || designSystem.indicatorIcon || null;

    return {
      projectData,
      designSystem,
      bulletIcon,
      dividerIcon,
      inlineDividerIcon,
      stepperIcon,
      colors: designSystem.colors || {},
    };
  }, [projectData]);

  return (
    <ProjectDesignContext.Provider value={value}>
      {children}
    </ProjectDesignContext.Provider>
  );
}

export function useProjectDesign() {
  const context = useContext(ProjectDesignContext);
  return (
    context || {
      projectData: null,
      designSystem: {},
      bulletIcon: null,
      dividerIcon: null,
      inlineDividerIcon: null,
      stepperIcon: null,
      colors: {},
    }
  );
}

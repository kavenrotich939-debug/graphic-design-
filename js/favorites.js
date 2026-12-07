const FAVORITES_STORAGE_KEY = "goodside-saved-projects";

window.goodsideFavorites = {
  read() {
    try {
      const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
      const projectIds = stored ? JSON.parse(stored) : [];
      if (!Array.isArray(projectIds) || !projectIds.every((id) => typeof id === "string")) {
        throw new TypeError("Saved project data has an unexpected format.");
      }
      return { ids: new Set(projectIds), error: null };
    } catch (error) {
      console.error("Could not read saved projects from this browser.", error);
      return { ids: new Set(), error };
    }
  },
  save(projectIds) {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([...projectIds]));
      return null;
    } catch (error) {
      console.error("Could not save projects in this browser.", error);
      return error;
    }
  }
};

export const formatViews = (views: number): string => {
    if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}k`; // Convert to "k" format
    }
    return views.toString(); // Return the number as is if less than 1000
  };
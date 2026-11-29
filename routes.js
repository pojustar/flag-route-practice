export const groups = {
  短码: ['Slant', 'Flat'],
  中码: ['In', 'Out', 'Comeback', 'Curl'],
  远码: ['Go', 'Post', 'Corner']
};

export const routes = Object.values(groups).flat();

export const selectedRoutes = ['Go', 'Flat', 'Slant', 'In', 'Out'];

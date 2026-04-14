export const ADMIN_DASHBOARD = "/admin/dashboard";
export const ADMIN_MEDIA_SHOW = "/admin/media";
export const ADMIN_MEDIA_EDIT = (id: any) =>
  id ? `/admin/media/edit/${id}` : "";

export const ADMIN_CATEGORY_ADD = "/admin/category/add";
export const ADMIN_CATEGORY_SHOW = "/admin/category";
export const ADMIN_CATEGORY_EDIT = (id: any) =>
  id ? `/admin/category/edit/${id}` : "";

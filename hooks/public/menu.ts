
import { useQuery } from "@tanstack/react-query";
import { getMenuItems, getMenuItemsByCategory } from "@/services/public/menu.api";

//Menu Items
export const useMenuItems = () => {
  return useQuery({
    queryKey: ["menu-items"],
    queryFn: getMenuItems,
  });
};

//Menu Items By Category
export const useMenuItemsByCategory = (slug: string) => {
  return useQuery({
    queryKey: ["menu-items-by-category", slug],
    queryFn: () => getMenuItemsByCategory(slug),
    enabled: !!slug,
  });
};

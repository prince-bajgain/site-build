
import { useQuery } from "@tanstack/react-query";
import { getMenuCategories, getMenuItems } from "@/services/public/menu.api";

//Menu Categories
export const useMenuCategories = () => {
  return useQuery({
    queryKey: ["menu-categories"],
    queryFn: getMenuCategories,
  });
};

//Menu Items
export const useMenuItems = (
  page = 1,
  pageSize = 50
) => {
  return useQuery({
    queryKey: ["menu-items", page, pageSize],
    queryFn: () => getMenuItems(page, pageSize),
  });
};
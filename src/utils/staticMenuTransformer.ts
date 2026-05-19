import menuJson from '../pages/menu (1).json';
import type { MenuItem } from '../types';

type StaticItem = { name: string; price: number };
type StaticGroup = { category: string; subCategory: string; items: StaticItem[] };

function toId(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function buildStaticMenuPayload(): {
  menu: MenuItem[];
  categoryList: { id: string; categoryName: string; categoryOff: boolean }[];
} {
  const items: MenuItem[] = [];
  const seenCatIds = new Set<string>();
  const categoryList: { id: string; categoryName: string; categoryOff: boolean }[] = [];

  (menuJson.menu as StaticGroup[]).forEach((group) => {
    const catId = toId(group.category);
    const subCatId = toId(group.subCategory);

    if (!seenCatIds.has(catId)) {
      seenCatIds.add(catId);
      categoryList.push({ id: catId, categoryName: group.category, categoryOff: false });
    }

    group.items.forEach((item, idx) => {
      items.push({
        id: `${catId}-${subCatId}-${idx}`,
        itemId: `${catId}-${subCatId}-${idx}`,
        itemName: item.name,
        itemAltName: '',
        price: item.price,
        description: '',
        itemImage: null,
        itemType: null,
        categoryId: catId,
        category: group.category,
        categoryName: group.category,
        subCategoryId: subCatId,
        subCategory: group.subCategory,
        subCategoryName: group.subCategory,
        available: true,
        enable: true,
        display: true,
        itemOff: false,
        categoryOff: false,
        isCategoryOff: false,
        isExclusiveCategoryItem: false,
        isSpecial: false,
        customization: [],
        digiMenuMedia: [],
        tax: [],
        stockQuantity: null,
        itemUnAvailableUntil: null,
        nextAvailableDay: null,
      });
    });
  });

  return { menu: items, categoryList };
}

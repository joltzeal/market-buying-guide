import { Category, Item } from "@/app/lib/data";
import { Card } from "./ui/card";
import { Search } from "lucide-react";
import { useMemo } from "react";

interface ProductListProps {
  categories: Category[];
  selectedCategory: string;
  searchQuery: string;
  onProductSelect: (item: Item) => void;
}

export function ProductList({
  categories,
  selectedCategory,
  searchQuery,
  onProductSelect,
}: ProductListProps) {
  const filteredItems = useMemo(() => {
    let items: Item[] = [];

    // Flatten items if "all" is selected, or get specific category items
    if (selectedCategory === "all") {
      categories.forEach((cat) => {
        items = [...items, ...cat.items];
      });
    } else {
      const category = categories.find((c) => c.category_id === selectedCategory);
      if (category) {
        items = category.items;
      }
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.slogan.toLowerCase().includes(query)
      );
    }

    return items;
  }, [categories, selectedCategory, searchQuery]);

  if (filteredItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-neutral-500">
        <Search className="w-12 h-12 mb-4 opacity-20" />
        <p>没有找到相关商品</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6 pb-20">
      {filteredItems.map((item, index) => (
        <Card
          key={`${item.name}-${index}`}
          onClick={() => onProductSelect(item)}
          className="cursor-pointer hover:shadow-md transition-shadow group"
        >
          <div className="aspect-[4/3] relative bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
            <img
              src={item.img_correct}
              alt={item.name}
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
                (e.target as HTMLImageElement).parentElement!.classList.add('flex', 'items-center', 'justify-center');
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 pt-8">
              <h3 className="text-white font-bold text-lg leading-none">{item.name}</h3>
            </div>
          </div>
          <div className="p-3">
            <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 font-medium">
              {item.slogan}
            </p>
          </div>
        </Card>
      ))}
    </div>
  );
}

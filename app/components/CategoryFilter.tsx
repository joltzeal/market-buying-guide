import { cn } from "@/app/lib/utils";
import { Category } from "@/app/lib/data";

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
}

export function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div className="flex overflow-x-auto gap-2 no-scrollbar pb-4 md:pb-0 px-4 -mx-4 md:px-0 md:mx-0">
      <button
        onClick={() => onSelectCategory("all")}
        className={cn(
          "px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 shadow-sm",
          selectedCategory === "all"
            ? "bg-primary text-primary-foreground shadow-primary/25 ring-2 ring-primary/20"
            : "bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800 border border-neutral-200 dark:border-neutral-800"
        )}
      >
        全部
      </button>
      {categories.map((category) => (
        <button
          key={category.category_id}
          onClick={() => onSelectCategory(category.category_id)}
          className={cn(
            "px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 shadow-sm",
            selectedCategory === category.category_id
              ? "bg-primary text-primary-foreground shadow-primary/25 ring-2 ring-primary/20"
              : "bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800 border border-neutral-200 dark:border-neutral-800"
          )}
        >
          {category.category_name}
        </button>
      ))}
    </div>
  );
}

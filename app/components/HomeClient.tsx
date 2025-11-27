"use client";

import { BuyingGuideData, Item } from "@/app/lib/data";
import { useState } from "react";
import { CategoryFilter } from "./CategoryFilter";
import { ProductList } from "./ProductList";
import { ProductModal } from "./ProductModal";
import { Search } from "lucide-react";

interface HomeClientProps {
  data: BuyingGuideData;
}

export function HomeClient({ data }: HomeClientProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent pt-12 pb-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-4">
            今天买点什么？
          </h1>
          <p className="text-neutral-500 dark:text-neutral-400 text-sm md:text-lg max-w-2xl">
            挑选新鲜食材，享受健康生活。我们为您提供最实用的挑选指南，助您买到最优质的食材。
          </p>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-xl border-b border-neutral-200/50 dark:border-neutral-800/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            {/* Search Bar */}
            <div className="relative group flex-1 max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-neutral-400 group-focus-within:text-primary transition-colors" />
              </div>
              <input
                type="text"
                placeholder="搜索食材（如：土豆、西瓜）..."
                className="block w-full pl-10 pr-3 py-2 border border-neutral-200 dark:border-neutral-800 rounded-2xl leading-5 bg-neutral-100/50 dark:bg-neutral-900/50 text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 sm:text-sm transition-all shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Category Filter */}
            <div className="flex-1 overflow-hidden flex items-center">
              <CategoryFilter
                categories={data.buying_guide_data}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProductList
          categories={data.buying_guide_data}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          onProductSelect={setSelectedItem}
        />
      </main>

      {/* Modal */}
      <ProductModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}

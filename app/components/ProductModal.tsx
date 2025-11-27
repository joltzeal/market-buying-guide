import { Item } from "@/app/lib/data";
import { X, Check, X as XIcon } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

interface ProductModalProps {
  item: Item | null;
  onClose: () => void;
}

export function ProductModal({ item, onClose }: ProductModalProps) {
  useEffect(() => {
    if (item) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [item]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white dark:bg-neutral-900 rounded-3xl w-full max-w-md md:max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-300 relative border border-white/10">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-black/5 dark:bg-white/10 rounded-full hover:bg-black/10 dark:hover:bg-white/20 transition-colors z-10 backdrop-blur-sm"
        >
          <X className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
        </button>

        <div className="p-6 pt-8">
          <h2 className="text-3xl font-bold mb-3 text-neutral-900 dark:text-white tracking-tight">{item.name}</h2>
          <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-8 shadow-sm">
            {item.slogan}
          </div>

          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-5">
              <div className="space-y-3 group">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-800 shadow-inner ring-1 ring-black/5 dark:ring-white/5">
                  <img
                    src={item.img_correct}
                    alt={`${item.name} correct`}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                      (e.target as HTMLImageElement).parentElement!.classList.add('flex', 'items-center', 'justify-center');
                    }}
                  />
                  <div className="absolute top-3 left-3 bg-correct text-white p-1.5 rounded-full shadow-lg ring-2 ring-white dark:ring-neutral-900">
                    <Check className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-center text-sm font-bold text-correct flex items-center justify-center gap-1">
                  <Check className="w-4 h-4" /> 推荐购买
                </p>
              </div>

              <div className="space-y-3 group">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-800 shadow-inner ring-1 ring-black/5 dark:ring-white/5">
                  <img
                    src={item.img_incorrect}
                    alt={`${item.name} incorrect`}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                      (e.target as HTMLImageElement).parentElement!.classList.add('flex', 'items-center', 'justify-center');
                    }}
                  />
                  <div className="absolute top-3 left-3 bg-incorrect text-white p-1.5 rounded-full shadow-lg ring-2 ring-white dark:ring-neutral-900">
                    <XIcon className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-center text-sm font-bold text-incorrect flex items-center justify-center gap-1">
                  <XIcon className="w-4 h-4" /> 建议避免
                </p>
              </div>
            </div>

            <div className="bg-neutral-50 dark:bg-neutral-800/50 p-6 rounded-2xl border border-neutral-100 dark:border-neutral-800">
              <h3 className="font-bold mb-3 text-sm text-neutral-500 dark:text-neutral-400 uppercase tracking-wider flex items-center gap-2">
                <span className="w-1 h-4 bg-primary rounded-full"></span>
                挑选指南
              </h3>
              <p className="text-neutral-700 dark:text-neutral-200 leading-relaxed text-base">
                {item.explanation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

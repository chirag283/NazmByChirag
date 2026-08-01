import React, { useState } from "react";
import { Book } from "../types";
import { ShoppingBag, Star, Check, Sparkles, BookOpen, CreditCard } from "lucide-react";

interface MarketplaceProps {
  books: Book[];
  onOpenBook: (bookId: string) => void;
}

export const Marketplace: React.FC<MarketplaceProps> = ({ books, onOpenBook }) => {
  const [purchasedMap, setPurchasedMap] = useState<{ [id: string]: boolean }>({});
  const [purchasingBook, setPurchasingBook] = useState<Book | null>(null);

  const handleBuyBook = (book: Book) => {
    setPurchasingBook(book);
  };

  const confirmPurchase = () => {
    if (purchasingBook) {
      setPurchasedMap({ ...purchasedMap, [purchasingBook.id]: true });
      alert(`Success! You purchased "${purchasingBook.title}". Enjoy reading in 3D Reader!`);
      setPurchasingBook(null);
    }
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-white space-y-10">
      
      {/* Header */}
      <div className="pb-6 border-b border-amber-500/20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono mb-2">
          <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
          <span>Literary Store & Membership</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500">
          BOOK MARKETPLACE
        </h2>
        <p className="text-zinc-400 text-sm mt-1">
          Explore free releases, premium collector hardcovers, and exclusive membership editions.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {books.map((b) => {
          const isPurchased = purchasedMap[b.id] || !b.isPaid;
          const priceDisplay = b.isPaid ? `₹${b.price || 199}` : "FREE";

          return (
            <div
              key={b.id}
              className="p-5 rounded-2xl bg-zinc-900 border border-amber-500/20 hover:border-amber-500/50 transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-zinc-950 border border-zinc-800">
                  <img src={b.coverImage} alt={b.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/80 text-[10px] font-mono text-amber-300 border border-amber-500/30">
                    {priceDisplay}
                  </div>
                </div>

                <div>
                  <h3 className="font-serif font-bold text-lg text-amber-200">{b.title}</h3>
                  <p className="text-xs text-zinc-400">By {b.author}</p>
                </div>

                <div className="flex items-center gap-1 text-xs font-mono text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{b.rating} ({b.reviewsCount} reviews)</span>
                </div>

                <p className="text-xs text-zinc-400 line-clamp-2">{b.description}</p>
              </div>

              {isPurchased ? (
                <button
                  onClick={() => onOpenBook(b.id)}
                  className="w-full py-2.5 rounded-full bg-amber-500 text-black font-bold text-xs hover:bg-amber-400 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Read in 3D Reader</span>
                </button>
              ) : (
                <button
                  onClick={() => handleBuyBook(b)}
                  className="w-full py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold text-xs hover:scale-[1.02] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Buy Edition ({priceDisplay})</span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Purchase Modal */}
      {purchasingBook && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-zinc-900 border border-amber-500/40 rounded-3xl p-6 space-y-4 text-white">
            <h3 className="text-xl font-serif font-bold text-amber-200">Checkout Edition</h3>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex gap-3">
              <img src={purchasingBook.coverImage} alt={purchasingBook.title} className="w-16 h-20 object-cover rounded" />
              <div>
                <h4 className="font-serif font-bold text-amber-100 text-sm">{purchasingBook.title}</h4>
                <p className="text-xs text-zinc-400">By {purchasingBook.author}</p>
                <div className="text-sm font-mono text-amber-400 mt-2">Total: ₹{purchasingBook.price || 199}</div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setPurchasingBook(null)} className="px-4 py-2 rounded-full bg-zinc-800 text-xs">
                Cancel
              </button>
              <button onClick={confirmPurchase} className="px-5 py-2 rounded-full bg-amber-500 text-black font-bold text-xs">
                Confirm & Access
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

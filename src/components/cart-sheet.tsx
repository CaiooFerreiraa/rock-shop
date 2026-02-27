"use client";

import Image from "next/image";
import { useCart } from "@/lib/cart-store";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { ShoppingBag, X, Plus, Minus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

export function CartSheet() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCart();
  const [mounted, setMounted] = useState(false);

  // Evitar erro de hidratação com Zustand persist
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" className="cursor-pointer text-foreground hover:bg-white/10 transition-all hover:scale-110 active:scale-95 relative rounded-full w-18 h-18 flex items-center justify-center p-0">
          <ShoppingBag className="size-7 stroke-[1.0]" />
          {totalItems() > 0 && (
            <span className="absolute top-2 right-2 bg-primary text-primary-foreground text-sm w-6 h-6 rounded-full flex items-center justify-center font-sans font-black shadow-2xl border-2 border-background z-20">
              {totalItems()}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md bg-background border-l border-primary/10 flex flex-col p-0">
        <SheetHeader className="p-8 border-b border-primary/5">
          <SheetTitle className="font-serif italic text-3xl tracking-tighter flex items-center gap-3">
            <ShoppingBag className="w-6 h-6" /> Seu Carrinho
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-10 h-10 text-primary/20" />
              </div>
              <p className="text-muted-foreground font-light text-lg">Seu carrinho está vazio.</p>
              <Button variant="link" className="text-primary uppercase tracking-widest text-xs">
                Explorar Coleções
              </Button>
            </div>
          ) : (
            <div className="space-y-8">
              {items.map((item) => (
                <div key={item.id} className="flex gap-6 group">
                  <div className="relative w-24 h-24 bg-zinc-100 rounded-none overflow-hidden shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-serif text-xl font-bold italic leading-none mb-1">{item.name}</h4>
                        <p className="text-sm text-primary font-bold tracking-tighter">{item.price}</p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-primary/10 rounded-full h-8 px-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:text-primary transition-colors cursor-pointer"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-xs font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:text-primary transition-colors cursor-pointer"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <SheetFooter className="p-8 bg-zinc-50 border-t border-primary/5 flex flex-col space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">R$ {totalPrice().toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Frete (Vitória da Conquista)</span>
                <span className="text-primary font-medium tracking-tighter uppercase text-[10px]">Grátis</span>
              </div>
              <Separator className="bg-primary/5" />
              <div className="flex justify-between items-center">
                <span className="font-serif italic text-xl">Total</span>
                <span className="text-2xl font-bold tracking-tighter text-primary">
                  R$ {totalPrice().toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
            <Button size="lg" className="w-full shadow-2xl hover:scale-[1.02] active:scale-95 transition-transform">
              Finalizar Pedido
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}

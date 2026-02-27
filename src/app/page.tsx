"use client";

import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ShoppingBag, Sparkles, Calendar, MapPin } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { toast } from "sonner";

export default function Home() {
  const { addItem } = useCart();

  const categories = [
    { name: "Ametistas Brutas", image: "/hero-stone.png" },
    { name: "Revestimentos", image: "/white-stone.png" },
    { name: "Lajotas & Slabs", image: "/beige-slabs.png" },
  ];

  const products = [
    { id: "1", name: "Colar Drusa Ametista", price: "R$ 899", oldPrice: "R$ 1.200", image: "/jewelry.png", sale: true },
    { id: "2", name: "Showroom Select", price: "R$ 2.500", oldPrice: "", image: "/showroom.png", sale: false },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        logo="Ametista"
        links={[
          { label: "Início", href: "/" },
          { label: "Sobre", href: "#about" },
          { label: "Coleção", href: "#collection" },
          { label: "Personalizado", href: "#custom" },
          { label: "Materiais", href: "#materials" },
          { label: "Contato", href: "#contact" },
        ]}
      />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[90vh] w-full overflow-hidden bg-black flex items-center justify-center">
          <Image
            src="/hero-stone.png"
            alt="Hero Natural Stone"
            fill
            className="object-cover opacity-70"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
          <div className="relative z-10 text-center px-4 max-w-5xl">
            <Badge variant="outline" className="text-white border-white/30 px-4 py-1 mb-6 backdrop-blur-sm gap-2">
              <MapPin className="w-4 h-4" /> Vitória da Conquista • Bahia
            </Badge>
            <h1 className="text-6xl md:text-9xl font-serif text-white mb-6 italic tracking-tighter leading-tight">
              O Brilho da Natureza
            </h1>
            <p className="text-zinc-300 text-lg md:text-2xl mb-10 max-w-3xl mx-auto font-sans font-light leading-relaxed">
              Transformamos pedras brutas em peças de arte para o seu ambiente.
              Especialistas em ametistas, quartzos e revestimentos de alto padrão.
            </p>
            <div className="flex gap-6 justify-center">
              <Button size="lg" variant="luxury" className="hover:scale-105 active:scale-95 shadow-2xl gap-3">
                <Sparkles className="w-5 h-5" /> Ver Catálogo
              </Button>
              <Button size="lg" variant="outline" className="hover:scale-105 active:scale-95 gap-3">
                Conheça a Loja <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section id="collection" className="py-32 px-8 max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4">Coleções Exclusivas</h2>
            <div className="h-1 w-20 bg-black dark:bg-white mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {categories.map((cat) => (
              <Card key={`${cat.name}-${cat.image}`} className="group relative overflow-hidden border-none bg-zinc-100 dark:bg-zinc-900 rounded-[2.5rem] transition-all hover:shadow-2xl cursor-pointer">
                <CardContent className="p-0">
                  <div className="relative h-[400px] w-full">
                    <Image src={cat.image} alt={cat.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                  </div>
                  <div className="p-8">
                    <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] mb-2 font-medium">Categorias</p>
                    <h3 className="text-3xl font-serif font-bold mb-6 italic">{cat.name}</h3>
                    <Button variant="link" className="p-0 text-primary group-hover:gap-3 transition-all text-base underline-offset-8 cursor-pointer hover:scale-105 active:scale-95">
                      Explorar Coleção <ArrowRight className="w-5 h-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Brands / Featured Section */}
        <section id="materials" className="py-32 px-8 bg-zinc-50 dark:bg-black/30">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <Badge className="bg-zinc-200 text-zinc-900 mb-6 px-4 py-1">Seleção Premium</Badge>
                <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-[1.1]">
                  Design Customizado & Pedras Únicas
                </h2>
                <p className="text-xl text-muted-foreground mb-10 leading-relaxed font-light">
                  Cada pedra na Ametista Shop conta uma história de milhares de anos.
                  Trabalhamos com cortes personalizados para arquitetura e joalheria fina,
                  direto da nossa sede em Vitória da Conquista.
                </p>
                <div className="space-y-6 mb-10">
                  <div className="flex gap-4 items-center">
                    <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center shadow-sm">
                      <span className="font-serif italic font-bold">01</span>
                    </div>
                    <span className="text-lg font-medium">Extração Sustentável e Ética</span>
                  </div>
                  <div className="flex gap-4 items-center">
                    <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center shadow-sm">
                      <span className="font-serif italic font-bold">02</span>
                    </div>
                    <span className="text-lg font-medium">Acabamento em Alto Brilho Artesanal</span>
                  </div>
                </div>
                <Button size="lg" className="rounded-full px-10 py-7 h-auto text-lg transition-all hover:scale-105 active:scale-95 cursor-pointer">
                  Ver Mais Produtos
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-8">
                {products.map((product) => (
                  <Card key={`${product.name}-${product.image}`} className="border-none bg-white dark:bg-zinc-900 rounded-[2.5rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all cursor-pointer">
                    <CardContent className="p-10 flex flex-col md:flex-row gap-10">
                      <div className="relative w-full md:w-1/2 aspect-square rounded-3xl overflow-hidden bg-zinc-100 italic">
                        <Image src={product.image} alt={product.name} fill className="object-cover transition-transform duration-500 hover:scale-105" />
                        {product.sale && (
                          <Badge className="absolute top-6 left-6 bg-black text-white px-4 py-1.5 rounded-full text-sm font-medium">Destaque</Badge>
                        )}
                      </div>
                      <div className="w-full md:w-1/2 flex flex-col justify-center">
                        <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] mb-3 font-semibold">Seleção Ametista</p>
                        <h3 className="text-4xl font-serif font-bold mb-6 italic">{product.name}</h3>
                        <div className="flex items-center gap-6 mb-10">
                          <span className="text-3xl font-bold tracking-tighter text-primary">{product.price}</span>
                          {product.oldPrice && <span className="text-muted-foreground line-through text-lg font-light">{product.oldPrice}</span>}
                        </div>
                        <Button
                          variant="luxury"
                          className="w-full h-14 gap-3"
                          onClick={(e) => {
                            e.stopPropagation();
                            addItem({
                              id: product.id,
                              name: product.name,
                              price: product.price,
                              image: product.image
                            });
                            toast.success(
                              <div className="flex flex-col gap-1">
                                <span className="font-serif font-bold italic text-lg leading-tight">
                                  {product.name}
                                </span>
                                <span className="text-sm font-sans tracking-tight opacity-90">
                                  adicionado ao carrinho!
                                </span>
                              </div>,
                              {
                                description: "Acesse seu carrinho no topo da página para finalizar.",
                                duration: 4000,
                                action: {
                                  label: "Fechar",
                                  onClick: () => { },
                                },
                                classNames: {
                                  toast: "group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-primary/50 group-[.toaster]:shadow-2xl group-[.toaster]:rounded-none group-[.toaster]:p-6",
                                  description: "group-[.toaster]:text-muted-foreground group-[.toaster]:text-xs group-[.toaster]:mt-2",
                                  actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground group-[.toast]:rounded-none group-[.toast]:text-xs group-[.toast]:px-4 group-[.toast]:h-8",
                                },
                              }
                            );
                          }}
                        >
                          <ShoppingBag className="w-5 h-5" /> Adicionar ao Carrinho
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action Showroom */}
        <section id="contact" className="py-32 px-8 flex justify-center">
          <div className="max-w-7xl w-full bg-zinc-900 rounded-[3.5rem] p-12 md:p-24 text-center text-white relative overflow-hidden">
            <Image src="/showroom.png" alt="Showroom Background" fill className="object-cover opacity-20" />
            <div className="relative z-10">
              <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8 italic">Visite Nosso Showroom</h2>
              <p className="text-xl md:text-2xl text-zinc-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                Venha conhecer as texturas e cores pessoalmente em Vitória da Conquista.
                Sinta a energia de cada cristal.
              </p>
              <Button variant="outline" className="rounded-full px-12 py-8 text-xl font-medium border-white text-white hover:bg-white hover:text-black transition-all cursor-pointer hover:scale-105 active:scale-95 gap-3">
                <Calendar className="w-5 h-5" /> Marcar Visita
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-border mt-20 text-center text-muted-foreground">
        <p className="text-sm">© 2024 Ametista Shop. Vitória da Conquista, Bahia. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

import { Camera, ShoppingBag, Package, Tag, Sticker, Key, CreditCard, Mail, MoreHorizontal, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
  {
    name: 'Natal 🎄',
    description: 'Mimos e presentes festivos',
    icon: Gift,
    href: '/catalogo?categoria=natal',
  },
  {
    name: 'Fotos',
    description: 'Suas memórias impressas',
    icon: Camera,
    href: '/catalogo?categoria=fotos',
  },
  {
    name: 'Sacolas',
    description: 'Embalagens personalizadas',
    icon: ShoppingBag,
    href: '/catalogo?categoria=sacolas',
  },
  {
    name: 'Caixas',
    description: 'Presentes e envios',
    icon: Package,
    href: '/catalogo?categoria=caixas',
  },
  {
    name: 'Etiquetas',
    description: 'Identificação com estilo',
    icon: Tag,
    href: '/catalogo?categoria=etiquetas',
  },
  {
    name: 'Adesivos',
    description: 'Decorativos e funcionais',
    icon: Sticker,
    href: '/catalogo?categoria=adesivos',
  },
  {
    name: 'Chaveiros',
    description: 'Acessórios exclusivos',
    icon: Key,
    href: '/catalogo?categoria=chaveiros',
  },
  {
    name: 'Cartões',
    description: 'Sua marca em tudo',
    icon: CreditCard,
    href: '/catalogo?categoria=cartoes',
  },
  {
    name: 'Convites',
    description: 'Momentos especiais',
    icon: Mail,
    href: '/catalogo?categoria=convites',
  },
  {
    name: 'Outros',
    description: 'Muito mais para você',
    icon: MoreHorizontal,
    href: '/catalogo?categoria=outros',
  },
];

export const Categories = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#FFF9F5] via-[#FFF3F3]/40 to-[#FFF9F5] border-t border-b border-red-100/40">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-red-100/80 text-[#D42637] text-xs font-bold rounded-full mb-3 uppercase tracking-wider border border-red-200/50">
            🎄 Catálogo de Natal
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#4A2E2E] mb-4">
            Explore por <span className="text-[#D42637]">Categoria</span> 🎁
          </h2>
          <p className="text-[#4A2E2E]/70 max-w-xl mx-auto text-sm md:text-base">
            Encontre mimos e produtos artesanais organizados especialmente para você neste fim de ano
          </p>
        </div>

        {/* Horizontal Scroll Container */}
        <div className="relative">
          <div className="flex overflow-x-auto pb-6 gap-4 snap-x no-scrollbar">
            {categories.map((category, index) => (
              <Link
                key={category.name}
                to={category.href}
                className="relative overflow-hidden flex-none w-[165px] md:w-[205px] group p-5 bg-gradient-to-b from-white via-[#FFF9F5] to-red-50/40 border-2 border-red-200/80 hover:border-[#D42637] rounded-3xl shadow-soft hover:shadow-card hover:shadow-red-200/50 transition-all duration-300 hover:-translate-y-1.5 animate-fade-in snap-start flex flex-col items-center justify-between"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Linha Vermelha Natalina no topo */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#D42637] opacity-80 group-hover:opacity-100 transition-opacity" />

                {/* Brilho decorativo natalino no canto */}
                <span className="absolute top-2.5 right-2.5 text-xs opacity-60 group-hover:opacity-100 group-hover:scale-125 transition-all">
                  ✨
                </span>

                <div className="flex flex-col items-center text-center gap-2.5 w-full pt-1">
                  <div className="w-14 h-14 rounded-2xl bg-red-50 border-2 border-red-100 flex items-center justify-center group-hover:bg-[#D42637] group-hover:border-[#D42637] group-hover:shadow-md group-hover:shadow-red-200 group-hover:scale-110 transition-all duration-300">
                    <category.icon className="w-7 h-7 text-[#D42637] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-[#4A2E2E] group-hover:text-[#D42637] transition-colors text-sm md:text-base">
                      {category.name}
                    </h3>
                    <p className="text-[10px] md:text-xs text-[#4A2E2E]/70 mt-1 line-clamp-2">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Tag de Ação Natalina */}
                <span className="mt-3 text-[10px] font-bold text-[#2D6A4F] bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 rounded-full group-hover:bg-[#D42637] group-hover:text-white group-hover:border-[#D42637] transition-all flex items-center gap-1 shadow-xs">
                  Ver presentes 🎁
                </span>
              </Link>
            ))}
          </div>

          {/* Fading Edge */}
          <div className="absolute top-0 right-0 h-full w-20 bg-gradient-to-l from-[#FFF9F5] to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
};

import { useCart } from '@/contexto/contextoCarrinho';
import { Layout } from '@/componentes/estrutura/estruturaPrincipal';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Button } from '@/componentes/interface/button';
import { ButtonColorful } from '@/componentes/interface/button-colorful';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const Carrinho = () => {
    const { items, removeItem, updateQuantity, totalPrice, totalItems, applyCoupon, removeCoupon, discount, activeCoupon } = useCart();
    const [couponInput, setCouponInput] = useState('');
    const [couponMessage, setCouponMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        observations: ''
    });

    const handleApplyCoupon = () => {
        if (!couponInput) return;
        const result = applyCoupon(couponInput);
        setCouponMessage({ text: result.message, type: result.success ? 'success' : 'error' });
        if (result.success) setCouponInput('');
    };

    const handleRemoveCoupon = () => {
        removeCoupon();
        setCouponMessage(null);
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        }).format(price);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleCheckout = () => {
        const phoneNumber = '5521971809007';

        // Construct items list message
        const itemsList = items.map(item =>
            `• ${item.quantity}x ${item.name}${item.paperType && item.category !== 'dia-dos-namorados' ? ` (${item.paperType})` : ''}${item.handleType ? ` [${item.handleType}]` : ''} (${formatPrice(item.price * item.quantity)})`
        ).join('\n');

        const message = encodeURIComponent(
            `*Novo Pedido - Bearts Papelaria*\n\n` +
            `*Cliente:* ${formData.firstName} ${formData.lastName}\n` +
            `*Resumo do Pedido:*\n${itemsList}\n\n` +
            (activeCoupon ? `*Cupom Aplicado:* ${activeCoupon} (-${formatPrice(discount)})\n` : '') +
            `*Total:* ${formatPrice(totalPrice)}\n` +
            `*Frete:* A combinar\n\n` +
            `*Observações:* ${formData.observations || 'Nenhuma'}`
        );

        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
    };

    return (
        <Layout>
            <div className="container mx-auto px-4 py-12 md:py-20">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
                    <div>
                        <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
                            Seu <span className="text-[#D42637]">Carrinho</span> 🎄
                        </h1>
                        <p className="text-muted-foreground mt-2">
                            Você tem <span className="font-semibold text-[#D42637]">{totalItems}</span> {totalItems === 1 ? 'item' : 'itens'} no carrinho
                        </p>
                    </div>
                    <ButtonColorful asChild className="w-fit h-11">
                        <Link to="/catalogo">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            <span>Continuar Comprando</span>
                        </Link>
                    </ButtonColorful>
                </div>

                {items.length === 0 ? (
                    <div className="bg-card rounded-3xl p-12 text-center shadow-soft animate-fade-in border border-red-100">
                        <div className="w-24 h-24 bg-red-50 border-2 border-red-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                            <ShoppingBag className="w-12 h-12 text-[#D42637]" />
                        </div>
                        <h2 className="text-2xl font-bold mb-4 text-[#4A2E2E]">Seu carrinho está vazio 🎅</h2>
                        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                            Parece que você ainda não adicionou nenhum presente. Que tal explorar nosso catálogo e encontrar algo especial?
                        </p>
                        <ButtonColorful asChild className="h-12 px-8">
                            <Link to="/catalogo">Ver Produtos</Link>
                        </ButtonColorful>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                        {/* Items Table */}
                        <div className="lg:col-span-2 space-y-4">
                            {items.map((item) => (
                                <div
                                    key={`${item.id}-${item.paperType}-${item.handleType}-${item.magnetType}-${item.secondaryVariation}`}
                                    className="bg-card rounded-2xl p-4 md:p-6 shadow-soft border border-red-100/80 hover:border-red-200 transition-colors flex flex-col sm:flex-row items-center gap-6 animate-fade-in"
                                >
                                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden bg-red-50/40 border border-red-100/60 flex-shrink-0">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    <div className="flex-1 text-center sm:text-left">
                                        <h3 className="font-heading font-bold text-lg md:text-xl text-[#4A2E2E] mb-1">
                                            {item.name}
                                        </h3>
                                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-4">
                                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                                {item.category === 'dia-dos-namorados' || item.category === 'presentes-afetivos' ? 'presentes afetivos' : item.category}
                                            </p>
                                            {item.paperType && item.category !== 'dia-dos-namorados' && item.category !== 'presentes-afetivos' && (
                                                <span className="text-[10px] bg-red-50 text-[#D42637] border border-red-200/80 font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                                                    {item.paperType}
                                                </span>
                                            )}
                                            {item.handleType && (
                                                <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200/80 font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                                                    {item.handleType}
                                                </span>
                                            )}
                                            {item.magnetType && item.magnetType !== 'Sem Ímã' && (
                                                <span className="text-[10px] bg-emerald-50 text-[#2D6A4F] border border-emerald-200/80 font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                                                    {item.magnetType}
                                                </span>
                                            )}
                                            {item.secondaryVariation && (
                                                <span className="text-[10px] bg-red-50 text-[#D42637] border border-red-200/80 font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                                                    {item.secondaryVariation}
                                                </span>
                                            )}
                                        </div>

                                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-6">
                                            <div className="flex items-center gap-3 bg-red-50/60 border border-red-100 rounded-2xl p-1">
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1, item.paperType, item.handleType, item.magnetType, item.secondaryVariation)}
                                                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-background hover:text-[#D42637] hover:bg-red-50 transition-colors shadow-xs"
                                                >
                                                    <Minus className="w-4 h-4" />
                                                </button>
                                                <span className="w-8 text-center font-bold text-[#4A2E2E]">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1, item.paperType, item.handleType, item.magnetType, item.secondaryVariation)}
                                                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-background hover:text-[#D42637] hover:bg-red-50 transition-colors shadow-xs"
                                                >
                                                    <Plus className="w-4 h-4" />
                                                </button>
                                            </div>

                                            <div className="text-xl font-bold text-[#D42637]">
                                                {formatPrice(item.price * item.quantity)}
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => removeItem(item.id, item.paperType, item.handleType, item.magnetType, item.secondaryVariation)}
                                        className="p-3 text-muted-foreground hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all"
                                        title="Remover item"
                                    >
                                        <Trash2 className="w-6 h-6" />
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Summary Card */}
                        <div className="bg-card rounded-3xl p-8 shadow-card border border-red-100/90 sticky top-24">
                            <h2 className="font-heading text-2xl font-bold mb-6 text-[#4A2E2E] flex items-center gap-2">
                                <span>Resumo</span>
                                <span className="text-xl">🎁</span>
                            </h2>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-muted-foreground">
                                    <span>Subtotal ({totalItems} itens)</span>
                                    <span className="font-medium text-[#4A2E2E]">{formatPrice(totalPrice + discount)}</span>
                                </div>
                                
                                {discount > 0 && (
                                    <div className="flex justify-between text-[#2D6A4F] font-semibold bg-emerald-50 border border-emerald-200/60 rounded-xl px-3 py-2">
                                        <div className="flex flex-col">
                                            <span className="text-xs">Desconto ({activeCoupon})</span>
                                            <button 
                                                onClick={handleRemoveCoupon}
                                                className="text-[10px] text-left underline opacity-75 hover:opacity-100 text-[#D42637]"
                                            >
                                                Remover cupom
                                            </button>
                                        </div>
                                        <span>-{formatPrice(discount)}</span>
                                    </div>
                                )}

                                <div className="flex justify-between items-center text-muted-foreground">
                                    <span>Frete</span>
                                    <span className="text-xs font-semibold text-[#2D6A4F] bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/60">
                                        A combinar
                                    </span>
                                </div>

                                <div className="h-px bg-red-100/80 my-4" />

                                {/* Coupon Code Input */}
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-[#4A2E2E]">Possui um cupom?</label>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={couponInput}
                                            onChange={(e) => setCouponInput(e.target.value)}
                                            className="flex-1 bg-[#FFF9F5] border border-red-200/80 rounded-xl px-4 py-2 text-sm focus:border-[#D42637] focus:ring-2 focus:ring-red-100 transition-all outline-none uppercase font-semibold text-[#4A2E2E]"
                                            placeholder="CÓDIGO"
                                        />
                                        <Button 
                                            variant="outline" 
                                            onClick={handleApplyCoupon}
                                            className="rounded-xl px-4 h-10 border-red-200 text-[#D42637] hover:bg-[#D42637] hover:text-white hover:border-[#D42637] font-semibold transition-colors"
                                        >
                                            Aplicar
                                        </Button>
                                    </div>
                                    {couponMessage && (
                                        <p className={`text-xs font-semibold ${couponMessage.type === 'success' ? 'text-[#2D6A4F]' : 'text-red-600'}`}>
                                            {couponMessage.text}
                                        </p>
                                    )}
                                </div>

                                <div className="h-px bg-red-100/80 my-4" />

                                {/* Form fields */}
                                <div className="space-y-4 pt-2">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label htmlFor="firstName" className="text-xs font-bold uppercase tracking-wider text-[#4A2E2E]">Nome</label>
                                            <input
                                                type="text"
                                                id="firstName"
                                                value={formData.firstName}
                                                onChange={handleInputChange}
                                                className="w-full bg-[#FFF9F5] border border-red-200/80 rounded-xl px-4 py-2 text-sm focus:border-[#D42637] focus:ring-2 focus:ring-red-100 transition-all outline-none text-[#4A2E2E]"
                                                placeholder="Seu nome"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label htmlFor="lastName" className="text-xs font-bold uppercase tracking-wider text-[#4A2E2E]">Sobrenome</label>
                                            <input
                                                type="text"
                                                id="lastName"
                                                value={formData.lastName}
                                                onChange={handleInputChange}
                                                className="w-full bg-[#FFF9F5] border border-red-200/80 rounded-xl px-4 py-2 text-sm focus:border-[#D42637] focus:ring-2 focus:ring-red-100 transition-all outline-none text-[#4A2E2E]"
                                                placeholder="Sobrenome"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label htmlFor="observations" className="text-xs font-bold uppercase tracking-wider text-[#4A2E2E]">Observações</label>
                                        <textarea
                                            id="observations"
                                            rows={3}
                                            value={formData.observations}
                                            onChange={handleInputChange}
                                            className="w-full bg-[#FFF9F5] border border-red-200/80 rounded-xl px-4 py-2 text-sm focus:border-[#D42637] focus:ring-2 focus:ring-red-100 transition-all outline-none resize-none text-[#4A2E2E]"
                                            placeholder="Algum detalhe especial ou mensagem?"
                                        />
                                    </div>
                                </div>

                                <div className="h-px bg-red-100/80 my-4" />
                                <div className="flex justify-between items-center">
                                    <span className="text-lg font-bold text-[#4A2E2E]">Total</span>
                                    <span className="text-3xl font-bold text-[#D42637]">
                                        {formatPrice(totalPrice)}
                                    </span>
                                </div>
                            </div>

                            <ButtonColorful
                                onClick={handleCheckout}
                                className="w-full h-16 text-xl font-bold mb-4 shadow-button"
                                label="Finalizar no WhatsApp 🎄"
                            />

                            <p className="text-center text-sm text-muted-foreground flex items-center justify-center gap-1">
                                <span>🔒</span> Finalize seu pedido enviando os detalhes para nosso WhatsApp
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default Carrinho;

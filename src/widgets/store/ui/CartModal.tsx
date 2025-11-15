import { OrderProduct } from "@/shared/api/generated";
import { Button } from "@/shared/ui";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";

interface CartModalProps {
    isOpen: boolean;
    onClose: () => void;
    cart: OrderProduct[];
    addToCart: (product: OrderProduct) => void;
    removeFromCart: (product: OrderProduct) => void;
    placeOrder: () => void;
    totalPrice: number;
    userBalance: number;
}

export const CartModal = ({ 
    isOpen, 
    onClose, 
    cart, 
    addToCart, 
    removeFromCart, 
    placeOrder, 
    totalPrice, 
    userBalance 
}: CartModalProps) => {
    const { t } = useTranslation();
    
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
            <div className="relative w-full max-w-md bg-[#1E1E1E] h-full overflow-auto p-6 shadow-lg">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-white">{t("store.cart.title")}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white">
                        <X size={24} />
                    </button>
                </div>

                {cart.length === 0 ? (
                    <div className="text-center py-10 text-gray-400">
                        {t("store.cart.empty")}
                    </div>
                ) : (
                    <>
                        <div className="space-y-4 mb-6">
                            {cart.map((product) => (
                                <div key={product._id} className="flex justify-between items-center p-3 bg-[#2A2A2A] rounded-lg">
                                    <div>
                                        <h3 className="font-medium text-white">{product.title}</h3>
                                        <p className="text-sm text-gray-400">{product.price} {t("store.cart.coins")}</p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Button 
                                            onClick={() => removeFromCart(product)}
                                            className="w-8 h-8 flex items-center justify-center bg-[#3A3A3A] rounded-full text-white"
                                        >
                                            -
                                        </Button>
                                        <span className="text-white">{product.quantity}</span>
                                        <Button 
                                            onClick={() => addToCart(product)}
                                            className="w-8 h-8 flex items-center justify-center bg-[#3A3A3A] rounded-full text-white"
                                        >
                                            +
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-gray-700 pt-4 mb-6">
                            <div className="flex justify-between mb-2">
                                <span className="text-gray-400">{t("store.cart.total")}</span>
                                <span className="font-bold text-white">{totalPrice} {t("store.cart.coins")}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">{t("store.cart.your_balance")}</span>
                                <span className="font-bold text-white">{userBalance} {t("store.cart.coins")}</span>
                            </div>
                        </div>

                        <Button 
                            onClick={placeOrder} 
                            disabled={totalPrice > userBalance || cart.length === 0}
                            className="w-full py-3 bg-[#99FFBB] text-black font-medium rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {totalPrice > userBalance ? t("store.cart.insufficient_balance") : t("store.cart.place_order")}
                        </Button>
                    </>
                )}
            </div>
        </div>
    );
};
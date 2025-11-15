import { OrderProduct, Product } from "@/shared/api/generated"
import { Button } from "@/shared/ui"
import { useTranslation } from "react-i18next";

interface ProductsListProps {
    products: Product[];
    addToCart: (product: Product) => void;
    removeFromCart: (product: Product) => void;
    cart: OrderProduct[];
}

export const ProductsList = ({products, addToCart, removeFromCart, cart} : ProductsListProps) => {
    const { t } = useTranslation();
    
    return <div className="flex w-full flex-row gap-[40px] flex-wrap">
        {products.map((product) => {
            return <div key={product._id} className="rounded-[40px] smooth-corners-md border-[1px] border-[#5F5F5F]/40 bg-[#5F5F5F]/10 flex flex-col w-1/3 max-w-[360px]">
            <img src={`${process.env.NEXT_PUBLIC_STATIC_URL}${product.img}`} className="w-full h-[300px] object-cover rounded-t-[40px]" />
            <div className="px-[30px] py-[20px] min-h-[200px] flex flex-col justify-between gap-y-10">
                <div>
                <h2 className="text-[24px] text-white font-semibold leading-[120%] mb-1">{product.title}</h2>
                <h4 className="text-white/80 font-medium text-base">{product.price} {t("store.balance.coins")}</h4>
            </div>
            <div className="flex flex-row items-center gap-x-3">
                <div className="p-2 h-[50px] flex items-center justify-center min-w-[50px] rounded-md border-white/10 border-[2px] text-white font-semibold">
                    {cart.find((p) => p._id === product._id)?.quantity || 0}
                </div>
                <Button
                onClick={() => addToCart(product)}
                className="w-full h-[50px] rounded-xl border-[2px] border-white/10">
                    <p className="text-[16px] text-white font-semibold">
                        {t("store.product.add")}
                    </p>
                </Button>
                <Button
                onClick={() => removeFromCart(product)}
                className="w-full h-[50px] rounded-xl border-[2px] border-white/10">
                    <p className="text-[16px] text-white font-semibold">
                        {t("store.product.remove")}
                    </p>
                </Button>
            </div>
            </div>
        </div>
        })}
    </div>
}
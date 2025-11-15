"use client"
import { AuthContext } from "@/entities/user/model";
import { useGetProducts, useGetUserOrders, usePlaceOrder, OrderProduct, Product } from "@/shared/api/generated";
import { Button } from "@/shared/ui";
import { withLayout } from "@/shared/ui/layout"
import { Balance, Banner, ProductsList, CartModal, OrdersList } from "@/widgets/store/ui";
import { useContext, useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

const ShopPage = () => {
    const { t } = useTranslation();
    const {user, refetch} = useContext(AuthContext)
    const {data: products, isLoading} = useGetProducts();
    const {data: orders, refetch: refetchOrders} = useGetUserOrders();
    const {mutateAsync: placeOrder} = usePlaceOrder();
    const [cart, setCart] = useState<OrderProduct[]>([]);
    const [cartIsOpen, setCartIsOpen] = useState<boolean>(false);
    const [showAllOrders, setShowAllOrders] = useState<boolean>(false);
    
    useEffect(() => {
        if (typeof window !== "undefined") {
            const cart = JSON.parse(localStorage.getItem("cart") || "[]") as OrderProduct[];
            setCart(cart)
        }
    }, [])

    useEffect(() => {
        if (typeof window!== "undefined") {
            localStorage.setItem("cart", JSON.stringify(cart))
        }
    }, [cart])

    if (!user) return null;
    if (!products || isLoading) return <div>
        <div>{t("store.loading")}</div>
    </div>

    const addToCart = (product: Product) => {
        if (!cart.find((p) => p._id === product._id)) {
            setCart(prev => [...prev, {...product, quantity: 1}])
        } else {
            setCart(prev => prev.map((p) => {
                if (p._id === product._id) {
                    return {...p, quantity: p.quantity + 1}
                }
                return p
            }))
        }
    }

    const removeFromCart = (product: Product) => {
        if (cart.find((p) => p._id === product._id)?.quantity === 1) {
            setCart(prev => prev.filter((p) => p._id !== product._id))
        } else {
            setCart(prev => prev.map((p) => {
                if (p._id === product._id) {
                    return {...p, quantity: p.quantity - 1}
                }
                return p
            }))
        }
    }

    const handlePlaceOrder = async () => {
        await placeOrder({
            data : {products: cart}
        });
        setCart([]);
        setCartIsOpen(false);
        refetch();
        toast.success(t("store.cart.success"), {position: "top-right"});
    }

    const totalPrice = cart.reduce((acc, product) => acc + (product.price * product.quantity), 0);

    return <div className="pb-10 flex flex-col gap-y-10">
        <div className="flex w-full h-full max-h-[520px] justify-between gap-x-10">
            <Banner />
            <Balance balance={user.coins}/>
        </div>
        <h1 className="text-[48px] text-white font-bold leading-[100%]">{t("store.title")}</h1>
        <ProductsList 
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        cart={cart}
        products={products}/>
        {orders && orders?.length > 0 && <>
            <div className="flex justify-between items-center">
                <h1 className="text-[48px] text-white font-bold leading-[100%]">{t("store.orders")}</h1>
                {orders.length > 3 && (
                    <Button 
                        onClick={() => setShowAllOrders(!showAllOrders)} 
                        className="bg-[#5f5f5f]/10 hover:bg-[#5f5f5f]/30 text-white px-4 py-2 rounded-md"
                    >
                        {showAllOrders ? t("store.show_less") : t("store.show_all")}
                    </Button>
                )}
            </div>
            <OrdersList 
                refetch={refetchOrders} 
                orders={showAllOrders ? orders.reverse() : orders.reverse().slice(0, 3)}
            />
        </>}
        <Button 
            onClick={() => setCartIsOpen(true)}
            className="w-20 h-20 fixed bottom-14 right-14 bg-[#99FFBB] rounded-full"
        >
            <div className="flex flex-row gap-x-1 items-start">
                <ShoppingCart />
                <span className="-mt-2">
                    {cart.reduce((acc, p) => acc + p.quantity, 0)}
                </span>
            </div>
        </Button>
        <CartModal 
            isOpen={cartIsOpen}
            onClose={() => setCartIsOpen(false)}
            cart={cart}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
            placeOrder={handlePlaceOrder}
            totalPrice={totalPrice}
            userBalance={user.coins}
        />
    </div>
}

export default withLayout(ShopPage);
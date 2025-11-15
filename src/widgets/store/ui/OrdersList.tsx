import { Order, useCancelOrder } from "@/shared/api/generated"
import { Button } from "@/shared/ui";
import { useTranslation } from "react-i18next";

export const OrdersList = ({orders, refetch}: {orders: Order[], refetch: () => void}) => {
    const { t } = useTranslation();
    const {mutateAsync: cancelOrder} = useCancelOrder();

    const handleCancelOrder = async (orderId: string) => {
        try {
            await cancelOrder({id: orderId});
            refetch();
        } catch (error) {
            console.error("Failed to cancel order:", error);
        }
    };

    const getStatusTranslation = (status: string) => {
        return t(`store.order.status.${status}`);
    };

    return <div className="flex w-full flex-col gap-[40px] flex-wrap">
        {orders.map((order) => (
            <div key={order._id} className="bg-[#5f5f5f]/10 rounded-lg p-6 shadow-md">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-xl font-semibold text-white">{t("store.order.order_number")}{order._id}</h3>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                        order.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' :
                        order.status === 'accepted' ? 'bg-green-500/20 text-green-500' :
                        order.status === 'cancelled' ? 'bg-red-500/20 text-red-500' :
                        order.status === 'ready'? 'bg-blue-500/20 text-blue-500' : ''
                    }`}>
                        {getStatusTranslation(order.status)}
                    </div>
                </div>
                
                <div className="space-y-3 mb-4">
                    {order.products.map((product) => (
                        <div key={product._id} className="flex justify-between items-center p-3 bg-[#5f5f5f]/30 rounded-md">
                            <div>
                                <h4 className="font-medium text-white">{product.title || 'Unknown Product'}</h4>
                                <p className="text-sm text-gray-400">
                                    {product.price || 0} {t("store.cart.coins")} × {product.quantity}
                                </p>
                            </div>
                            <div className="text-white font-medium">
                                {(product.price || 0) * product.quantity} {t("store.cart.coins")}
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="flex justify-between items-center border-t border-gray-700 pt-4">
                    <div className="text-white">
                        <span className="text-gray-400">{t("store.order.total")}</span>{' '}
                        <span className="font-bold">
                            {order.products.reduce((total, item) => 
                                total + (item.price || 0) * item.quantity, 0)
                            } {t("store.order.coins")}
                        </span>
                    </div>
                    
                    {order.status === 'pending' && (
                        <Button
                            onClick={() => handleCancelOrder(order._id)}
                            className="bg-red-500/20 text-red-500 hover:bg-red-500/30 px-4 py-2 rounded-md"
                        >
                            {t("store.order.cancel_order")}
                        </Button>
                    )}
                </div>
            </div>
        ))}
    </div>
}
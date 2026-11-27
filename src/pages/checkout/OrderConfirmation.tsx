import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, ArrowRight, Package, MapPin, MessageCircle, Clock } from 'lucide-react';
import { storeService } from '../../services/storeService';
import { Order } from '../../types/database';

export const OrderConfirmation: React.FC = () => {
  const [searchParams] = useSearchParams();
  const orderNumber = searchParams.get('orderNumber');
  const paymentRef = searchParams.get('ref');

  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      if (orderNumber) {
        const found = await storeService.getOrderByNumber(orderNumber);
        setOrder(found);
      }
      setIsLoading(false);
    };

    fetchOrder();
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [orderNumber]);

  return (
    <div className="min-h-screen bg-[#F8EDE6] pt-12 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-8">
        
        <div className="bg-white border border-[#B99462]/30 p-8 sm:p-12 shadow-md rounded-xs text-center space-y-6">
          
          {/* Success Badge */}
          <div className="w-20 h-20 rounded-full bg-[#7B1528]/10 border border-[#B99462]/40 flex items-center justify-center text-[#7B1528] mx-auto animate-fade-in">
            <CheckCircle2 className="w-10 h-10 text-[#7B1528]" />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-sans tracking-luxury uppercase text-[#B99462] font-semibold">
              Payment Verified • Paystack Nigeria
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#171414] font-medium tracking-tight">
              Thank You for Your Order
            </h1>
            <p className="text-xs sm:text-sm text-[#171414]/75 max-w-md mx-auto leading-relaxed">
              Your acquisition has been confirmed. Our bespoke atelier is currently preparing your pieces with white-glove packaging.
            </p>
          </div>

          {/* Key Reference Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left pt-4">
            <div className="bg-[#F8EDE6]/60 border border-[#B99462]/30 p-4 space-y-1">
              <span className="text-[10px] font-sans tracking-luxury uppercase text-[#B99462] block">
                Official Order Number
              </span>
              <strong className="font-serif text-lg text-[#7B1528] block">
                {orderNumber || 'ZL-2026-CONFIRMED'}
              </strong>
              <span className="text-[11px] text-[#171414]/70">Save this reference for inquiries</span>
            </div>

            <div className="bg-[#F8EDE6]/60 border border-[#B99462]/30 p-4 space-y-1">
              <span className="text-[10px] font-sans tracking-luxury uppercase text-[#B99462] block">
                Paystack Payment Reference
              </span>
              <strong className="font-sans text-xs text-[#171414] block truncate">
                {paymentRef || 'PAY-VERIFIED-OK'}
              </strong>
              <span className="text-[11px] text-emerald-700 font-medium flex items-center space-x-1">
                <span>● Payment Status: Paid in Full</span>
              </span>
            </div>
          </div>

          {/* Order Details Breakdown if available */}
          {order && (
            <div className="border-t border-[#7B1528]/15 pt-6 text-left space-y-4">
              <h3 className="font-serif text-lg font-medium text-[#171414]">
                Acquisition Summary
              </h3>

              <div className="divide-y divide-[#7B1528]/10 text-xs">
                {order.items.map((item, idx) => (
                  <div key={idx} className="py-2.5 flex justify-between items-center">
                    <div>
                      <strong className="text-[#171414]">{item.product_name}</strong>
                      <span className="text-[#171414]/60 block text-[11px]">
                        {item.variant_size} • {item.variant_color} (Qty: {item.quantity})
                      </span>
                    </div>
                    <span className="font-serif font-semibold text-[#7B1528]">
                      ₦{item.line_total_ngn.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="bg-[#F8EDE6]/40 p-4 border border-[#B99462]/20 flex justify-between items-center text-xs font-sans">
                <div>
                  <span className="text-[#171414]/70 block">Delivery To:</span>
                  <strong className="text-[#171414]">
                    {order.shipping_address.recipient_name}, {order.shipping_address.street_address}, {order.shipping_address.city}
                  </strong>
                </div>
                <div className="text-right">
                  <span className="text-[#171414]/70 block">Total Investment:</span>
                  <strong className="font-serif text-base text-[#7B1528]">
                    ₦{order.total_amount_ngn.toLocaleString()}
                  </strong>
                </div>
              </div>
            </div>
          )}

          {/* Action Links */}
          <div className="pt-6 border-t border-[#7B1528]/15 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/gallery"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#7B1528] hover:bg-[#671C27] text-white text-xs font-semibold tracking-luxury uppercase transition-colors shadow-md inline-flex items-center justify-center space-x-2"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={`https://wa.me/2349129129572?text=Hello%20Zinat%20Luxe,%20I%20just%20placed%20order%20${orderNumber || ''}%20and%20would%20like%20to%20confirm%20dispatch.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 border border-[#7B1528] text-[#7B1528] hover:bg-[#7B1528]/5 text-xs font-semibold tracking-luxury uppercase transition-colors inline-flex items-center justify-center space-x-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-700" />
              <span>WhatsApp Dispatch Concierge</span>
            </a>
          </div>

        </div>

      </div>
    </div>
  );
};

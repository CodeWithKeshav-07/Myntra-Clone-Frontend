import { useSelector } from "react-redux";

const ItemPrice = () => {
  const CONVENIENCE_FEE = 99;

  const bagItems = useSelector((store) => store.bag);
  const items = useSelector((store) => store.items);
  const finalItems = items.filter((item) => {
    const itemFound = bagItems.includes(item.id);
    return itemFound && item;
  });

  let totalMrp = 0;
  let discountPrice = 0;
  let finalPrice = 0;

  finalItems.forEach((item) => {
    totalMrp += item.price.original_price;
    discountPrice += item.price.original_price - item.price.current_price;
  });

  finalPrice += totalMrp - discountPrice + CONVENIENCE_FEE;

  return (
    <div class="finalPrice-container">
      <h3 class="price-heading">Price Details {bagItems.length} items</h3>
      <div class="price">
        <span class="amtText">Total MRP</span>
        <span class="curr-amt">Rs. {totalMrp}</span>
      </div>
      <div class="price">
        <span>Discount on MRP</span>
        <span class="discount-amt">-Rs. {Math.round(discountPrice)}</span>
      </div>
      <div class="price">
        <span class="amtText">Convenience Fee</span>
        <span class="other-charges">Rs. {CONVENIENCE_FEE}</span>
      </div>

      <hr />

      <div class="price final-price">
        <span class="amtText">Total Amount</span>
        <span class="final-amt">Rs. {Math.round(finalPrice)}</span>
      </div>
      <button class="place-order-btn">Place Order</button>
    </div>
  );
};

export default ItemPrice;

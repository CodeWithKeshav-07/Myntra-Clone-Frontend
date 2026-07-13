import { useDispatch } from "react-redux";
import { bagActions } from "../store/bagSlice";

const BagItem = ({ item }) => {
  const dispatch = useDispatch();

  const RemoveFromBag = () => {
    dispatch(bagActions.removeFromBag(item.id));
  };

  return (
    <div className="bag-item-container">
      <div className="remove-item" item-id={item.id} onClick={RemoveFromBag}>
        X
      </div>
      <div className="item-img">
        <img src={item.img} />
      </div>
      <div className="item-info">
        <div className="imp-info">
          <div className="company">{item.company}</div>
          <div className="item-name">{item.item_name}</div>
          <div className="itemPrice">
            <span className="actualPrice">Rs. {item.price.current_price}</span>
            <span className="originalPrice">
              Rs.{item.price.original_price}
            </span>
            <span className="discount">({item.price.discount}% OFF)</span>
          </div>
        </div>
        <div className="other-info">
          <div className="delivery-days">
            <strong>{item.return_period} days</strong> return Available
          </div>
          <div className="delivery-date">
            Delivered By
            <span style={{ color: "aquamarine" }}>{item.delivery_date}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BagItem;

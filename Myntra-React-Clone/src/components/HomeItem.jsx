import { useDispatch, useSelector } from "react-redux";
import { bagActions } from "../store/bagSlice";

const HomeItem = ({ item }) => {
  const bagItems = useSelector((store) => store.bag);
  const dispatch = useDispatch();

  const AddToBag = () => {
    dispatch(bagActions.addToBag(item.id));
  };

  const RemoveFromBag = () => {
    dispatch(bagActions.removeFromBag(item.id));
  };

  let itemFound = bagItems.includes(item.id);

  return (
    <div className="item-card">
      <img src={item.img} />
      <div className="rating">
        {item.rating.stars} ⭐ | {item.rating.noOfReview / 1000}k
      </div>
      <div className="itemComp">{item.company}</div>
      <div className="itemName">{item.item_name}</div>
      <div className="itemPrice">
        <span className="actualPrice">Rs. {item.price.current_price}</span>
        <span className="originalPrice">Rs. {item.price.original_price}</span>
        <span className="discount">({item.price.discount}% OFF)</span>
      </div>
      {itemFound ? (
        <button
          className="addToCart-btn btn btn-danger"
          item-id={item.id}
          onClick={RemoveFromBag}
        >
          Remove
        </button>
      ) : (
        <button className="addToCart-btn" item-id={item.id} onClick={AddToBag}>
          Add to Bag
        </button>
      )}
    </div>
  );
};

export default HomeItem;

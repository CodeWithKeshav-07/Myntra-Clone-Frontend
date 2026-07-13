import { useSelector } from "react-redux";
import BagItem from "../components/BagItem";
import ItemPrice from "../components/ItemPrice";

const Bag = () => {
  const bagItems = useSelector((store) => store.bag);
  const items = useSelector((store) => store.items);
  const finalItems = items.filter((item) => {
    const itemFound = bagItems.includes(item.id);
    return itemFound && item;
  });

  return (
    <main>
      <div className="bag-container">
        <div className="bag-item-wrapper">
          {finalItems.map((item) => (
            <BagItem key={item.id} item={item} />
          ))}
        </div>
        <div className="finalPrice-wrapper">
          {finalItems.length > 0 && <ItemPrice />}
        </div>
      </div>
    </main>
  );
};

export default Bag;

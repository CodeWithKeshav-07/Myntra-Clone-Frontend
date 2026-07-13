import { LuIndianRupee } from "react-icons/lu";
import HomeItem from "../components/HomeItem";
import { useSelector } from "react-redux";

const Home = () => {
  const items = useSelector((store) => store.items);
  console.log(items);

  return (
    <main>
      <div className="hero">
        <div className="offer">
          <div id="price">
            FLAT
            <span>
              <LuIndianRupee />
            </span>
            300 OFF
          </div>
          <p>ON FIRST PURCHASE</p>
        </div>

        <div className="moving-img">
          <img src="IMGs/Desk_Banner.webp" />
        </div>

        <div className="discounts">
          <img src="IMGs/offers.webp" />
        </div>
      </div>

      <div className="item-container">
        {items.map((item) => (
          <HomeItem key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
};

export default Home;

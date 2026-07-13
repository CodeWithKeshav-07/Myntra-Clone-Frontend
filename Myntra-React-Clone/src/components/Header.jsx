import { IoPersonOutline } from "react-icons/io5";
import { FiHeart } from "react-icons/fi";
import { MdOutlineShoppingBag } from "react-icons/md";
import { IoMdSearch } from "react-icons/io";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const bag = useSelector((store) => store.bag);
  console.log(bag);

  return (
    <header id="nav-bar">
      <div className="logo">
        <Link to="/">
          <img src="./IMGs/myntra.webp" alt="myntra-logo" />
        </Link>
      </div>

      <div className="nav-links">
        <a href="#men">MEN</a>
        <a href="#women">WOMEN</a>
        <a href="#kids">KIDS</a>
        <a href="#home">HOME</a>
        <a href="#beauty">BEAUTY</a>
        <a href="#genz">GENZ</a>
        <a href="#studio">
          STUDIO<sup>NEW</sup>
        </a>
      </div>

      <div className="search-bar">
        <span>
          <IoMdSearch />
        </span>
        <input placeholder="Search for products,brands and more" />
      </div>

      <div className="action">
        <div className="action-container">
          <IoPersonOutline size="1.2rem" />
          <a href="#" className="action-links">
            <span className="actionVal">Profile</span>
          </a>
        </div>
        <div className="action-container">
          <FiHeart size="1.2rem" />
          <a href="#" className="action-links">
            <span className="actionVal">Wishlist</span>
          </a>
        </div>
        <Link id="display-cnt" className="action-container" to="/bag-items">
          <MdOutlineShoppingBag size="1.2rem" />
          {bag.length > 0 && <sup id="item-cnt">{bag.length}</sup>}
          <span className="actionVal">Bag</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;

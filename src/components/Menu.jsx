import "./Menu.css";

import chickenBiryani from "../assets/chicken-biryani.jpg";
import muttonBiryani from "../assets/mutton-biryani.jpg";
import paneerBiryani from "../assets/paneer-biryani.jpg";
import eggBiryani from "../assets/egg-biryani.jpg";
import vegMeal from "../assets/veg-meal.jpg";
import chickenFry from "../assets/chicken-fry.jpg";
import chicken65 from "../assets/chicken-65.jpg";
import fishFry from "../assets/fish-fry.jpg";

function Menu() {
  return (
    <section className="menu">
      <h2>Our Services</h2>

      <div className="menu-container">
        <div className="menu-box">

          <img src={chickenBiryani} alt="Chicken Biryani" className="menu-icon" />
          <div className="rating">⭐⭐⭐⭐☆</div>
          <h4 className="price">₹200</h4>

          <h3>Chicken Biryani</h3>
          
          <p>Spicy and flavorful chicken biryani</p>
        </div>

        <div className="menu-box">
          <img src={muttonBiryani} alt="Mutton Biryani" className="menu-icon" />
          <div className="rating">⭐⭐⭐⭐⭐</div>
          <h4 className="price">₹250</h4>

          <h3>Mutton Biryani</h3>
          <p>Rich and aromatic mutton biryani</p>
        </div>

        <div className="menu-box">
          <img src={paneerBiryani} alt="Paneer Biryani" className="menu-icon" />
          <div className="rating">⭐⭐⭐☆☆</div>
          <h4 className="price">₹175</h4>

          <h3>Paneer Biryani</h3>
          <p>Delicious vegetarian paneer biryani</p>
        </div>

        <div className="menu-box">
          <img src={eggBiryani} alt="Egg Biryani" className="menu-icon" />
          <div className="rating">⭐⭐⭐⭐☆</div>
          <h4 className="price">₹150</h4>


          <h3>Egg Biryani</h3>
          
          <p>Flavorful biryani made with boiled eggs</p>
        </div>

        <div className="menu-box">
          <img src={vegMeal} alt="Veg Meal" className="menu-icon" />
          <div className="rating">⭐⭐⭐⭐⭐</div>
          <h4 className="price">₹100</h4>

          <h3>Veg Meal</h3>
          <p>Healthy and tasty vegetarian meal</p>
        </div>

        <div className="menu-box">
          <img src={chickenFry} alt="Chicken Fry" className="menu-icon" />
          <div className="rating">⭐⭐⭐⭐☆</div>
           <h4 className="price">₹150</h4>

          <h3>Chicken Fry</h3>
          
          <p>Crispy and spicy chicken fry</p>
        </div>

        <div className="menu-box">
          <img src={chicken65} alt="Chicken 65" className="menu-icon" />
          <div className="rating">⭐⭐⭐☆☆</div>
           <h4 className="price">₹130</h4>

          <h3>Chicken 65</h3>
         
          <p>Classic spicy deep-fried chicken starter</p>
        </div>

        <div className="menu-box">
          <img src={fishFry} alt="Fish Fry" className="menu-icon" />
          <div className="rating">⭐⭐⭐⭐☆</div>
          <h4 className="price">₹275</h4>

          <h3>Fish Fry</h3>
          <p>Fresh fish fried with special spices</p>
        </div>
      </div>
    </section>
  );
}

export default Menu;

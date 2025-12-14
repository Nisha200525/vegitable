import React from "react";
import './Header.css';
import { Link } from "react-router-dom";
function Header(){
    return(
        <header>
      <div className="headerpart">
      <ion-icon name="call-outline"><p>9020304067</p></ion-icon>
      <ion-icon name="mail-open-outline"><p>Vegitable@email.com</p></ion-icon>
      <ion-icon name="location-outline"><p>Navalur,Chennai</p></ion-icon>
      </div>
       
      <div className="headerpart2">
        <div className="veg">
 <h3>VEGFOODS</h3>
        </div>
        
        <ul>
            <li><Link to={'/'}>Home</Link></li>
        <li className="supermenu" ><a href="#">Shop</a>
            <ul className="submenu">
                <li>Shop</li>
                <li>Whishlist</li>
                <li>Single Product</li>
                <li>Cart</li>
                <li>Check Out</li>
            </ul> 
            
        </li>
            <li><Link to={"/About"}>About</Link> </li>
            <li>Blog</li>
            <li><Link to={"Contact"}>Contact</Link></li>
            <li>[0]</li>
            </ul>
      </div>
        </header>
    )
};
export default Header;
import React from "react";
import './Footer.css';

function Footer (){
    return(
<footer>
    <div className="form">
        <div className="form2">
        <h2>Subcribe to our Newsletter</h2>
        <p>Get e-mail updates about our latest shops and special offers
</p>
</div>
<form>
   <input placeholder="Enter email address"/>
   <button type="submit">Subscribe</button>
</form>
    </div>
<div className="footpart">
    <div className="footerpart">
        <div className="vegfoot">
    <h2>Vegetables</h2>
    <p>Far far away, behind the word mountains, <br/>far from the countries<br/> Vokalia and Consonantia.
</p>
</div>
<div className="menu">
<h3>Menu</h3>
  <a href="#">Shop</a>
  <a href="#">About</a>
  <a href="#">Journal</a>
  <a href="#">Contact Us</a>
</div>
<div className="help">
  <h3>Help</h3>
  <p>Shipping Information</p>
  <p>Returns & Exchange</p>
  <p>Terms & Conditions</p>
  <p>Privacy Policy</p>
  <p>FAQs</p>
</div>
<div className="footing">
  <h3>Have a Questions?</h3>
  <p>203 Fake St. Mountain View, San Francisco, California, USA</p>
  <p> 392 3929 210</p>
  <p>	info@yourdomain.com</p>
  </div>
  </div>
  <p style={{textAlign:"center"}}>Copyright ©2025 All rights reserved | This template is made with  by</p>
</div>
</footer>
    )
};
export default Footer;
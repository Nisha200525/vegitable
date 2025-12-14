 import React from "react";
 import Imagee from '../Assets/about.jpg.webp';
 import  './About.css';
 import Btn from '../Btn';
 function About(){
    return(
        <>
        <section className="aboute">
                 
        </section>
         <section >
            <div className="imageeee">
                <div className="contenttt">
                <img src={Imagee} alt="" />
                </div>
                <div className="contentt">
                <h1>Welcome to Vegefoods an eCommerce website</h1>
                <br/>
                <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
                <br/>
                <p>But nothing the copy said could convince her and so it didn’t take long until a few insidious Copy Writers ambushed her,made her drunk with Longe and Parole and dragged her into their agency, where they abused her for their.</p>
                <Btn btn={"Shop Now"} />
                </div>
            </div>
         </section>
      
         <section className="free">
            <h1>“Fresh, healthy vegetables from local farms, delivered with care.”</h1>
         </section>
            {/* <section>
            <div className="con">
                <h4>Testimony</h4>
                <h1>Our satisfied customer says</h1>
                <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in</p>
            </div>
         </section> */}
         <section>
            <div className="delivery">
          
            <div className="icons">
            <i class='bxr  bx-truck'    ></i> 
            <h3>FREE SHIPPING</h3>
            <p>On order over $100</p>
            </div>

             <div className="icons">
           <i class='bxr  bx-carrot'    ></i> 
            <h3>ALWAYS FRESH</h3>
            <p>Product well package</p>
            </div>

             <div className="icons">
            <i class='bxr  bx-medal-star-alt'    ></i>  
            <h3>SUPERIOR QUALITY</h3>
            <p>Quality Products</p>
            </div>

             <div className="icons">
          <i class='bxr  bx-git-compare'    ></i>  
            <h3>SUPPORT</h3>
            <p>24/7 Support</p>
            </div>
           </div>
         </section>
        </>
    )
 };
 export default About;


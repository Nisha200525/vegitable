import React from "react";
import './Home.css';
import  Btn from '../Btn';
import VegImg1 from '../Assets/strawbery.jpg';
import VegImg2 from '../Assets/vegfru.webp';
import VegImg3 from '../Assets/ggggg.jpg';
import VegImg4 from '../Assets/image.webp';
import VegImg5 from '../Assets/vegggtab.jpg';
import VegImg6 from '../Assets/product-1.jpg.webp';
import VegImg7 from '../Assets/product-2.jpg.webp';
import VegImg8 from '../Assets/product-3.jpg.webp';
import VegImg9 from '../Assets/product-4.jpg.webp';
import VegImg10 from '../Assets/product-5.jpg.webp';
import VegImg11 from '../Assets/product-6.jpg.webp';
import VegImg12 from '../Assets/product-7.jpg.webp';
import VegImg13 from '../Assets/product-8.jpg.webp';

function Home(){
    return(
      <>
        <section>
           <div className="home">
            <div className="home2">
            <h1>WE SERVE FRESH VEGEITABLES & FRUITS</h1><br/>
            <p>WE DELIVER ORGANIC VEGETABLES & FRUITS</p><br/>
           <Btn btn={"Shop Now"} />
        </div>
           </div>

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

            <div className="vegquality">
               <div className="vegimg">
                  <div className="imgs">
                     <img src={VegImg1} alt="img1" />
                     <h3>Fruits</h3>
                  </div>
                  <div className="imgs">
                     <img src={VegImg2} alt="img2" />
                     <h3>Vegetables</h3>
                  </div>
               </div>
                  <div className="imgs">
                     <div className="imge">
                        <h2>Vegetables</h2>
                     <p>Protect the health of every home</p>
                     <Btn btn={"Shop now"}/>
                     <img src={VegImg3} alt="img3" />
                     </div>
                  </div>
                 <div className="vegimg">
                  <div className="imgs">
                     <img src={VegImg4} alt="img4" />
                     <h3>Fruits</h3>

                  </div>
                  <div className="imgs">
                     <img src={VegImg5}alt="img5" />
                     <h3>Vegetables</h3>
                  </div>

               </div>
            </div>
            </section>
            <section className="imagep">
            <div className="products">
               <h3>Featured Products</h3>
               <h1>Our Products</h1>
               <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
            </div>

            <div className="image2">
            <div className="imagess">
              <img src={VegImg6} alt="img" />
              <h1>BELL PEPPER</h1>
              <p>$120.0</p>
              </div>
              <div className="imagess">
              <img src={VegImg7} alt="img" />
              <h1>STRAWBERRY</h1>
              <p>$80.0</p>
              </div>
              <div className="imagess">
              <img src={VegImg8} alt="img" />
              <h1>GREEN BEANS</h1>
              <p>$100.0</p>
              </div>
              <div className="imagess">
              <img src={VegImg9} alt="img" />
              <h1>PURPLE CABBAGE</h1>
              <p>$300.0</p>
              </div>
              </div>
              <div className="image2">
              <div className="imagess">
              <img src={VegImg10} alt="img" />
           <h1>TOMATO</h1>
           <p>$90.0</p>
          </div>
          <div className="imagess">
              <img src={VegImg11} alt="img" />
              <h1>BROCOLLI</h1>
              <p>$60.0</p>
              </div>
              <div className="imagess">
              <img src={VegImg12} alt="img" />
              <h1>CARROTS</h1>
              <p>$80.0</p>
              </div>
              <div className="imagess">
              <img src={VegImg13} alt="img" />
              <h1>FRUIT JUICE</h1>
              <p>$80.0</p>
              </div>
</div>


            
        </section>
        </>
    )
};
export default Home;
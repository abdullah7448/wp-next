export default function Footer (){
    return(

        <>
             <footer>
    <div className="container">
        <div className="footer-wrapper">
            <div className="footer-upper-layer">
                <div className="branch-store">
                    {/* <a className="a" href="#">Broadway Store <i class="fa-solid fa-angle-right"></i></a> */}
                    <address className="address">1260 Broadway, San Francisco, CA 94109</address>
                </div>
                <div className="branch-store">
                    {/* <a className="a" href="#">Broadway Store <i class="fa-solid fa-angle-right"></i></a> */}
                    <address className="address">1260 Broadway, San Francisco, CA 94109</address>
                </div>
                <div className="branch-store">
                    {/* <a className="a" href="#">Broadway Store <i class="fa-solid fa-angle-right"></i> </a> */}
                    <address className="address" >1260 Broadway, San Francisco, CA 94109</address>
                </div>
                <div className="branch-store">
                    {/* <a className="a" href="#">Broadway Store <i class="fa-solid fa-angle-right"></i></a> */}
                    <address className="address">1260 Broadway, San Francisco, CA 94109</address>
                </div>
            </div>
            <div className="footer-bottom-layer">
                <div className="links-logo">
                    <div className="footer-logo-wrapper">
                        {/* <img src="./images/mega-electronics-logo.svg" alt="logo"> */}
                    <span className="span">Condimentum adipiscing vel neque dis nam parturient orci at scelerisque.</span>
                    <div className="social-links-wrapper">
                        <p className="title p">
                            Subscribe us
                        </p>
                        <div className="social-icons">
                            <div className="social">
                                {/* <i className="fa-brands fa-facebook-f"></i> */}
                            </div>
                            <div className="social">
                                {/* <i class="fa-brands fa-x-twitter"></i> */}
                            </div>
                            <div className="social">
                                {/* <i class="fa-brands fa-instagram"></i> */}
                            </div>
                            <div className="social">
                                {/* <i class="fa-brands fa-youtube"></i> */}
                            </div>
                            

                        </div>
                    </div>
                    </div>
                </div>
                <div className="links">
                    <p className="title p">
                        Categories
                    </p>
                    <div className="footer-nav">

                    </div>
                </div>
                <div className="links">
                    <p className="p title">
                        Useful Links
                    </p>
                    <div className="footer-nav">
                        
                    </div>
                </div>
                <div className="links">
                    <p className="p title">
                        Useful Links
                    </p>
                    <div className="footer-nav">
                        
                    </div>
                </div>
                <div className="links">
                    <p className="p title">
                        Download App on Mobile:
                    </p>
                    <span className="span">15% discount on your first purchase</span>
                    <div className="app-store">
                        {/* <img src="./images/google-play.svg" alt="">
                        <img src="./images/app-store.svg" alt=""> */}
                    </div>

                        
                    </div>
                </div>
                
            </div>
        </div>
        <div className="footer-end-layer" >
            <span className="span" style={{textAlign:'center', fontSize: '14px', padding: '20px', width: '100%', display: 'inline-block'}}>
                WOODMART © 2025 CREATED BY XTEMOS STUDIO. PREMIUM E-COMMERCE SOLUTIONS.
            </span>
        </div>
    {/* </div> */}
    <div className="header-icons footer-icons-hide" style={{backgroundColor:' white', position: 'fixed', bottom: '0px', zIndex:'2'}}>
        <div className="user">
            {/* <i class="fa-regular fa-heart"></i> */}
            <span className=" span counter">
                0
            </span>
        </div>
        <div className="shuffle">
            {/* <i class="fa-solid fa-shuffle"></i> */}
            <span className=" span counter">
                0
            </span>
        </div>
        <div className="favourite">
            {/* <i class="fa-regular fa-heart"></i> */}
            <span className=" span counter">
                0
            </span>
        </div>
        <div className="cart">
            <div className="icon">
                {/* <i class="fa-solid fa-cart-shopping"></i> */}
                <span className=" span counter">
                    0
                </span>
            </div>
            <span className="span price">$0.00</span>
        </div>
    </div>
  </footer>
        </>
    )
}
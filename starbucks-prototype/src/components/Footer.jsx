function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="footer" className="footer">
      <div className="footer-top">
        <div className="footer-col">
          <h5>About Us</h5>
          <a href="#">Our Company</a>
          <a href="#">Our Coffee</a>
          <a href="#">Stories & News</a>
          <a href="#">Careers</a>
        </div>
        <div className="footer-col">
          <h5>Menu</h5>
          <a href="#menu">Drinks</a>
          <a href="#menu">Food</a>
          <a href="#menu">At Home Coffee</a>
          <a href="#">Merchandise</a>
        </div>
        <div className="footer-col">
          <h5>Starbucks Rewards</h5>
          <a href="#rewards">Join Now</a>
          <a href="#rewards">Sign In</a>
          <a href="#">Starbucks Card</a>
        </div>
        <div className="footer-col">
          <h5>Contact</h5>
          <a href="#">Customer Service</a>
          <a href="#">Store Locator</a>
          <p>this is a prototype site, not the real starbucks :)</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {year} Starbucks Prototype — built for practice, not affiliated with Starbucks Corp.</p>
      </div>
    </footer>
  )
}

export default Footer

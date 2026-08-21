function Hero() {
  return (
    <header id="top" className="hero">
      <div className="hero-text">
        <h4 className="hero-eyebrow">Fall menu is back</h4>
        <h1>
          Your daily cup, <br />
          made just for you
        </h1>
        <p>
          Handcrafted coffee, cozy spots and a rewards program that actually gives back.
          Order ahead and skip the line, or come sit with us a while.
        </p>
        <div className="hero-btns">
          <button className="btn btn-filled big">Order Now</button>
          <button className="btn btn-outline big">Find a Store</button>
        </div>
      </div>

      <div className="hero-img">
        {/* using an emoji placeholder instead of a real image for now */}
        <div className="cup-circle">☕</div>
      </div>
    </header>
  )
}

export default Hero

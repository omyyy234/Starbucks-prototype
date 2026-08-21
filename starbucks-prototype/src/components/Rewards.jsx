function Rewards() {
  return (
    <section id="rewards" className="rewards-section">
      <div className="rewards-inner">
        <div className="rewards-text">
          <h4 className="hero-eyebrow">Starbucks® Rewards</h4>
          <h2>Get more out of every cup</h2>
          <ul className="rewards-list">
            <li>⭐ Earn stars on every order, redeem for free drinks and food</li>
            <li>📱 Order and pay ahead right from the app</li>
            <li>🎂 Free birthday reward, on us every year</li>
            <li>✨ Bonus star challenges and personalized offers</li>
          </ul>
          <button className="btn btn-filled big">Join for Free</button>
        </div>

        <div className="rewards-card">
          <div className="phone-mock">
            <div className="phone-notch"></div>
            <div className="phone-screen">
              <p className="stars-count">240 ★</p>
              <p className="stars-label">stars until your next free drink</p>
              <div className="stars-bar">
                <div className="stars-fill" style={{ width: '60%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Rewards

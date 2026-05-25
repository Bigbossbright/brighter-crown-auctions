"use client"

import { useEffect, useState } from "react"

export default function Home() {

  const [selectedAuction, setSelectedAuction] = useState<any>(null)
  const [showLogin, setShowLogin] = useState(false)
  const [showPayment, setShowPayment] = useState(false)
  const [showAdvertise, setShowAdvertise] = useState(false)
  const [showOTP, setShowOTP] = useState(false)

  const [selectedPayment, setSelectedPayment] = useState("")
  const [phone, setPhone] = useState("")
  const [amount, setAmount] = useState("")
  const [cardNumber, setCardNumber] = useState("")
  const [paypalEmail, setPaypalEmail] = useState("")
  const [search, setSearch] = useState("")

  const [adCompany, setAdCompany] = useState("")
  const [adEmail, setAdEmail] = useState("")

  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [otp, setOtp] = useState("")

  const [darkMode, setDarkMode] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isLoggedIn) {
        setShowLogin(true)
      }
    }, 4000)

    return () => clearTimeout(timer)
  }, [isLoggedIn])

  const auctions = [

  {
    id: 1,
    title: "Toyota Hilux 2018",
    price: "RWF 6,200,000",
    bids: 12,
    time: "23:15:22",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8",
  },

  {
    id: 2,
    title: "iPhone 15 Pro Max",
    price: "RWF 800,000",
    bids: 8,
    time: "02:08:55",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569",
  },

  {
    id: 3,
    title: "Samsung S24 Ultra",
    price: "RWF 150,000",
    bids: 10,
    time: "08:11:40",
    verified: false,
    image:
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf",
  },

  {
    id: 4,
    title: "BMW X5 2020",
    price: "RWF 25,000,000",
    bids: 5,
    time: "48:00:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e",
  },

  {
    id: 5,
    title: "PlayStation 5",
    price: "RWF 105,000",
    bids: 18,
    time: "15:02:11",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },

  {
    id: 6,
    title: "Rolex Watch",
    price: "RWF 80,000",
    bids: 3,
    time: "09:30:00",
    verified: false,
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49",
  },

  {
    id: 7,
    title: "Gaming PC RTX 4090",
    price: "RWF 4,500,000",
    bids: 15,
    time: "04:18:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7",
  },

  {
    id: 8,
    title: "Luxury Sofa Set",
    price: "RWF 900,000",
    bids: 6,
    time: "03:50:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
  },

  {
    id: 9,
    title: "MacBook Pro M3",
    price: "RWF 2,300,000",
    bids: 11,
    time: "06:20:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1517336714739-489689fd1ca8",
  },

  {
    id: 10,
    title: "Canon EOS Camera",
    price: "RWF 700,000",
    bids: 9,
    time: "08:44:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
  },

  {
    id: 11,
    title: "LG Smart TV",
    price: "RWF 750,000",
    bids: 5,
    time: "02:55:00",
    verified: false,
    image:
      "https://images.unsplash.com/photo-1593784991095-a205069470b6",
  },

  {
    id: 12,
    title: "Gaming Chair",
    price: "RWF 180,000",
    bids: 13,
    time: "07:10:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1505843513577-22bb7d21e455",
  },

  {
    id: 13,
    title: "Dell XPS 15",
    price: "RWF 1,450,000",
    bids: 7,
    time: "10:05:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
  },

  {
    id: 14,
    title: "Mountain Bike",
    price: "RWF 300,000",
    bids: 12,
    time: "12:20:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8",
  },

  {
    id: 15,
    title: "AirPods Pro",
    price: "RWF 350,000",
    bids: 16,
    time: "01:20:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46",
  },

  {
    id: 16,
    title: "Office Desk",
    price: "RWF 450,000",
    bids: 5,
    time: "05:00:00",
    verified: false,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
  },

  {
    id: 17,
    title: "Coffee Machine",
    price: "RWF 780,000",
    bids: 14,
    time: "09:45:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6",
  },

  {
    id: 18,
    title: "Drone DJI Mini",
    price: "RWF 1,100,000",
    bids: 4,
    time: "13:10:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f",
  },

  {
    id: 19,
    title: "Huawei MateBook",
    price: "RWF 1,600,000",
    bids: 7,
    time: "06:55:00",
    verified: false,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
  },

  {
    id: 20,
    title: "Toyota Prado TX",
    price: "RWF 44,000,000",
    bids: 9,
    time: "11:30:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7",
  },

  {
    id: 21,
    title: "Mercedes G Wagon",
    price: "RWF 95,000,000",
    bids: 22,
    time: "20:00:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d",
  },

  {
    id: 22,
    title: "HP Gaming Laptop",
    price: "RWF 2,100,000",
    bids: 6,
    time: "04:45:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
  },

  {
    id: 23,
    title: "Apple Watch Ultra",
    price: "RWF 980,000",
    bids: 8,
    time: "03:00:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12",
  },

  {
    id: 24,
    title: "Nike Air Jordan",
    price: "RWF 250,000",
    bids: 17,
    time: "02:35:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
  },

  {
    id: 25,
    title: "Professional DJ Mixer",
    price: "RWF 1,250,000",
    bids: 5,
    time: "14:22:00",
    verified: false,
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f",
  },

  {
    id: 26,
    title: "Luxury Bed Set",
    price: "RWF 3,500,000",
    bids: 4,
    time: "16:45:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
  },

  {
    id: 27,
    title: "GoPro Hero 12",
    price: "RWF 670,000",
    bids: 10,
    time: "08:00:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
  },

  {
    id: 28,
    title: "Yamaha Piano",
    price: "RWF 3,800,000",
    bids: 3,
    time: "18:30:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1514119412350-e174d90d280e",
  },

  {
    id: 29,
    title: "iPad Pro 2025",
    price: "RWF 1,900,000",
    bids: 11,
    time: "07:40:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0",
  },

  {
    id: 30,
    title: "Audi Q8",
    price: "RWF 78,000,000",
    bids: 14,
    time: "22:15:00",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a",
  },

]

  const handleBid = () => {

    if (!isLoggedIn) {
      setShowLogin(true)
      return
    }

    alert("✅ Bid Submitted Successfully!")
    setSelectedAuction(null)
  }

  const handlePublish = () => {
    setShowPayment(true)
  }

  const handlePayment = () => {

    if (!selectedPayment) {
      alert("Choose payment method")
      return
    }

    if (
      (selectedPayment === "MTN" ||
        selectedPayment === "Airtel") &&
      (!phone || !amount)
    ) {
      alert("Enter phone and amount")
      return
    }

    if (selectedPayment === "PayPal" && !paypalEmail) {
      alert("Enter PayPal Email")
      return
    }

    if (selectedPayment === "Card" && !cardNumber) {
      alert("Enter Card Number")
      return
    }

    alert("✅ Payment Successful!")
    setShowPayment(false)
  }

  const handleCreateAccount = () => {

    if (!fullName || !email || !password) {
      alert("Fill all fields")
      return
    }

    setShowOTP(true)

    setTimeout(() => {
      alert("📩 OTP Code Sent To Your Email")
    }, 1000)
  }

  const verifyOTP = () => {

    if (otp.length < 4) {
      alert("Enter Valid OTP")
      return
    }

    alert("✅ Account Verified Successfully!")

    setShowOTP(false)
    setShowLogin(false)
    setIsLoggedIn(true)
  }

  return (

    <main className={`${darkMode ? "bg-[#020817] text-white" : "bg-[#f4f7fb] text-gray-900"} min-h-screen font-sans transition-all`}>

      {/* NAVBAR */}

      <nav className="bg-[#071739] text-white px-10 py-5 flex justify-between items-center shadow-2xl sticky top-0 z-40">

        <div>

          <h1 className="text-3xl font-extrabold text-yellow-400">
            Brighter Crown Auctions
          </h1>

          <p className="text-sm text-gray-300 mt-1">
            Premium Online Auctions Platform
          </p>

        </div>

        <div className="flex gap-8 items-center font-semibold">

          <a href="#" className="hover:text-yellow-400 transition">
            Home
          </a>

          <a href="#" className="hover:text-yellow-400 transition">
            Cars
          </a>

          <a href="#" className="hover:text-yellow-400 transition">
            Electronics
          </a>

          <a href="#" className="hover:text-yellow-400 transition">
            Luxury
          </a>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-white/10 px-5 py-3 rounded-2xl"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <button
            onClick={() => setShowLogin(true)}
            className="bg-yellow-400 hover:bg-yellow-300 text-black px-6 py-3 rounded-2xl font-bold transition"
          >
            {isLoggedIn ? "✅ Logged In" : "Login"}
          </button>

        </div>

      </nav>

      {/* HERO */}

      <section
        className="h-[420px] bg-cover bg-center relative flex items-center justify-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1500530855697-b586d89ba3ee)",
        }}
      >

        <div className="absolute inset-0 bg-black/75"></div>

        <div className="relative z-10 text-center px-5">

          <div className="bg-yellow-400 text-black inline-block px-5 py-2 rounded-full font-bold mb-6">
            🔥 LIVE AUCTIONS EVERYDAY
          </div>

          <h1 className="text-6xl font-extrabold text-white leading-tight">
            Bid & Win Premium Auctions
          </h1>

          <p className="text-2xl text-gray-200 mt-6">
            Cars • Electronics • Luxury Items • Real Time Bidding
          </p>

          <div className="flex gap-4 justify-center mt-10 flex-wrap">

            <button className="bg-yellow-400 hover:bg-yellow-300 text-black px-8 py-4 rounded-2xl font-bold text-lg">
              🚀 Start Bidding
            </button>

            <button
              onClick={() => setShowAdvertise(true)}
              className="bg-white/10 border border-white/20 backdrop-blur-md text-white px-8 py-4 rounded-2xl font-bold text-lg"
            >
              📢 Advertise Business
            </button>

          </div>

        </div>

      </section>

      {/* CONTENT */}

      <section className="grid md:grid-cols-4 gap-10 p-10">

        {/* LEFT */}

        <div className="md:col-span-3">

          <div className="flex justify-between items-center mb-6 flex-wrap gap-4">

            <h2 className="text-4xl font-extrabold text-[#071739] dark:text-white">
              Hot Auctions
            </h2>

            <div className="bg-red-600 text-white px-5 py-3 rounded-2xl font-bold shadow-xl">
              🔴 Live Auctions
            </div>

          </div>

          <input
            type="text"
            placeholder="Search auctions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border bg-white text-black w-full p-5 rounded-2xl mb-8 shadow-lg outline-none focus:ring-4 focus:ring-blue-200"
          />

          <div className="grid xl:grid-cols-2 gap-8">

            {auctions
              .filter((auction) =>
                auction.title
                  .toLowerCase()
                  .includes(search.toLowerCase())
              )
              .map((auction) => (

                <div
                  key={auction.id}
                  className="bg-white rounded-[28px] shadow-2xl overflow-hidden border border-gray-200 hover:scale-[1.01] transition duration-300"
                >

                  <div className="relative">

                    <img
                      src={auction.image}
                      className="w-full h-[250px] object-cover"
                    />

                    <div className="absolute top-4 left-4 bg-black/85 text-white px-4 py-2 rounded-xl font-bold">
                      🔥 LIVE BID
                    </div>

                    {auction.verified && (
                      <div className="absolute top-4 right-4 bg-green-600 text-white px-4 py-2 rounded-xl font-bold">
                        ✔ Verified
                      </div>
                    )}

                  </div>

                  <div className="p-7">

                    <div className="flex gap-3 flex-wrap mb-4">

                      <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold">
                        📍 {auction.location}
                      </div>

                      <div className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-bold">
                        🏷 {auction.category}
                      </div>

                    </div>

                    <h2 className="text-3xl font-extrabold text-[#071739]">
                      {auction.title}
                    </h2>

                    <p className="text-3xl mt-5 font-extrabold text-blue-950">
                      {auction.price}
                    </p>

                    <div className="flex gap-4 mt-6 flex-wrap">

                      <div className="bg-orange-100 text-orange-700 px-5 py-3 rounded-2xl font-bold">
                        🔥 {auction.bids} Bids
                      </div>

                      <div className="bg-red-100 text-red-600 px-5 py-3 rounded-2xl font-bold">
                        ⏰ {auction.time}
                      </div>

                    </div>

                    <div className="flex gap-4 mt-8 flex-wrap">

                      <button
                        onClick={() => setSelectedAuction(auction)}
                        className="bg-red-600 hover:bg-red-700 text-white px-7 py-4 rounded-2xl font-bold transition"
                      >
                        ⚡ Place Bid
                      </button>

                      <button
                        onClick={handlePublish}
                        className="bg-[#071739] hover:bg-[#0b2455] text-white px-7 py-4 rounded-2xl font-bold transition"
                      >
                        💰 Pay & Publish
                      </button>

                    </div>

                  </div>

                </div>

              ))}

          </div>

        </div>

        {/* SIDEBAR */}

        <div className="space-y-8">

          <div className="bg-gradient-to-br from-[#071739] to-[#0d2d66] rounded-[30px] p-8 text-white shadow-2xl">

            <h2 className="text-3xl font-extrabold">
              📊 Platform Stats
            </h2>

            <div className="grid grid-cols-2 gap-5 mt-8">

              <div className="bg-white/10 rounded-2xl p-5">
                <h2 className="text-4xl font-extrabold">
                  12K+
                </h2>

                <p className="mt-2 text-gray-300">
                  Users
                </p>
              </div>

              <div className="bg-white/10 rounded-2xl p-5">
                <h2 className="text-4xl font-extrabold">
                  950+
                </h2>

                <p className="mt-2 text-gray-300">
                  Auctions
                </p>
              </div>

            </div>

          </div>

          <div className="bg-white rounded-[30px] shadow-2xl p-8">

            <h2 className="text-3xl font-extrabold text-[#071739] mb-8">
              💳 Seller Fees
            </h2>

            <div className="bg-blue-50 p-6 rounded-3xl">

              <p className="text-xl font-bold text-blue-950">
                Publishing Fee
              </p>

              <p className="text-5xl font-extrabold text-red-600 mt-3">
                3%
              </p>

            </div>

            <div className="bg-yellow-50 p-6 rounded-3xl mt-6">

              <p className="text-xl font-bold text-yellow-800">
                Sold Commission
              </p>

              <p className="text-5xl font-extrabold text-yellow-600 mt-3">
                5%
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* BID MODAL */}

      {selectedAuction && (

        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">

          <div className="bg-white p-10 rounded-[30px] w-full max-w-[430px] shadow-2xl">

            <h2 className="text-4xl font-extrabold text-[#071739]">
              Place Your Bid
            </h2>

            <p className="mt-4 text-gray-600">
              {selectedAuction.title}
            </p>

            <input
              type="number"
              placeholder="Enter your bid"
              className="border w-full p-5 rounded-2xl mt-8 outline-none focus:ring-4 focus:ring-red-200"
            />

            <button
              onClick={handleBid}
              className="bg-red-600 hover:bg-red-700 text-white w-full py-5 rounded-2xl mt-6 text-xl font-extrabold transition"
            >
              Submit Bid
            </button>

            <button
              onClick={() => setSelectedAuction(null)}
              className="mt-5 w-full text-gray-500"
            >
              Close
            </button>

          </div>

        </div>

      )}

      {/* PAYMENT */}

      {showPayment && (

        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">

          <div className="bg-white w-full max-w-[560px] p-10 rounded-[30px] shadow-2xl">

            <h2 className="text-4xl font-extrabold text-center text-[#071739]">
              Payment Gateway
            </h2>

            <div className="grid grid-cols-2 gap-4 mt-8">

              <button
                onClick={() => setSelectedPayment("MTN")}
                className="border p-5 rounded-2xl font-extrabold"
              >
                📱 MTN MoMo
              </button>

              <button
                onClick={() => setSelectedPayment("Airtel")}
                className="border p-5 rounded-2xl font-extrabold"
              >
                📲 Airtel Money
              </button>

              <button
                onClick={() => setSelectedPayment("PayPal")}
                className="border p-5 rounded-2xl font-extrabold"
              >
                💳 PayPal
              </button>

              <button
                onClick={() => setSelectedPayment("Card")}
                className="border p-5 rounded-2xl font-extrabold"
              >
                💳 Visa / Mastercard
              </button>

            </div>

            {(selectedPayment === "MTN" ||
              selectedPayment === "Airtel") && (

              <div className="space-y-4 mt-6">

                <input
                  type="text"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="border w-full p-5 rounded-2xl"
                />

                <input
                  type="number"
                  placeholder="Amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="border w-full p-5 rounded-2xl"
                />

              </div>

            )}

            {selectedPayment === "PayPal" && (

              <input
                type="email"
                placeholder="PayPal Email"
                value={paypalEmail}
                onChange={(e) => setPaypalEmail(e.target.value)}
                className="border w-full p-5 rounded-2xl mt-6"
              />

            )}

            {selectedPayment === "Card" && (

              <input
                type="text"
                placeholder="Card Number"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                className="border w-full p-5 rounded-2xl mt-6"
              />

            )}

            <button
              onClick={handlePayment}
              className="bg-[#071739] text-white w-full py-5 rounded-2xl mt-8 text-xl font-extrabold"
            >
              Confirm Payment
            </button>

          </div>

        </div>

      )}

      {/* LOGIN */}

      {showLogin && (

        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4">

          <div className="bg-white w-full max-w-[450px] p-10 rounded-[30px] shadow-2xl">

            <h2 className="text-4xl font-extrabold text-[#071739] text-center">
              Create Account
            </h2>

            <p className="text-center text-gray-500 mt-3">
              Continue To Access Auctions
            </p>

            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="border w-full p-5 rounded-2xl mt-8"
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border w-full p-5 rounded-2xl mt-5"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border w-full p-5 rounded-2xl mt-5"
            />

            <button
              onClick={handleCreateAccount}
              className="bg-[#071739] hover:bg-[#0b2455] text-white w-full py-5 rounded-2xl mt-8 text-xl font-extrabold transition"
            >
              🚀 Create Account
            </button>

            <button
              onClick={() => setShowLogin(false)}
              className="w-full mt-5 text-gray-500"
            >
              Continue As Guest
            </button>

          </div>

        </div>

      )}

      {/* OTP */}

      {showOTP && (

        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4">

          <div className="bg-white w-full max-w-[420px] p-10 rounded-[30px] shadow-2xl">

            <h2 className="text-4xl font-extrabold text-center text-[#071739]">
              Verify OTP
            </h2>

            <p className="text-center text-gray-500 mt-3">
              Enter verification code sent to your email
            </p>

            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="border w-full p-5 rounded-2xl mt-8 text-center text-2xl tracking-[10px]"
            />

            <button
              onClick={verifyOTP}
              className="bg-green-600 hover:bg-green-700 text-white w-full py-5 rounded-2xl mt-8 text-xl font-extrabold"
            >
              ✅ Verify Account
            </button>

          </div>

        </div>

      )}

    </main>

  )

}
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-base-100">
      {/* Navbar */}
      <div className="navbar bg-base-100 z-50 shadow-lg sticky top-0">
        <div className="flex-1">
          <Link to={"/"} className="btn btn-ghost normal-case text-xl">
            🎂 CakeShop
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <div className="hero min-h-[80vh] bg-base-200">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <img
            src="https://t4.ftcdn.net/jpg/03/08/40/43/360_F_308404381_LqyMIXDPOR6Ut1TqE2cJRQdxomGsQegc.webp"
            className="max-w-sm rounded-lg shadow-2xl"
            alt="cake"
          />
          <div>
            <h1 className="text-5xl font-bold">Delicious Cakes, Easy Management!</h1>
            <p className="py-6">
              Add new cake orders, keep them organized, and let your staff mark them as prepared — all from one simple
              system designed for local bakeries.
            </p>
            <Link to={"/login"} className="btn btn-primary btn-outline">
              Get Started
            </Link>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="py-10 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">Why CakeShop?</h2>
        <p className="text-lg">
          Running a cake shop should be about baking, not managing messy papers. Our system helps you keep track of
          every order, update status with a click, and make sure no cake is left behind.
        </p>
      </div>

      {/* Features Section */}
      <div className="p-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card bg-base-200 shadow-xl">
            <div className="card-body">
              <h3 className="card-title">📝 Add Orders</h3>
              <p>Easily add cake orders with details like flavor, size, and customer name.</p>
            </div>
          </div>
          <div className="card bg-base-200 shadow-xl">
            <div className="card-body">
              <h3 className="card-title">📋 Order Tracking</h3>
              <p>All orders are stored in an array of objects for clear, real-time tracking.</p>
            </div>
          </div>
          <div className="card bg-base-200 shadow-xl">
            <div className="card-body">
              <h3 className="card-title">👨‍🍳 Staff Updates</h3>
              <p>Staff can log in and mark cakes as pending, in progress, or completed.</p>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="p-10 bg-base-200">
        <h2 className="text-3xl font-bold text-center mb-10">With us, Keep Your Cakes and Orders Sweetly Organized.</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-5xl mb-4">🛒</div>
            <h3 className="font-bold text-lg">Step 1: Add Order</h3>
            <p>Customer places an order and it gets added to the system.</p>
          </div>
          <div>
            <div className="text-5xl mb-4">📂</div>
            <h3 className="font-bold text-lg">Step 2: Track</h3>
            <p>Orders are visible to staff in one central list.</p>
          </div>
          <div>
            <div className="text-5xl mb-4">✅</div>
            <h3 className="font-bold text-lg">Step 3: Update Status</h3>
            <p>Staff update cake status as pending → in progress → completed.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

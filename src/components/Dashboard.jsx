import { useState, useEffect } from "react";
import ordersData from "../data/orders.json"; // adjust path
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import toast from "react-hot-toast";

const Dashboard = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const cookie = Cookies.get("auth");

    if (!cookie) {
      toast.error("unauthorised to view this page");
      navigate("/login");
    }
  }, []);
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null); // for modal
  const [formData, setFormData] = useState({
    customerName: "",
    contact: "",
    flavor: "",
    sizeKg: "",
    instructions: "",
  });

  // Load orders from localStorage or initial JSON
  useEffect(() => {
    const savedOrders = localStorage.getItem("orders");
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      setOrders(ordersData);
      localStorage.setItem("orders", JSON.stringify(ordersData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  // Form handlers
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newOrder = {
      id: Date.now(),
      customerData: {
        name: formData.customerName,
        phone: formData.phone,
        email: formData.email,
        address: formData.address,
      },
      cakeDetails: {
        flavor: formData.flavor,
        sizeKg: formData.sizeKg,
        layers: formData.layers,
        shape: formData.shape,
        instructions: formData.instructions,
      },
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    setOrders([newOrder, ...orders]);

    // Reset the form
    setFormData({
      customerName: "",
      phone: "",
      email: "",
      address: "",
      flavor: "",
      sizeKg: "",
      layers: "",
      shape: "",
      instructions: "",
    });
  };

  // Update status in modal
  const updateStatus = (status) => {
    setOrders(orders.map((order) => (order.id === selectedOrder.id ? { ...order, status } : order)));
    setSelectedOrder({ ...selectedOrder, status });
  };

  return (
    <div className="min-h-screen bg-base-100 p-6">
      <h1 className="text-4xl font-bold text-center mb-8">🍰 Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Add Order Form */}
        <div className="lg:col-span-1">
          <div className="card bg-base-200 shadow-xl p-6 sticky top-6">
            <h2 className="text-2xl font-bold mb-4">Add New Order</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Customer Info */}
              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                placeholder="Customer Name"
                className="input input-bordered w-full"
                required
              />
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="input input-bordered w-full"
                required
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="input input-bordered w-full"
              />
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Address"
                className="input input-bordered w-full"
              />

              {/* Cake Details */}
              <input
                type="text"
                name="flavor"
                value={formData.flavor}
                onChange={handleChange}
                placeholder="Cake Flavor"
                className="input input-bordered w-full"
                required
              />
              <input
                type="number"
                name="sizeKg"
                value={formData.sizeKg}
                onChange={handleChange}
                placeholder="Size in Kg"
                className="input input-bordered w-full"
                required
              />
              <input
                type="number"
                name="layers"
                value={formData.layers}
                onChange={handleChange}
                placeholder="Number of Layers"
                className="input input-bordered w-full"
              />
              <input
                type="text"
                name="shape"
                value={formData.shape}
                onChange={handleChange}
                placeholder="Shape (Round, Square, etc.)"
                className="input input-bordered w-full"
              />
              <textarea
                name="instructions"
                value={formData.instructions}
                onChange={handleChange}
                placeholder="Special Instructions"
                className="textarea textarea-bordered w-full"
              />

              <button type="submit" className="btn btn-primary w-full">
                Add Order
              </button>
            </form>
          </div>
        </div>

        {/* Orders List */}
        <div className="lg:col-span-2 max-h-[90vh] overflow-y-auto space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="card bg-base-200 shadow hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              onClick={() => {
                console.log(order);
                setSelectedOrder(order);
              }}
            >
              <div className="card-body">
                <h3 className="card-title flex justify-between items-center">
                  Order #{order.id}
                  <span
                    className={`badge ${
                      order.status === "pending"
                        ? "badge-warning"
                        : order.status === "in-progress"
                        ? "badge-info"
                        : "badge-success"
                    }`}
                  >
                    {order.status}
                  </span>
                </h3>
                <p>
                  <strong>Customer:</strong> {order.customerData?.name}
                </p>
                <p>
                  <strong>Flavor:</strong> {order.cakeDetails?.flavor}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedOrder && (
        <div className="modal modal-open">
          <div className="modal-box relative max-w-2xl">
            <button className="btn btn-sm btn-circle absolute right-2 top-2" onClick={() => setSelectedOrder(null)}>
              ✕
            </button>
            <h3 className="text-2xl font-bold mb-6 text-center">Order #{selectedOrder.id}</h3>

            {/* Customer Info */}
            <div className="border-b border-gray-300 pb-4 mb-4">
              <h4 className="text-lg font-semibold mb-2">👤 Customer Info</h4>
              <p>
                <strong>Name:</strong> {selectedOrder.customerData.name}
              </p>
              <p>
                <strong>Phone:</strong> {selectedOrder.customerData.phone}
              </p>
              <p>
                <strong>Email:</strong> {selectedOrder.customerData.email}
              </p>
              <p>
                <strong>Address:</strong> {selectedOrder.customerData.address}
              </p>
            </div>

            {/* Cake Details */}
            <div className="border-b border-gray-300 pb-4 mb-4">
              <h4 className="text-lg font-semibold mb-2">🍰 Cake Details</h4>
              <p>
                <strong>Flavor:</strong> {selectedOrder.cakeDetails.flavor}
              </p>
              <p>
                <strong>Size:</strong> {selectedOrder.cakeDetails.size} Kg
              </p>
              <p>
                <strong>Layers:</strong> {selectedOrder.cakeDetails.layers}
              </p>
              <p>
                <strong>Shape:</strong> {selectedOrder.cakeDetails.shape}
              </p>
              <p>
                <strong>Instructions:</strong> {selectedOrder.cakeDetails.instructions || "None"}
              </p>
            </div>

            {/* Status */}
            <div className="text-center">
              <p className="mb-2">
                <strong>Status:</strong>{" "}
                <span
                  className={`badge ${
                    selectedOrder.status === "pending"
                      ? "badge-warning"
                      : selectedOrder.status === "in-progress"
                      ? "badge-info"
                      : "badge-success"
                  }`}
                >
                  {selectedOrder.status}
                </span>
              </p>
              <div className="flex justify-center gap-3">
                <button className="btn btn-warning btn-sm" onClick={() => updateStatus("pending")}>
                  Pending
                </button>
                <button className="btn btn-info btn-sm" onClick={() => updateStatus("in-progress")}>
                  In-Progress
                </button>
                <button className="btn btn-success btn-sm" onClick={() => updateStatus("completed")}>
                  Completed
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

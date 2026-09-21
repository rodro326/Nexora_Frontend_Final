import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Phone,
  User,
  ShoppingBag,
  CheckCircle2,
  Truck,
  Wrench,
  Building2,
  ShieldCheck,
  Zap,
  ChevronDown,
} from "lucide-react";

export default function Checkout() {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const [district, setDistrict] = useState("");
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [errors, setErrors] = useState({});

  // =====================================================
  // AVAILABLE DISTRICTS
  // =====================================================

  const districts = [
    "Dhaka",
    "Gazipur",
    "Narayanganj",
    "Mymensingh",
    "Tangail",
    "Narsingdi",
    "Munshiganj",
  ];

  // =====================================================
  // LOAD CART + USER
  // =====================================================

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem("molla_cart");
      const storedUser = localStorage.getItem("user");

      const parsedCart = storedCart
        ? JSON.parse(storedCart)
        : [];

      setCart(Array.isArray(parsedCart) ? parsedCart : []);

      if (storedUser) {
        try {
          const user = JSON.parse(storedUser);

          setFormData((prev) => ({
            ...prev,
            name: user.name || user.full_name || "",
            phone:
              user.phone ||
              user.phone_number ||
              "",
          }));
        } catch (error) {
          console.error(
            "Failed to read user data:",
            error
          );
        }
      }
    } catch (error) {
      console.error(
        "Failed to load checkout data:",
        error
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // =====================================================
  // PRICE CALCULATION
  // =====================================================

  const subtotal = useMemo(() => {
    return cart.reduce((total, item) => {
      const price = Number(
        item.discount_price ??
          item.discountPrice ??
          item.price ??
          0
      );

      const quantity = Number(
        item.quantity || 1
      );

      return total + price * quantity;
    }, 0);
  }, [cart]);

  // =====================================================
  // TOTAL QUANTITY
  // =====================================================

  const totalQuantity = useMemo(() => {
    return cart.reduce((total, item) => {
      return total + Number(item.quantity || 0);
    }, 0);
  }, [cart]);

  // =====================================================
  // DISTRICT CHANGE
  //
  // Dhaka       -> Inside Dhaka
  // Others      -> Outside Dhaka
  // =====================================================

  const handleDistrictChange = (e) => {
    const selectedDistrict = e.target.value;

    setDistrict(selectedDistrict);

    if (selectedDistrict === "Dhaka") {
      setDeliveryLocation("inside");
    } else if (selectedDistrict) {
      setDeliveryLocation("outside");
    } else {
      setDeliveryLocation("");
    }

    setErrors((prev) => ({
      ...prev,
      district: "",
      delivery: "",
    }));
  };

  // =====================================================
  // DELIVERY FEE
  //
  // Inside Dhaka:
  // 1-2  = 800
  // 3-5  = 1000
  // 6-10 = 1500
  //
  // Outside Dhaka:
  // 1-2  = 1800
  // 3-5  = 2200
  // 6-10 = 3000
  //
  // 11+ = Custom
  // =====================================================

  const deliveryFee = useMemo(() => {
    if (totalQuantity > 10) {
      return null;
    }

    if (deliveryLocation === "inside") {
      if (totalQuantity <= 2) {
        return 800;
      }

      if (totalQuantity <= 5) {
        return 1000;
      }

      if (totalQuantity <= 10) {
        return 1500;
      }
    }

    if (deliveryLocation === "outside") {
      if (totalQuantity <= 2) {
        return 1800;
      }

      if (totalQuantity <= 5) {
        return 2200;
      }

      if (totalQuantity <= 10) {
        return 3000;
      }
    }

    return 0;
  }, [deliveryLocation, totalQuantity]);

  // =====================================================
  // FINAL TOTAL
  // =====================================================

  const total =
    subtotal + Number(deliveryFee || 0);

  // =====================================================
  // HANDLERS
  // =====================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // =====================================================
  // VALIDATION
  // =====================================================

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone =
        "Please enter your phone number.";
    } else if (
      formData.phone.trim().length < 10
    ) {
      newErrors.phone =
        "Please enter a valid phone number.";
    }

    if (!district) {
      newErrors.district =
        "Please select your district.";
    }

    if (!formData.address.trim()) {
      newErrors.address =
        "Please enter your delivery address.";
    }

    if (!deliveryLocation) {
      newErrors.delivery =
        "Please select your delivery location.";
    }

    if (totalQuantity > 10) {
      newErrors.delivery =
        "Delivery charge for more than 10 items will be confirmed separately.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // =====================================================
  // CONFIRM ORDER
  // =====================================================

  const handleConfirmOrder = () => {
    if (!validateForm()) return;

    if (cart.length === 0) return;

    const checkoutData = {
      customer: {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
      },

      delivery: {
        location: deliveryLocation,
        fee: deliveryFee,
      },

      installation: {
        fee: 0,
        status: "Free",
      },

      items: cart,

      subtotal,

      deliveryFee,

      total,
    };

    localStorage.setItem(
      "molla_checkout",
      JSON.stringify(checkoutData)
    );

    navigate("/payment");
  };

  // =====================================================
  // FORMAT MONEY
  // =====================================================

  const formatMoney = (amount) =>
    `৳${Number(amount || 0).toLocaleString(
      "en-US"
    )}`;

  // =====================================================
  // EMPTY CART
  // =====================================================

  if (!loading && cart.length === 0) {
    return (
      <div className="ck-page">
        <Styles />

        <div className="ck-empty-wrap">
          <div className="ck-empty-card">
            <div className="ck-empty-topbar" />

            <div className="ck-empty-body">
              <div className="ck-empty-iconwrap">
                <ShoppingBag
                  size={32}
                  strokeWidth={1.8}
                  className="ck-icon-amber"
                />
              </div>

              <h1 className="ck-empty-title">
                Your cart is empty
              </h1>

              <p className="ck-empty-desc">
                Add some products to your cart
                before proceeding to checkout.
              </p>

              <button
                type="button"
                onClick={() =>
                  navigate("/shop")
                }
                className="ck-btn ck-btn--dark ck-empty-btn"
              >
                Continue shopping
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="ck-loading-page">
        <Styles />

        <div className="ck-loading-card">
          <div className="ck-spinner" />

          <p className="ck-loading-title">
            Loading checkout
          </p>

          <p className="ck-loading-sub">
            Just a moment.
          </p>
        </div>
      </div>
    );
  }

  // =====================================================
  // CHECKOUT PAGE
  // =====================================================

  return (
    <div className="ck-page">
      <Styles />

      {/* HEADER */}

      <header className="ck-header">
        <div className="ck-header__inner">
          <button
            type="button"
            onClick={() => navigate("/cart")}
            className="ck-backbtn"
          >
            <ArrowLeft
              size={17}
              className="ck-backbtn__icon"
            />

            <span>Back to cart</span>
          </button>

          <div className="ck-headrow">
            <div>
              <div className="ck-securebadge">
                <ShieldCheck size={13} />
                Secure checkout
              </div>

              <h1 className="ck-title">
                Checkout
              </h1>

              <p className="ck-subtitle">
                Enter your delivery details to
                continue with your order.
              </p>
            </div>

            {/* STEP METER */}

            <div className="ck-stepmeter">
              <div className="ck-stepmeter__row">
                <span className="ck-stepmeter__active">
                  <Zap
                    size={13}
                    className="ck-zap"
                  />
                  Delivery
                </span>

                <span className="ck-stepmeter__inactive">
                  Payment
                </span>
              </div>

              <div className="ck-stepmeter__track">
                <div className="ck-stepmeter__fill" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN */}

      <main className="ck-main">
        <div className="ck-grid">

          {/* LEFT COLUMN */}

          <div className="ck-left">

            {/* DELIVERY INFORMATION */}

            <section className="ck-card">
              <div className="ck-card__head">
                <div className="ck-card__iconwrap ck-card__iconwrap--dark">
                  <User size={19} />
                </div>

                <div>
                  <h2 className="ck-card__title">
                    Delivery information
                  </h2>

                  <p className="ck-card__subtitle">
                    Where should we deliver your
                    order?
                  </p>
                </div>
              </div>

              <div className="ck-card__body">

                <div className="ck-formrow2">

                  {/* NAME */}

                  <div>
                    <label className="ck-label">
                      Full name
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className={`ck-input ${
                        errors.name
                          ? "ck-input--error"
                          : ""
                      }`}
                    />

                    {errors.name && (
                      <p className="ck-error">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* PHONE */}

                  <div>
                    <label className="ck-label">
                      Phone number
                    </label>

                    <div className="ck-inputicon-wrap">
                      <Phone
                        size={17}
                        className={`ck-inputicon ${
                          errors.phone
                            ? "ck-inputicon--error"
                            : ""
                        }`}
                      />

                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder=""
                        className={`ck-input ck-input--iconpad ${
                          errors.phone
                            ? "ck-input--error"
                            : ""
                        }`}
                      />
                    </div>

                    {errors.phone && (
                      <p className="ck-error">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* DISTRICT */}

                <div className="ck-districtfield">
                  <label className="ck-label">
                    Select district
                  </label>

                  <div className="ck-select-wrap">
                    <MapPin
                      size={17}
                      className={`ck-selecticon ${
                        errors.district
                          ? "ck-selecticon--error"
                          : ""
                      }`}
                    />

                    <select
                      value={district}
                      onChange={handleDistrictChange}
                      className={`ck-select ${
                        errors.district
                          ? "ck-select--error"
                          : ""
                      }`}
                    >
                      <option value="">
                        Select district
                      </option>

                      {districts.map(
                        (item) => (
                          <option
                            key={item}
                            value={item}
                          >
                            {item}
                          </option>
                        )
                      )}
                    </select>

                    <ChevronDown
                      size={17}
                      className="ck-selectarrow"
                    />
                  </div>

                  {errors.district && (
                    <p className="ck-error">
                      {errors.district}
                    </p>
                  )}
                </div>

                {/* ADDRESS */}

                <div className="ck-addressfield">
                  <label className="ck-label">
                    Delivery address
                  </label>

                  <div className="ck-inputicon-wrap">
                    <MapPin
                      size={17}
                      className={`ck-inputicon ck-inputicon--top ${
                        errors.address
                          ? "ck-inputicon--error"
                          : ""
                      }`}
                    />

                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="House / road / area / city"
                      rows={4}
                      className={`ck-textarea ${
                        errors.address
                          ? "ck-input--error"
                          : ""
                      }`}
                    />
                  </div>

                  {errors.address && (
                    <p className="ck-error">
                      {errors.address}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* DELIVERY LOCATION */}

            <section className="ck-card">
              <div className="ck-card__head">
                <div className="ck-card__iconwrap ck-card__iconwrap--dark">
                  <Truck size={19} />
                </div>

                <div>
                  <h2 className="ck-card__title">
                    Delivery location
                  </h2>

                  <p className="ck-card__subtitle">
                    Delivery area is based on
                    your selected district
                  </p>
                </div>
              </div>

              <div className="ck-card__body">

                {/* TOTAL QUANTITY */}

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "12px 14px",
                    background: "#fafaf9",
                    border: "1px solid #e7e5e4",
                    borderRadius: "10px",
                    fontSize: "13px",
                    color: "#64748b",
                  }}
                >
                  <span>
                    Total quantity
                  </span>

                  <strong
                    style={{
                      color: "#0f172a",
                      fontSize: "14px",
                    }}
                  >
                    {totalQuantity}
                  </strong>
                </div>

                {/* LOCATION OPTIONS */}

                <div className="ck-locrow">

                  {[
                    {
                      key: "inside",
                      label: "Inside Dhaka",
                      note:
                        district === "Dhaka"
                          ? "Dhaka district"
                          : "Available for Dhaka",
                      fee:
                        totalQuantity <= 2
                          ? 800
                          : totalQuantity <= 5
                          ? 1000
                          : totalQuantity <= 10
                          ? 1500
                          : 0,
                      icon: Building2,
                    },

                    {
                      key: "outside",
                      label: "Outside Dhaka",
                      note:
                        "Selected outside district",
                      fee:
                        totalQuantity <= 2
                          ? 1800
                          : totalQuantity <= 5
                          ? 2200
                          : totalQuantity <= 10
                          ? 3000
                          : 0,
                      icon: Truck,
                    },
                  ].map((opt) => {
                    const Icon = opt.icon;

                    const active =
                      deliveryLocation ===
                      opt.key;

                    return (
                      <div
                        key={opt.key}
                        className={`ck-locopt ${
                          active
                            ? "ck-locopt--active"
                            : ""
                        } ${
                          !active
                            ? "ck-locopt--disabled"
                            : ""
                        }`}
                      >
                        <div className="ck-locopt__left">

                          <div
                            className={`ck-radio ${
                              active
                                ? "ck-radio--active"
                                : ""
                            }`}
                          >
                            {active && (
                              <div className="ck-radio__dot" />
                            )}
                          </div>

                          <div
                            className={`ck-locopt__iconwrap ${
                              active
                                ? "ck-locopt__iconwrap--active"
                                : ""
                            }`}
                          >
                            <Icon size={18} />
                          </div>

                          <div className="ck-locopt__text">
                            <p className="ck-locopt__label">
                              {opt.label}
                            </p>

                            <p className="ck-locopt__note">
                              {opt.note}
                            </p>
                          </div>
                        </div>

                        <span className="ck-locopt__fee">
                          {totalQuantity > 10
                            ? "Custom"
                            : formatMoney(
                                opt.fee
                              )}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {district && (
                  <div className="ck-selecteddistrict">
                    <MapPin size={15} />

                    <span>
                      Delivery district:
                    </span>

                    <strong>
                      {district}
                    </strong>
                  </div>
                )}

                {errors.delivery && (
                  <div className="ck-deliveryerror">
                    <span className="ck-deliveryerror__dot" />

                    {errors.delivery}
                  </div>
                )}
              </div>
            </section>

            {/* INSTALLATION SERVICE */}

            <section className="ck-installcard">
              <div className="ck-installcard__iconwrap">
                <Wrench size={19} />
              </div>

              <div className="ck-installcard__text">
                <div className="ck-installcard__toprow">
                  <h3 className="ck-installcard__title">
                    Installation service
                  </h3>

                  <span className="ck-freebadge">
                    Free
                  </span>
                </div>

                <p className="ck-installcard__desc">
                  Professional installation is
                  included at no extra cost.
                </p>
              </div>
            </section>

            {/* SECURITY NOTICE */}

            <section className="ck-securitycard">
              <div className="ck-securitycard__iconwrap">
                <CheckCircle2 size={18} />
              </div>

              <div>
                <p className="ck-securitycard__title">
                  Your information is secure
                </p>

                <p className="ck-securitycard__desc">
                  We only use your details to
                  process and deliver your order.
                </p>
              </div>
            </section>
          </div>

          {/* DESKTOP SUMMARY */}

          <aside className="ck-aside">
            <div className="ck-summary">

              <div className="ck-summary__head">
                <div>
                  <h2 className="ck-summary__title">
                    Order summary
                  </h2>

                  <p className="ck-summary__count">
                    {cart.length}{" "}
                    {cart.length === 1
                      ? "item"
                      : "items"}{" "}
                    in your cart
                  </p>
                </div>

                <div className="ck-summary__iconwrap">
                  <ShoppingBag size={18} />
                </div>
              </div>

              <div className="ck-summary__body">

                {/* ITEMS */}

                <div className="ck-itemslist">
                  {cart.map((item, index) => {
                    const price = Number(
                      item.discount_price ??
                        item.discountPrice ??
                        item.price ??
                        0
                    );

                    const quantity = Number(
                      item.quantity || 1
                    );

                    const itemTotal =
                      price * quantity;

                    const image = item.image
                      ? item.image.startsWith(
                          "http"
                        )
                        ? item.image
                        : `http://127.0.0.1:8003/uploads/products/${item.image}`
                      : null;

                    return (
                      <div
                        key={
                          item.id ||
                          item.product_id ||
                          index
                        }
                        className="ck-cartitem"
                      >
                        <div className="ck-cartitem__imgwrap">
                          {image ? (
                            <img
                              src={image}
                              alt={
                                item.name ||
                                "Product"
                              }
                              className="ck-cartitem__img"
                            />
                          ) : (
                            <ShoppingBag
                              size={20}
                              className="ck-icon-muted"
                            />
                          )}
                        </div>

                        <div className="ck-cartitem__info">
                          <h3 className="ck-cartitem__name">
                            {item.name ||
                              item.title ||
                              "Product"}
                          </h3>

                          <div className="ck-cartitem__row">
                            <p className="ck-cartitem__qty">
                              Qty: {quantity}
                            </p>

                            <p className="ck-cartitem__price">
                              {formatMoney(
                                itemTotal
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="ck-dashed-divider" />

                {/* PRICE LIST */}

                <div className="ck-pricelist">

                  {/* SUBTOTAL */}

                  <div className="ck-pricerow">
                    <span className="ck-pricerow__label">
                      Subtotal
                    </span>

                    <span className="ck-pricerow__value">
                      {formatMoney(subtotal)}
                    </span>
                  </div>

                  {/* DELIVERY */}

                  <div className="ck-pricerow">
                    <span className="ck-pricerow__label">
                      Delivery
                    </span>

                    <span
                      className={`ck-pricerow__value ${
                        deliveryLocation
                          ? ""
                          : "ck-text-muted"
                      }`}
                    >
                      {deliveryLocation
                        ? totalQuantity > 10
                          ? "Custom"
                          : formatMoney(
                              deliveryFee
                            )
                        : "Select district"}
                    </span>
                  </div>

                  {/* INSTALLATION */}

                  <div className="ck-pricerow">
                    <span className="ck-pricerow__label">
                      Installation
                    </span>

                    <span className="ck-pricerow__value ck-text-emerald">
                      Free
                    </span>
                  </div>
                </div>

                {/* FINAL TOTAL */}

                <div className="ck-totalbox">
                  <span className="ck-totalbox__label">
                    Total
                  </span>

                  <span className="ck-totalbox__value">
                    {totalQuantity > 10
                      ? "Custom"
                      : formatMoney(total)}
                  </span>
                </div>

                {/* PAYMENT BUTTON */}

                <button
                  type="button"
                  onClick={handleConfirmOrder}
                  className="ck-btn ck-btn--payment"
                >
                  Make Payment
                  <ArrowRight size={17} />
                </button>

                <div className="ck-nextnote">
                  <ShieldCheck size={13} />
                  Payment method is selected next
                </div>
              </div>
            </div>
          </aside>

          {/* MOBILE SUMMARY */}

          <section className="ck-mobsummary">
            <div className="ck-summary__head ck-summary__head--mobile">
              <div>
                <h2 className="ck-summary__title ck-summary__title--mobile">
                  Order summary
                </h2>

                <p className="ck-summary__count">
                  {cart.length}{" "}
                  {cart.length === 1
                    ? "item"
                    : "items"}{" "}
                  in your cart
                </p>
              </div>

              <div className="ck-summary__iconwrap ck-summary__iconwrap--mobile">
                <ShoppingBag size={17} />
              </div>
            </div>

            <div className="ck-mobsummary__body">

              {/* ITEMS */}

              <div className="ck-itemslist">
                {cart.map((item, index) => {
                  const price = Number(
                    item.discount_price ??
                      item.discountPrice ??
                      item.price ??
                      0
                  );

                  const quantity = Number(
                    item.quantity || 1
                  );

                  const itemTotal =
                    price * quantity;

                  const image = item.image
                    ? item.image.startsWith("http")
                      ? item.image
                      : `http://127.0.0.1:8003/uploads/products/${item.image}`
                    : null;

                  return (
                    <div
                      key={
                        item.id ||
                        item.product_id ||
                        index
                      }
                      className="ck-cartitem"
                    >
                      <div className="ck-cartitem__imgwrap ck-cartitem__imgwrap--sm">
                        {image ? (
                          <img
                            src={image}
                            alt={
                              item.name ||
                              "Product"
                            }
                            className="ck-cartitem__img"
                          />
                        ) : (
                          <ShoppingBag
                            size={18}
                            className="ck-icon-muted"
                          />
                        )}
                      </div>

                      <div className="ck-cartitem__info">
                        <h3 className="ck-cartitem__name">
                          {item.name ||
                            item.title ||
                            "Product"}
                        </h3>

                        <div className="ck-cartitem__row">
                          <p className="ck-cartitem__qty">
                            Qty: {quantity}
                          </p>

                          <p className="ck-cartitem__price">
                            {formatMoney(
                              itemTotal
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="ck-dashed-divider" />

              {/* MOBILE PRICE LIST */}

              <div className="ck-pricelist">

                {/* SUBTOTAL */}

                <div className="ck-pricerow">
                  <span className="ck-pricerow__label">
                    Subtotal
                  </span>

                  <span className="ck-pricerow__value">
                    {formatMoney(subtotal)}
                  </span>
                </div>

                {/* DELIVERY */}

                <div className="ck-pricerow">
                  <span className="ck-pricerow__label">
                    Delivery
                  </span>

                  <span
                    className={`ck-pricerow__value ${
                      deliveryLocation
                        ? ""
                        : "ck-text-muted"
                    }`}
                  >
                    {deliveryLocation
                      ? totalQuantity > 10
                        ? "Custom"
                        : formatMoney(
                            deliveryFee
                          )
                      : "Select district"}
                  </span>
                </div>

                {/* INSTALLATION */}

                <div className="ck-pricerow">
                  <span className="ck-pricerow__label">
                    Installation
                  </span>

                  <span className="ck-pricerow__value ck-text-emerald">
                    Free
                  </span>
                </div>
              </div>

              {/* MOBILE TOTAL */}

              <div className="ck-totalbox ck-totalbox--mobile">
                <span className="ck-totalbox__label">
                  Total
                </span>

                <span className="ck-totalbox__value ck-totalbox__value--mobile">
                  {totalQuantity > 10
                    ? "Custom"
                    : formatMoney(total)}
                </span>
              </div>

              <p className="ck-nextnote ck-nextnote--mobile">
                <ShieldCheck size={12} />
                Payment method is selected next
              </p>
            </div>
          </section>
        </div>
      </main>

      {/* MOBILE CONFIRM BAR */}

      <div className="ck-confirmbar">
        <div className="ck-confirmbar__inner">
          <div className="ck-confirmbar__total">
            <p className="ck-confirmbar__label">
              Total
            </p>

            <p className="ck-confirmbar__value">
              {totalQuantity > 10
                ? "Custom"
                : formatMoney(total)}
            </p>
          </div>

          <button
            type="button"
            onClick={handleConfirmOrder}
            className="ck-btn ck-btn--payment ck-confirmbar__btn"
          >
            Confirm order
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}

// =====================================================
// RAW CSS
// =====================================================

function Styles() {
  return (
    <style>{`
      * {
        box-sizing: border-box;
      }

      .ck-page {
        min-height: 100vh;
        background: #fafafa;
        font-family: -apple-system, BlinkMacSystemFont,
          "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        color: #0f172a;
        padding-bottom: 128px;
      }

      @media (min-width: 1024px) {
        .ck-page {
          padding-bottom: 48px;
        }
      }

      .ck-icon-amber {
        color: #d97706;
      }

      .ck-icon-muted {
        color: #d6d3d1;
      }

      .ck-text-emerald {
        color: #059669;
      }

      .ck-text-muted {
        color: #94a3b8;
      }

      /* ===== EMPTY CART ===== */

      .ck-empty-wrap {
        max-width: 1024px;
        margin: 0 auto;
        min-height: 75vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 40px 16px;
      }

      .ck-empty-card {
        width: 100%;
        overflow: hidden;
        border-radius: 16px;
        border: 1px solid #e7e5e4;
        background: #fff;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
      }

      .ck-empty-topbar {
        height: 6px;
        background: #0f172a;
      }

      .ck-empty-body {
        padding: 56px 24px;
        text-align: center;
      }

      @media (min-width: 640px) {
        .ck-empty-body {
          padding: 64px 48px;
        }
      }

      .ck-empty-iconwrap {
        margin: 0 auto;
        width: 80px;
        height: 80px;
        border-radius: 16px;
        background: #fffbeb;
        box-shadow: 0 0 0 1px #fde68a inset;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .ck-empty-title {
        margin: 28px 0 0;
        font-size: 24px;
        font-weight: 700;
        letter-spacing: -0.01em;
        color: #0f172a;
      }

      @media (min-width: 640px) {
        .ck-empty-title {
          font-size: 30px;
        }
      }

      .ck-empty-desc {
        margin: 12px auto 0;
        max-width: 400px;
        font-size: 14px;
        line-height: 1.6;
        color: #64748b;
      }

      @media (min-width: 640px) {
        .ck-empty-desc {
          font-size: 16px;
        }
      }

      .ck-empty-btn {
        margin-top: 32px;
        width: 100%;
      }

      @media (min-width: 640px) {
        .ck-empty-btn {
          width: auto;
        }
      }

      /* ===== LOADING ===== */

      .ck-loading-page {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #fafafa;
        padding: 0 16px;
      }

      .ck-loading-card {
        border-radius: 16px;
        border: 1px solid #e7e5e4;
        background: #fff;
        padding: 36px 40px;
        text-align: center;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
      }

      .ck-spinner {
        margin: 0 auto;
        width: 36px;
        height: 36px;
        border-radius: 999px;
        border: 3px solid #e7e5e4;
        border-top-color: #f59e0b;
        animation: ck-spin 0.8s linear infinite;
      }

      @keyframes ck-spin {
        to {
          transform: rotate(360deg);
        }
      }

      .ck-loading-title {
        margin: 20px 0 0;
        font-size: 14px;
        font-weight: 600;
        color: #334155;
      }

      .ck-loading-sub {
        margin: 4px 0 0;
        font-size: 12px;
        color: #94a3b8;
      }

      /* ===== HEADER ===== */

      .ck-header {
        border-bottom: 1px solid #e7e5e4;
        background: #fff;
      }

      .ck-header__inner {
        max-width: 1400px;
        margin: 0 auto;
        padding: 32px 20px;
      }

      @media (min-width: 640px) {
        .ck-header__inner {
          padding: 40px 28px;
        }
      }

      @media (min-width: 1024px) {
        .ck-header__inner {
          padding: 40px 48px;
        }
      }

      .ck-backbtn {
        margin-bottom: 32px;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        border-radius: 12px;
        border: 1px solid #e2e8f0;
        background: #fff;
        padding: 10px 16px;
        font-size: 14px;
        font-weight: 600;
        color: #475569;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        transition: all 0.2s ease;
      }

      .ck-backbtn:hover {
        border-color: #cbd5e1;
        background: #f8fafc;
        color: #0f172a;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.06);
      }

      .ck-backbtn__icon {
        transition: transform 0.2s ease;
      }

      .ck-backbtn:hover .ck-backbtn__icon {
        transform: translateX(-3px);
      }

      .ck-headrow {
        display: flex;
        flex-direction: column;
        gap: 28px;
      }

      @media (min-width: 1024px) {
        .ck-headrow {
          flex-direction: row;
          align-items: flex-end;
          justify-content: space-between;
        }
      }

      .ck-securebadge {
        margin-bottom: 12px;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        border-radius: 999px;
        border: 1px solid #a7f3d0;
        background: #ecfdf5;
        padding: 4px 12px;
        font-size: 12px;
        font-weight: 600;
        color: #047857;
      }

      .ck-title {
        margin: 0;
        font-size: 30px;
        font-weight: 700;
        letter-spacing: -0.02em;
        color: #0f172a;
      }

      @media (min-width: 640px) {
        .ck-title {
          font-size: 36px;
        }
      }

      .ck-subtitle {
        margin: 8px 0 0;
        max-width: 480px;
        font-size: 14px;
        line-height: 1.6;
        color: #64748b;
      }

      @media (min-width: 640px) {
        .ck-subtitle {
          font-size: 16px;
        }
      }

      .ck-stepmeter {
        width: 100%;
        max-width: 320px;
      }

      @media (min-width: 1024px) {
        .ck-stepmeter {
          max-width: 220px;
        }
      }

      .ck-stepmeter__row {
        margin-bottom: 8px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 12px;
        font-weight: 600;
      }

      .ck-stepmeter__active {
        display: flex;
        align-items: center;
        gap: 6px;
        color: #0f172a;
      }

      .ck-zap {
        fill: #f59e0b;
        color: #f59e0b;
      }

      .ck-stepmeter__inactive {
        color: #94a3b8;
      }

      .ck-stepmeter__track {
        height: 6px;
        width: 100%;
        overflow: hidden;
        border-radius: 999px;
        background: #e7e5e4;
      }

      .ck-stepmeter__fill {
        height: 100%;
        width: 50%;
        border-radius: 999px;
        background: #f59e0b;
      }

      /* ===== MAIN / GRID ===== */

      .ck-main {
        max-width: 1400px;
        margin: 0 auto;
        padding: 40px 20px;
      }

      @media (min-width: 640px) {
        .ck-main {
          padding: 40px 28px;
        }
      }

      @media (min-width: 1024px) {
        .ck-main {
          padding: 48px;
        }
      }

      .ck-grid {
        display: grid;
        grid-template-columns: 1fr;
        align-items: start;
        gap: 32px;
      }

      @media (min-width: 1024px) {
        .ck-grid {
          grid-template-columns: minmax(0, 1fr) 380px;
          gap: 40px;
        }
      }

      .ck-left {
        display: flex;
        flex-direction: column;
        gap: 32px;
      }

      /* ===== CARD ===== */

      .ck-card {
        overflow: hidden;
        border-radius: 16px;
        border: 1px solid #f1f5f9;
        background: #fff;
        box-shadow: 0 14px 40px rgba(15, 23, 42, 0.07);
      }

      .ck-card__head {
        display: flex;
        align-items: center;
        gap: 16px;
        border-bottom: 1px solid #f5f5f4;
        padding: 28px;
      }

      @media (min-width: 640px) {
        .ck-card__head {
          padding: 32px 36px;
        }
      }

      .ck-card__iconwrap {
        flex: none;
        width: 44px;
        height: 44px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .ck-card__iconwrap--dark {
        background: #0f172a;
        color: #fff;
      }

      .ck-card__title {
        margin: 0;
        font-size: 16px;
        font-weight: 700;
        color: #0f172a;
      }

      @media (min-width: 640px) {
        .ck-card__title {
          font-size: 18px;
        }
      }

      .ck-card__subtitle {
        margin: 2px 0 0;
        font-size: 12px;
        color: #64748b;
      }

      @media (min-width: 640px) {
        .ck-card__subtitle {
          font-size: 14px;
        }
      }

      .ck-card__body {
        padding: 32px 28px;
        display: flex;
        flex-direction: column;
        gap: 28px;
      }

      @media (min-width: 640px) {
        .ck-card__body {
          padding: 36px;
        }
      }

      .ck-formrow2 {
        display: grid;
        grid-template-columns: 1fr;
        gap: 20px;
      }

      @media (min-width: 640px) {
        .ck-formrow2 {
          grid-template-columns: 1fr 1fr;
        }
      }

      .ck-label {
        margin-bottom: 8px;
        display: block;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: #64748b;
      }

      .ck-input {
        height: 48px;
        width: 100%;
        border-radius: 12px;
        border: 1px solid #e7e5e4;
        background: #fafaf9;
        padding: 0 16px;
        font-size: 14px;
        font-weight: 500;
        color: #1e293b;
        outline: none;
        transition: all 0.15s ease;
      }

      .ck-input::placeholder {
        color: #94a3b8;
      }

      .ck-input:focus {
        border-color: #0f172a;
        background: #fff;
        box-shadow: 0 0 0 3px rgba(15, 23, 42, 0.05);
      }

      .ck-input--error {
        border-color: #fca5a5;
        background: rgba(254, 242, 242, 0.5);
      }

      .ck-input--error:focus {
        border-color: #f87171;
        box-shadow: 0 0 0 3px rgba(254, 202, 202, 0.5);
      }

      .ck-input--iconpad {
        padding-left: 40px;
      }

      .ck-inputicon-wrap {
        position: relative;
      }

      .ck-inputicon {
        position: absolute;
        left: 14px;
        top: 50%;
        transform: translateY(-50%);
        pointer-events: none;
        color: #94a3b8;
      }

      .ck-inputicon--top {
        top: 14px;
        transform: none;
      }

      .ck-inputicon--error {
        color: #f87171;
      }

      .ck-error {
        margin: 6px 0 0;
        font-size: 12px;
        font-weight: 500;
        color: #ef4444;
      }

      /* ===== DISTRICT ===== */

      .ck-districtfield {
        width: 100%;
      }

      .ck-select-wrap {
        position: relative;
        width: 100%;
      }

      .ck-select {
        height: 48px;
        width: 100%;
        appearance: none;
        border-radius: 12px;
        border: 1px solid #e7e5e4;
        background: #fafaf9;
        padding: 0 44px 0 42px;
        font-size: 14px;
        font-weight: 500;
        color: #1e293b;
        outline: none;
        cursor: pointer;
        transition: all 0.15s ease;
      }

      .ck-select:focus {
        border-color: #0f172a;
        background: #fff;
        box-shadow: 0 0 0 3px rgba(15, 23, 42, 0.05);
      }

      .ck-select--error {
        border-color: #fca5a5;
        background: rgba(254, 242, 242, 0.5);
      }

      .ck-selecticon {
        position: absolute;
        left: 14px;
        top: 50%;
        transform: translateY(-50%);
        pointer-events: none;
        color: #94a3b8;
        z-index: 2;
      }

      .ck-selecticon--error {
        color: #f87171;
      }

      .ck-selectarrow {
        position: absolute;
        right: 14px;
        top: 50%;
        transform: translateY(-50%);
        pointer-events: none;
        color: #64748b;
      }

      /* ===== ADDRESS ===== */

      .ck-addressfield {
        width: 100%;
      }

      .ck-textarea {
        min-height: 112px;
        width: 100%;
        resize: none;
        border-radius: 12px;
        border: 1px solid #e7e5e4;
        background: #fafaf9;
        padding: 14px 16px 14px 40px;
        font-size: 14px;
        font-weight: 500;
        line-height: 1.5;
        color: #1e293b;
        outline: none;
        font-family: inherit;
        transition: all 0.15s ease;
      }

      .ck-textarea::placeholder {
        color: #94a3b8;
      }

      .ck-textarea:focus {
        border-color: #0f172a;
        background: #fff;
        box-shadow: 0 0 0 3px rgba(15, 23, 42, 0.05);
      }

      /* ===== DELIVERY LOCATION ===== */

      .ck-locrow {
        display: grid;
        grid-template-columns: 1fr;
        gap: 16px;
      }

      @media (min-width: 640px) {
        .ck-locrow {
          grid-template-columns: 1fr 1fr;
        }
      }

      .ck-locopt {
        display: flex;
        min-height: 92px;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        border-radius: 12px;
        border: 1px solid #e7e5e4;
        background: #fff;
        padding: 16px;
        text-align: left;
        transition: all 0.15s ease;
      }

      .ck-locopt--active {
        border-color: #fbbf24;
        background: rgba(255, 251, 235, 0.6);
        box-shadow: 0 0 0 1px #fde68a;
      }

      .ck-locopt--disabled {
        opacity: 0.55;
      }

      .ck-locopt__left {
        display: flex;
        min-width: 0;
        align-items: center;
        gap: 12px;
      }

      .ck-radio {
        flex: none;
        width: 20px;
        height: 20px;
        border-radius: 999px;
        border: 2px solid #d6d3d1;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .ck-radio--active {
        border-color: #f59e0b;
      }

      .ck-radio__dot {
        width: 10px;
        height: 10px;
        border-radius: 999px;
        background: #f59e0b;
      }

      .ck-locopt__iconwrap {
        flex: none;
        width: 40px;
        height: 40px;
        border-radius: 8px;
        background: #f5f5f4;
        color: #94a3b8;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .ck-locopt__iconwrap--active {
        background: #fef3c7;
        color: #b45309;
      }

      .ck-locopt__text {
        min-width: 0;
      }

      .ck-locopt__label {
        margin: 0;
        font-size: 14px;
        font-weight: 700;
        color: #0f172a;
      }

      .ck-locopt__note {
        margin: 2px 0 0;
        font-size: 12px;
        color: #64748b;
      }

      .ck-locopt__fee {
        white-space: nowrap;
        font-family: ui-monospace, SFMono-Regular, monospace;
        font-size: 14px;
        font-weight: 700;
        color: #0f172a;
      }

      .ck-selecteddistrict {
        display: flex;
        align-items: center;
        gap: 7px;
        border-radius: 10px;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        padding: 11px 14px;
        font-size: 12px;
        color: #64748b;
      }

      .ck-selecteddistrict svg {
        color: #2563eb;
        flex: none;
      }

      .ck-selecteddistrict strong {
        color: #0f172a;
      }

      .ck-deliveryerror {
        margin-top: 16px;
        display: flex;
        align-items: center;
        gap: 8px;
        border-radius: 8px;
        background: #fef2f2;
        padding: 10px 16px;
        font-size: 12px;
        font-weight: 600;
        color: #dc2626;
      }

      .ck-deliveryerror__dot {
        width: 6px;
        height: 6px;
        border-radius: 999px;
        background: #ef4444;
      }

      /* ===== INSTALLATION ===== */

      .ck-installcard {
        display: flex;
        align-items: flex-start;
        gap: 16px;
        overflow: hidden;
        border-radius: 16px;
        border: 1px solid #a7f3d0;
        background: rgba(236, 253, 245, 0.6);
        padding: 28px;
        box-shadow: 0 12px 32px rgba(16, 185, 129, 0.08);
      }

      @media (min-width: 640px) {
        .ck-installcard {
          padding: 32px;
        }
      }

      .ck-installcard__iconwrap {
        flex: none;
        width: 44px;
        height: 44px;
        border-radius: 12px;
        background: #fff;
        color: #059669;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .ck-installcard__text {
        min-width: 0;
        flex: 1;
      }

      .ck-installcard__toprow {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .ck-installcard__title {
        margin: 0;
        font-size: 14px;
        font-weight: 700;
        color: #064e3b;
      }

      @media (min-width: 640px) {
        .ck-installcard__title {
          font-size: 16px;
        }
      }

      .ck-freebadge {
        flex: none;
        border-radius: 999px;
        background: #059669;
        padding: 4px 12px;
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: #fff;
      }

      .ck-installcard__desc {
        margin: 6px 0 0;
        font-size: 12px;
        line-height: 1.6;
        color: #065f46;
      }

      @media (min-width: 640px) {
        .ck-installcard__desc {
          font-size: 14px;
        }
      }

      /* ===== SECURITY ===== */

      .ck-securitycard {
        display: flex;
        align-items: flex-start;
        gap: 16px;
        border-radius: 16px;
        border: 1px solid #f1f5f9;
        background: #fff;
        padding: 28px;
        box-shadow: 0 12px 32px rgba(15, 23, 42, 0.06);
      }

      @media (min-width: 640px) {
        .ck-securitycard {
          padding: 32px;
        }
      }

      .ck-securitycard__iconwrap {
        flex: none;
        width: 40px;
        height: 40px;
        border-radius: 12px;
        background: #f5f5f4;
        color: #475569;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .ck-securitycard__title {
        margin: 0;
        font-size: 14px;
        font-weight: 700;
        color: #1e293b;
      }

      .ck-securitycard__desc {
        margin: 4px 0 0;
        font-size: 12px;
        line-height: 1.5;
        color: #64748b;
      }

      @media (min-width: 640px) {
        .ck-securitycard__desc {
          font-size: 14px;
        }
      }

      /* ===== DESKTOP SUMMARY ===== */

      .ck-aside {
        display: none;
      }

      @media (min-width: 1024px) {
        .ck-aside {
          display: block;
        }
      }

      .ck-summary {
        position: sticky;
        top: 32px;
        overflow: hidden;
        border-radius: 20px;
        border: 1px solid #f1f5f9;
        background: #fff;
        box-shadow: 0 18px 55px rgba(15, 23, 42, 0.10);
      }

      .ck-summary__head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid #f1f5f9;
        background: linear-gradient(
          to bottom right,
          #f8fafc,
          #ffffff,
          rgba(255, 251, 235, 0.4)
        );
        padding: 28px 32px;
      }

      .ck-summary__title {
        margin: 0;
        font-size: 18px;
        font-weight: 700;
        color: #0f172a;
      }

      .ck-summary__count {
        margin: 2px 0 0;
        font-size: 12px;
        color: #64748b;
      }

      .ck-summary__iconwrap {
        flex: none;
        width: 40px;
        height: 40px;
        border-radius: 12px;
        background: #f5f5f4;
        color: #334155;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .ck-summary__body {
        padding: 32px;
      }

      .ck-itemslist {
        max-height: 300px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding-right: 4px;
      }

      .ck-cartitem {
        display: flex;
        gap: 12px;
        border-radius: 16px;
        border: 1px solid #f1f5f9;
        background: rgba(248, 250, 252, 0.7);
        padding: 12px;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        transition: all 0.15s ease;
      }

      .ck-cartitem:hover {
        background: #fff;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.06);
      }

      .ck-cartitem__imgwrap {
        flex: none;
        width: 64px;
        height: 64px;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        border-radius: 12px;
        border: 1px solid #e2e8f0;
        background: #fff;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
      }

      .ck-cartitem__imgwrap--sm {
        width: 56px;
        height: 56px;
      }

      .ck-cartitem__img {
        height: 100%;
        width: 100%;
        object-fit: contain;
        padding: 6px;
      }

      .ck-cartitem__info {
        min-width: 0;
        flex: 1;
        padding: 2px 0;
      }

      .ck-cartitem__name {
        margin: 0;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        font-size: 14px;
        font-weight: 600;
        line-height: 1.4;
        color: #1e293b;
      }

      .ck-cartitem__row {
        margin-top: 6px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .ck-cartitem__qty {
        margin: 0;
        font-size: 12px;
        font-weight: 500;
        color: #64748b;
      }

      .ck-cartitem__price {
        margin: 0;
        font-family: ui-monospace, SFMono-Regular, monospace;
        font-size: 14px;
        font-weight: 700;
        color: #0f172a;
      }

      .ck-dashed-divider {
        margin: 24px 0;
        border-top: 1px dashed #e2e8f0;
      }

      .ck-pricelist {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .ck-pricerow {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 14px;
      }

      .ck-pricerow__label {
        color: #64748b;
      }

      .ck-pricerow__value {
        font-family: ui-monospace, SFMono-Regular, monospace;
        font-weight: 600;
        color: #1e293b;
      }

      .ck-totalbox {
        margin-top: 28px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        border-radius: 16px;
        border: 1px solid #fde68a;
        background: linear-gradient(
          to right,
          #fffbeb,
          #fefce8
        );
        padding: 20px 24px;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
      }

      .ck-totalbox__label {
        font-size: 14px;
        font-weight: 700;
        color: #0f172a;
      }

      .ck-totalbox__value {
        font-family: ui-monospace, SFMono-Regular, monospace;
        font-size: 20px;
        font-weight: 900;
        letter-spacing: -0.01em;
        color: #0f172a;
      }

      /* ===== BUTTON ===== */

      .ck-btn {
        border: none;
        cursor: pointer;
        border-radius: 16px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        transition: all 0.15s ease;
      }

      .ck-btn--dark {
        background: #0f172a;
        color: #fff;
        padding: 16px 28px;
        font-size: 14px;
      }

      .ck-btn--dark:hover {
        background: #1e293b;
      }

      .ck-btn--payment {
        margin-top: 24px;
        width: 100%;
        min-height: 54px;
        background: #2563eb;
        color: #fff;
        padding: 16px 24px;
        font-size: 15px;
        box-shadow: 0 10px 15px -3px rgba(
          37,
          99,
          235,
          0.2
        );
      }

      .ck-btn--payment:hover {
        background: #1d4ed8;
        box-shadow: 0 15px 20px -3px rgba(
          37,
          99,
          235,
          0.25
        );
      }

      .ck-nextnote {
        margin-top: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        text-align: center;
        font-size: 12px;
        font-weight: 500;
        color: #94a3b8;
      }

      .ck-nextnote--mobile {
        font-size: 11px;
      }

      /* ===== MOBILE SUMMARY ===== */

      .ck-mobsummary {
        overflow: hidden;
        border-radius: 20px;
        border: 1px solid #f1f5f9;
        background: #fff;
        box-shadow: 0 16px 45px rgba(15, 23, 42, 0.08);
      }

      @media (min-width: 1024px) {
        .ck-mobsummary {
          display: none;
        }
      }

      .ck-summary__head--mobile {
        padding: 20px 24px;
        background: rgba(250, 250, 249, 0.6);
      }

      .ck-summary__title--mobile {
        font-size: 16px;
      }

      .ck-summary__iconwrap--mobile {
        width: 36px;
        height: 36px;
      }

      .ck-mobsummary__body {
        padding: 28px;
      }

      /* ===== MOBILE CONFIRM BAR ===== */

      .ck-confirmbar {
        position: fixed;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 40;
        border-top: 1px solid #e7e5e4;
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(16px);
        padding: 12px 16px;
      }

      @media (min-width: 1024px) {
        .ck-confirmbar {
          display: none;
        }
      }

      .ck-confirmbar__inner {
        max-width: 768px;
        margin: 0 auto;
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .ck-confirmbar__total {
        min-width: 0;
      }

      .ck-confirmbar__label {
        margin: 0;
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: #94a3b8;
      }

      .ck-confirmbar__value {
        margin: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-family: ui-monospace, SFMono-Regular, monospace;
        font-size: 18px;
        font-weight: 900;
        color: #0f172a;
      }

      .ck-confirmbar__btn {
        margin-top: 0;
        flex: 1;
      }
    `}</style>
  );
}
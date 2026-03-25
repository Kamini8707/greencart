import Order from "../models/Order.js";
import Product from "../models/Product.js";
import stripe from "stripe";
import User from "../models/User.js";


// Place Order COD : /api/order/cod
export const placeOrderCOD = async (req, res) => {
  try {
    const { items, address } = req.body;

    if (!address || items.length === 0) {
      return res.json({ success: false, message: "Invalid data" });
    }

    let amount = await items.reduce(async (acc, item) => {
      const product = await Product.findById(item.product);
      return (await acc) + product.offerPrice * item.quantity;
    }, 0);


    // Add 2% tax
    amount += Math.floor(amount * 0.02);

    await Order.create({
      userId: req.user.id, 
      items,
      amount,
      address,
      paymentType: "COD",
      isPaid: true,
    });

    res.json({ success: true, message: "Order Placed Successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Place Order Stripe : /api/order/stripe
export const placeOrderStripe = async (req, res) => {
  try {
    const { items, address } = req.body;
    const { origin } = req.headers;

    if (!address || items.length === 0) {
      return res.json({ success: false, message: "Invalid data" });
    }
   
     let productData = [];
    let amount = await items.reduce(async (acc, item) => {
      const product = await Product.findById(item.product);
      productData.push({
        name: product.name,
        price: product.offerPrice,
        quantity: item.quantity,
      })
      return (await acc ) + product.offerPrice * item.quantity;
    }, 0);

    // Add 2% tax
    amount = Math.round(amount * 1.02);

    const order = await Order.create({
      userId: req.user.id,
      items,
      amount,
      address,
      paymentType: "Online",
    });

    // Stripe Gateway Initialize
    const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY);


    // Create line items for stripe
    const line_items = productData.map((item) => {
      const priceWithTax = item.price * 1.02;
      const finalPrice = Math.round(priceWithTax * 100); // convert to paise

      return {
        price_data: {
          currency: "inr",
          product_data: {
            name: item.name,
          },
          unit_amount: finalPrice,
        },
        quantity: item.quantity,
      };
    });

    // Create Session
    const session = await stripeInstance.checkout.sessions.create({
      line_items,
      mode: "payment",
      success_url: `${origin}/loader?next=my-orders`,
      cancel_url: `${origin}/cart`,
      metadata: {
        orderId: order._id.toString(),
        userId: req.user.id,
      },
    });

    return res.json({ success: true, url: session.url });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// Stripe Webhooks to verify Payment Action : /stripe
export const stripeWebhooks = async (req, res)=>{
  // Stripe gateway initialize
    const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY);

    const sig = req.headers["stripe-signature"];
    let event;

    try {
      event = stripeInstance.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (error) {
      return res.status(400).send(`Webhook Error: ${error.message}`)
    }

    // Handle the event
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        const { orderId, userId } = session.metadata;

        await Order.findByIdAndUpdate(orderId, { isPaid: true });
        await User.findByIdAndUpdate(userId, { cartItems: {} });
        break;
      }

      case "checkout.session.expired": {
        const session = event.data.object;
        const { orderId } = session.metadata;

        await Order.findByIdAndDelete(orderId);
        break;
      }

      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    res.json({received: true});

}

// Get Orders by User ID : /api/order/user
export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.user.id,
      $or: [{ paymentType: "COD" }, { isPaid: true }],
    })
      .populate("items.product address")
      .sort({ createdAt: -1 });

    res.json({ success: true, orders });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


// Get all Orders ( for seller / admin) : /api/order/seller
export const getAllOrders = async (req,res)=>{
    try {
        const orders = await Order.find({
            $or:[{paymentType: "COD"} , {isPaid: true}]
        }).populate("items.product address").sort({cretedAt: -1})
        res.json({success: true, orders})
    } catch (error) {
         res.json({success:false, message: error.message});
    }
}
const nodemailer = require("nodemailer");

const sendOrderNotification = async (order) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  const itemsList = order.items
    .map(
      (item) =>
        `${item.name} — Quantity: ${item.quantity} — Price: ${item.price}`,
    )
    .join("\n");

  const shippingAddress = [
    order.shippingAddress.address,
    order.shippingAddress.city,
    order.shippingAddress.country,
  ].join(", ");

  await transporter.sendMail({
    from: `"DAWG Orders" <${process.env.GMAIL_USER}>`,
    to: process.env.ORDER_NOTIFICATION_EMAIL,
    subject: `New DAWG Order: ${order.orderNumber}`,
    text: `
A new order has been placed on DAWG!

Order Number: ${order.orderNumber}

CUSTOMER
Name: ${order.customer.name}
Email: ${order.customer.email}

SHIPPING ADDRESS
${shippingAddress}

ORDER ITEMS
${itemsList}

Subtotal: ${order.subtotal}
Status: ${order.status}

View your order dashboard:
https://www.dawgtravel.app/admin/orders
    `,
  });
};

module.exports = sendOrderNotification;

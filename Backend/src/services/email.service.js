import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Verify connection
transporter.verify((error, success) => {
    if (error) {
        console.log("Email server connection failed:", error);
    } else {
        console.log("Email server ready");
    }
});

const sendEmail = async (to, subject, text, html) => {
    try {
        const info = await transporter.sendMail({
            from: `"Qwik Cart" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            text,
            html
        });

        console.log("Message Sent:", info.messageId);
        return info;

    } catch (error) {
        console.error("Email sending failed:", error);
        throw error;
    }
};

export const sendRegistrationMail = async function(to, otp) {
    try {
        const subject = "QwikCart - Email Verification OTP";
        const text = `Welcome to QwikCart! Your OTP code is: ${otp}. This code is valid for 10 minutes.`;
        const html = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f4f4f4;">
                <div style="background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                    <h2 style="color: #333; text-align: center; margin-bottom: 20px;">Welcome!</h2>
                    
                    <p style="color: #555; font-size: 16px; margin-bottom: 15px;">
                        Thank you for registering with QwikCart. Please verify your email address by entering the OTP code below:
                    </p>
                    
                    <div style="background-color: #f0f0f0; padding: 20px; border-radius: 5px; text-align: center; margin: 30px 0;">
                        <p style="color: #999; font-size: 14px; margin: 0 0 10px 0;">Your OTP Code:</p>
                        <p style="font-size: 32px; font-weight: bold; color: #007bff; letter-spacing: 2px; margin: 0;">${otp}</p>
                    </div>
                    
                    <p style="color: #666; font-size: 14px; margin-bottom: 20px;">
                        <strong>Important:</strong> This code is valid for 10 minutes only. Do not share this code with anyone.
                    </p>
                    
                    <p style="color: #666; font-size: 14px; margin-bottom: 30px;">
                        If you did not request this verification, please ignore this email.
                    </p>
                    
                    <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 30px 0;">
                    
                    <p style="color: #999; font-size: 12px; text-align: center; margin: 0;">
                        This is an automated email. Please do not reply to this address.
                    </p>
                </div>
            </div>
        `;
        
        await sendEmail(to, subject, text, html);
        console.log("Registration email sent successfully to:", to);
        
    } catch (error) {
        console.log("Error sending registration mail:", error);
        throw error;
    }
};

export const sendOrderPlacedMail = async function(to, order) {
    try {
        const { _id, items, totalAmount, address, paymentId, status } = order;
        const { fullName, street, city, postalCode, country } = address;
        
        // Get product name and image from populated productId
        const itemsHTML = items.map(item => {
            const productName = item.productId?.title || item.productId?.name || 'Product';
            const productImage = item.productId?.images?.[0]?.url || 'https://via.placeholder.com/100x100/1e293b/f8fafc?text=Item';
            return `
                <tr>
                    <td width="55" style="padding: 12px 0; border-bottom: 1px solid #334155; vertical-align: top;">
                        <img src="${productImage}" alt="${productName}" width="45" height="45" style="display: block; border-radius: 6px; object-fit: cover; background-color: #0f172a; border: 1px solid #334155;">
                    </td>
                    <td style="padding: 12px 10px; border-bottom: 1px solid #334155; vertical-align: top;">
                        <p style="margin: 0 0 4px 0; font-size: 14px; font-weight: 600; color: #f8fafc; line-height: 1.3; word-break: break-word; overflow-wrap: break-word;">${productName}</p>
                        <p style="margin: 0; font-size: 12px; color: #94a3b8;">Qty: ${item.qty}</p>
                    </td>
                    <td width="80" style="padding: 12px 0; border-bottom: 1px solid #334155; vertical-align: top; text-align: right; font-size: 14px; font-weight: 600; color: #f8fafc;">
                        ₹${(item.price * item.qty).toFixed(2)}
                    </td>
                </tr>
            `;
        }).join('');
        
        const deliveryAddress = `${street}, ${city}, ${postalCode}, ${country}`;
        const firstName = fullName ? fullName.split(' ')[0] : 'Customer';
        
        const derivedSubtotal = totalAmount * 0.85;
        const derivedTaxes = totalAmount * 0.15;
        
        const subject = `QwikCart - Order Confirmation #${_id}`;
        const text = `Your order #${_id} has been placed successfully. Total: ₹${totalAmount}`;
        
        const html = `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <meta name="x-apple-disable-message-reformatting">
                <title>${subject}</title>
                <style>
                    /* Ultra-Compact Mobile Overrides */
                    @media only screen and (max-width: 600px) {
                        .email-container {
                            padding: 0 !important; /* Remove outer padding */
                            background-color: #0f172a !important;
                        }
                        .wrapper-card {
                            padding: 16px 12px !important; /* Tighter inner padding */
                            border-radius: 0 !important;
                            border-left: none !important;
                            border-right: none !important;
                            border-top: none !important;
                            box-shadow: none !important;
                        }
                        .hero-title {
                            font-size: 24px !important; /* Smaller hero font */
                        }
                        .sub-text {
                            font-size: 13px !important; /* Smaller subtext */
                        }
                        /* Stack the split columns tightly */
                        .split-col {
                            display: block !important;
                            width: 100% !important;
                            padding-left: 0 !important;
                            padding-right: 0 !important;
                            margin-bottom: 16px !important;
                            box-sizing: border-box !important;
                        }
                        .split-col-spacer {
                            display: none !important;
                        }
                        .totals-table {
                            max-width: 100% !important;
                            width: 100% !important;
                        }
                        .support-box {
                            padding: 16px 12px !important;
                        }
                    }
                </style>
            </head>
            <body style="margin: 0; padding: 0; width: 100% !important; height: 100% !important; background-color: #0f172a; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%;">
                <table border="0" cellpadding="0" cellspacing="0" width="100%" height="100%" style="table-layout: fixed; background-color: #0f172a; height: 100%; min-height: 100vh; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
                    <tr>
                        <td align="center" valign="top" class="email-container" style="padding: 40px 12px 120px 12px;">
                            
                            <table class="wrapper-card" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #1e293b; border: 1px solid #334155; border-radius: 12px; border-collapse: separate; overflow: hidden;">
                                
                                <tr>
                                    <td style="padding: 32px 24px;">
                                        
                                        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px;">
                                            <tr>
                                                <td style="font-size: 18px; font-weight: 900; color: #3b82f6; letter-spacing: -0.5px;">
                                                    QwikCart
                                                </td>
                                                <td align="right" style="font-size: 10px; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px;">
                                                    Order Receipt
                                                </td>
                                            </tr>
                                        </table>

                                        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; text-align: center;">
                                            <tr>
                                                <td>
                                                    <h1 class="hero-title" style="margin: 0 0 8px 0; font-size: 28px; font-weight: 800; color: #f8fafc; line-height: 1.2; letter-spacing: -0.5px;">Thank you for your order</h1>
                                                    <p class="sub-text" style="margin: 0; font-size: 14px; line-height: 1.5; color: #cbd5e1;">We're processing your items right now.</p>
                                                </td>
                                            </tr>
                                        </table>

                                        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 32px; text-align: center;">
                                            <tr>
                                                <td>
                                                    <a href="#" style="display: inline-block; background-color: #3b82f6; color: #ffffff; font-size: 13px; font-weight: 700; text-decoration: none; padding: 12px 28px; border-radius: 6px;">TRACK YOUR ORDER</a>
                                                </td>
                                            </tr>
                                        </table>

                                        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border-top: 1px solid #334155; border-bottom: 1px solid #334155; padding: 16px 0; margin-bottom: 24px;">
                                            <tr>
                                                <td class="split-col" width="48%" valign="top">
                                                    <h4 style="margin: 0 0 6px 0; font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.5px;">ORDER SUMMARY</h4>
                                                    <p style="margin: 0; font-size: 13px; line-height: 1.6; color: #f8fafc; font-weight: 500;">
                                                        <span style="color: #94a3b8;">Order #:</span> <strong style="font-family: monospace;">${_id}</strong><br>
                                                        <span style="color: #94a3b8;">Payment:</span> ${paymentId || 'Pending'}<br>
                                                        <span style="color: #94a3b8;">Status:</span> <span style="color: #3b82f6; font-weight: 700;">${status.toUpperCase()}</span>
                                                    </p>
                                                </td>
                                                
                                                <td class="split-col-spacer" width="4%">&nbsp;</td>
                                                
                                                <td class="split-col" width="48%" valign="top">
                                                    <h4 style="margin: 0 0 6px 0; font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.5px;">SHIPPING ADDRESS</h4>
                                                    <p style="margin: 0; font-size: 13px; line-height: 1.5; color: #f8fafc; font-weight: 600;">
                                                        ${fullName}<br>
                                                        <span style="font-weight: 400; color: #cbd5e1;">${deliveryAddress}</span>
                                                    </p>
                                                </td>
                                            </tr>
                                        </table>

                                        <h3 style="margin: 0 0 8px 0; font-size: 12px; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.5px;">ITEMS ORDERED</h3>
                                        
                                        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 16px;">
                                            <tbody>
                                                ${itemsHTML}
                                            </tbody>
                                        </table>
                                        
                                        <table class="totals-table" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 32px; margin-left: auto; max-width: 280px;">
                                            <tr>
                                                <td style="padding: 4px 0; font-size: 13px; color: #94a3b8; text-align: right;">Subtotal:</td>
                                                <td width="100" style="padding: 4px 0; font-size: 13px; text-align: right; color: #f8fafc; font-weight: 500;">₹${derivedSubtotal.toFixed(2)}</td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 4px 0; font-size: 13px; color: #94a3b8; text-align: right;">Shipping:</td>
                                                <td style="padding: 4px 0; font-size: 13px; text-align: right; color: #22c55e; font-weight: 600;">FREE</td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 4px 0; font-size: 13px; color: #94a3b8; text-align: right;">Taxes:</td>
                                                <td style="padding: 4px 0; font-size: 13px; text-align: right; color: #f8fafc; font-weight: 500;">₹${derivedTaxes.toFixed(2)}</td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 10px 0 0 0; font-size: 14px; font-weight: 700; color: #f8fafc; text-align: right; border-top: 1px dashed #334155;">Order Total:</td>
                                                <td style="padding: 10px 0 0 0; font-size: 18px; font-weight: 800; color: #3b82f6; text-align: right; border-top: 1px dashed #334155;">₹${totalAmount.toFixed(2)}</td>
                                            </tr>
                                        </table>

                                        <table class="support-box" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #0f172a; border: 1px solid #334155; border-radius: 8px;">
                                            <tr>
                                                <td style="padding: 20px; text-align: center; font-size: 13px; line-height: 1.5; color: #cbd5e1;">
                                                    <h4 style="margin: 0 0 6px 0; font-size: 14px; color: #f8fafc; font-weight: 700;">Need help with your order?</h4>
                                                    Reach out to us anytime by replying directly to this email or at <br>
                                                    <a href="mailto:support@qwikcart.com" style="color: #3b82f6; text-decoration: none; font-weight: 600;">support@qwikcart.com</a>
                                                </td>
                                            </tr>
                                        </table>
                                        
                                    </td>
                                </tr>
                            </table>

                            <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; margin-top: 20px; text-align: center;">
                                <tr>
                                    <td style="font-size: 11px; line-height: 1.5; color: #64748b; padding: 0 16px;">
                                        This email confirms an authorized checkout completion on your QwikCart profile.<br>
                                        <strong>&copy; ${new Date().getFullYear()} QwikCart Inc. All rights reserved.</strong>
                                    </td>
                                </tr>
                            </table>
                            
                        </td>
                    </tr>
                </table>
            </body>
            </html>
        `;
        
        await sendEmail(to, subject, text, html);
        console.log("Order confirmation email sent successfully to:", to);
        
    } catch (error) {
        console.log("Error sending order placed mail:", error);
        throw error;
    }
};
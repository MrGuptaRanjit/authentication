export function generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

export function getOtpHtml(otp) {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>OTP Verification</title>
    </head>
    <body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 0;">
            <tr>
                <td align="center">
                    <table width="500" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:10px;padding:40px;">
                        <tr>
                            <td align="center">
                                <h2 style="color:#333;">Email Verification</h2>
                                <p style="font-size:16px;color:#666;">
                                    Use the following One-Time Password (OTP) to verify your email address.
                                </p>

                                <div style="
                                    display:inline-block;
                                    margin:30px 0;
                                    padding:15px 35px;
                                    background:#4F46E5;
                                    color:#fff;
                                    font-size:32px;
                                    font-weight:bold;
                                    letter-spacing:8px;
                                    border-radius:8px;
                                ">
                                    ${otp}
                                </div>

                                <p style="color:#666;font-size:15px;">
                                    This OTP is valid for <strong>10 minutes</strong>.
                                </p>

                                <p style="color:#999;font-size:14px;">
                                    If you didn't request this verification, you can safely ignore this email.
                                </p>

                                <hr style="margin:30px 0;border:none;border-top:1px solid #eee;">

                                <p style="font-size:12px;color:#999;">
                                    © ${new Date().getFullYear()} Authentication System. All rights reserved.
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `;
}
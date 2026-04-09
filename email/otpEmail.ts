export const otpEmail = (otp: string): string => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Email Verification</title>
</head>

<body style="margin:0;padding:0;background-color:#f5f5f5;font-family:Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:50px 0;">
    <tr>
      <td align="center">
        <table width="500" cellpadding="0" cellspacing="0" style="background:#ffffff;padding:20px;border-radius:8px;">
          
          <!-- Image -->
          <tr>
            <td align="center">
              <img 
                src="https://res.cloudinary.com/do7xdfl3y/image/upload/v1737487850/next-ecommerce/rb_27348_hfzgxd.png" 
                width="200" 
                alt="OTP"
                style="display:block;border:none;"
              />
            </td>
          </tr>

          <!-- Heading -->
          <tr>
            <td align="center" style="padding:20px 0;">
              <h2 style="margin:0;color:#333;">Email Verification</h2>
            </td>
          </tr>

          <!-- Message -->
          <tr>
            <td align="center" style="color:#555;font-size:14px;padding:10px 20px;">
              We received a request to verify your identity.<br/>
              Use the OTP below:
            </td>
          </tr>

          <!-- OTP -->
          <tr>
            <td align="center" style="padding:20px;">
              <div style="font-size:32px;font-weight:bold;color:#7747FF;">
                ${otp}
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="font-size:13px;color:#777;padding:10px 20px;">
              <p><strong>Note:</strong> OTP valid for 10 minutes.</p>
              <p>If you didn’t request this, ignore this email.</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
};

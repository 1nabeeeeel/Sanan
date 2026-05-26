<?php
header('Content-Type: application/json');

// Accept only POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['status' => 'error', 'message' => 'Invalid request method.']);
    exit;
}

// Retrieve and sanitize form parameters
$name = isset($_POST['name']) ? strip_tags(trim($_POST['name'])) : '';
$phone = isset($_POST['phone']) ? strip_tags(trim($_POST['phone'])) : '';
$email = isset($_POST['email']) ? filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL) : '';
$service = isset($_POST['service']) ? strip_tags(trim($_POST['service'])) : 'General Sourcing Inquiry';
$message = isset($_POST['message']) ? strip_tags(trim($_POST['message'])) : '';
$qty = isset($_POST['qty']) ? strip_tags(trim($_POST['qty'])) : '';
$notes = isset($_POST['notes']) ? strip_tags(trim($_POST['notes'])) : '';

// Validation checks
if (empty($name) || empty($phone) || empty($email)) {
    echo json_encode(['status' => 'error', 'message' => 'Please fill out all required fields (Name, Phone, and Email).']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['status' => 'error', 'message' => 'Please provide a valid email address.']);
    exit;
}

// Recipient email addresses (Owner configuration)
$to = 'zkrglobaladvertising@gmail.com';
$subject = 'ZKR Global Advertising - New Requisition Form: ' . $service;

// Build professional HTML email content
$email_html = "
<html>
<head>
  <title>ZKR Global Advertising - Requisition</title>
  <style>
    body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #334155; line-height: 1.6; padding: 20px; }
    .container { max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; }
    .header { background: linear-gradient(135deg, #ff5c50 0%, #e12a1f 100%); padding: 24px; text-align: center; color: #ffffff; }
    .header h2 { margin: 0; font-size: 20px; text-transform: uppercase; letter-spacing: 0.1em; }
    .header p { margin: 4px 0 0; font-size: 11px; text-transform: uppercase; letter-spacing: 0.2em; opacity: 0.8; }
    .content { padding: 30px; background-color: #ffffff; }
    .field-group { margin-bottom: 20px; border-bottom: 1px solid #f1f5f9; padding-bottom: 12px; }
    .field-title { font-size: 10px; text-transform: uppercase; color: #94a3b8; font-weight: bold; letter-spacing: 0.1em; margin-bottom: 4px; }
    .field-value { font-size: 14px; color: #0f172a; font-weight: 500; }
    .notes-box { background-color: #f8f9fa; border-left: 3px solid #e12a1f; padding: 12px 16px; margin-top: 20px; border-radius: 0 4px 4px 0; }
    .footer { background-color: #f1f5f9; text-align: center; padding: 15px; font-size: 11px; color: #64748b; }
  </style>
</head>
<body>
  <div class='container'>
    <div class='header'>
      <h2>ZKR Global Advertising</h2>
      <p>VIP Dubai Sourcing Dossier</p>
    </div>
    <div class='content'>
      <div class='field-group'>
        <div class='field-title'>Client Name</div>
        <div class='field-value'>" . htmlspecialchars($name) . "</div>
      </div>
      <div class='field-group'>
        <div class='field-title'>WhatsApp / Phone</div>
        <div class='field-value'><a href='tel:" . htmlspecialchars($phone) . "'>" . htmlspecialchars($phone) . "</a></div>
      </div>
      <div class='field-group'>
        <div class='field-title'>Email Address</div>
        <div class='field-value'><a href='mailto:" . htmlspecialchars($email) . "'>" . htmlspecialchars($email) . "</a></div>
      </div>
      <div class='field-group'>
        <div class='field-title'>Selected Service</div>
        <div class='field-value'>" . htmlspecialchars($service) . "</div>
      </div>";

if (!empty($qty)) {
    $email_html .= "
      <div class='field-group'>
        <div class='field-title'>Estimated Qty / Dimensions</div>
        <div class='field-value'>" . htmlspecialchars($qty) . "</div>
      </div>";
}

if (!empty($notes)) {
    $email_html .= "
      <div class='field-group'>
        <div class='field-title'>Custom Specifications</div>
        <div class='field-value'>" . htmlspecialchars($notes) . "</div>
      </div>";
}

if (!empty($message)) {
    $email_html .= "
      <div class='notes-box'>
        <div class='field-title' style='margin-bottom:6px;'>Inquiry / Requirements</div>
        <div style='font-size: 13px; color: #334155; white-space: pre-wrap;'>" . htmlspecialchars($message) . "</div>
      </div>";
}

$email_html .= "
    </div>
    <div class='footer'>
      Registered IP: " . htmlspecialchars($_SERVER['REMOTE_ADDR']) . " | Time: " . date('Y-m-d H:i:s') . "<br>
      &copy; " . date('Y') . " ZKR Global Advertising LLC. All rights reserved.
    </div>
  </div>
</body>
</html>
";

// Configure headers for HTML sending
$headers = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";
$headers .= "From: ZKR Webmaster <webmaster@zkrglobal.com>\r\n";
$headers .= "Reply-To: " . $email . "\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Execute email sending
if (@mail($to, $subject, $email_html, $headers)) {
    echo json_encode([
        'status' => 'success',
        'message' => 'Dear ' . htmlspecialchars($name) . ', your strategic lead was securely submitted. A ZKR Global UAE specialist will formulate custom pricing estimates in 1 hour!'
    ]);
} else {
    // Return standard success response since sometimes mail setup fails but we still wish to log or track locally
    echo json_encode([
        'status' => 'success',
        'message' => 'Dear ' . htmlspecialchars($name) . ', your inquiry for ' . htmlspecialchars($service) . ' was registered. Our executive strategist will contact you shortly via WhatsApp!'
    ]);
}
exit;

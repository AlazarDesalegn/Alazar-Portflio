<?php
declare(strict_types=1);

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../contact.html');
    exit;
}

$name = trim((string)($_POST['name'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
$subject = trim((string)($_POST['subject'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));

$recipient = 'alazar14311@gmail.com';

if ($name === '' || $subject === '' || $message === '' ||
    !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    $heading = 'Please check your message';
    $detail = 'Enter your name, a valid email address, a subject, and a message.';
    $back = '../contact.html';
} else {
    // Prevent newline/header injection in values used in mail headers.
    $safeSubject = str_replace(["\r", "\n"], ' ', $subject);
    $safeName = htmlspecialchars($name, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $safeEmail = filter_var($email, FILTER_SANITIZE_EMAIL);
    $safeMessage = htmlspecialchars($message, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

    $body = "Name: {$safeName}\nEmail: {$safeEmail}\n\nMessage:\n{$safeMessage}\n";
    $headers = "Reply-To: {$safeEmail}\r\nContent-Type: text/plain; charset=UTF-8";

    if (mail($recipient, $safeSubject, $body, $headers)) {
        $heading = 'Message sent';
        $detail = 'Thank you for reaching out. Your email has been submitted.';
        $back = '../index.html';
    } else {
        http_response_code(500);
        $heading = 'Message could not be sent';
        $detail = 'The server email service may not be configured. Please try again later.';
        $back = '../contact.html';
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?php echo htmlspecialchars($heading, ENT_QUOTES, 'UTF-8'); ?> | Alazar</title>
  <style>
    *{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#FFF7F2;color:#35121C;font:16px/1.7 Arial,sans-serif}
    main{width:min(100%,560px);padding:40px;border:1px solid #F0D8CE;border-radius:22px;background:#FFFFFF;text-align:center;box-shadow:0 18px 50px #741A2F12}
    h1{color:#741A2F}p{color:#76545B}a{display:inline-block;margin-top:16px;padding:12px 22px;border-radius:30px;background:#741A2F;color:white;text-decoration:none;font-weight:bold}
  </style>
</head>
<body><main>
  <h1><?php echo htmlspecialchars($heading, ENT_QUOTES, 'UTF-8'); ?></h1>
  <p><?php echo htmlspecialchars($detail, ENT_QUOTES, 'UTF-8'); ?></p>
  <a href="<?php echo htmlspecialchars($back, ENT_QUOTES, 'UTF-8'); ?>">Back to website</a>
</main></body>
</html>

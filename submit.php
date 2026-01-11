

<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer-master/src/Exception.php';
require 'PHPMailer-master/src/PHPMailer.php';
require 'PHPMailer-master/src/SMTP.php';

header('Content-Type: application/json');

// ❗ TEMPORARILY ENABLE ERRORS FOR DEBUG
error_reporting(E_ALL);
ini_set('display_errors', 1);

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["status" => "failed", "error" => "Invalid request"]);
    exit;
}

if (!isset($_FILES['fileUpload']) || $_FILES['fileUpload']['error'] !== 0) {
    echo json_encode(["status" => "failed", "error" => "File upload error"]);
    exit;
}

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host = 'smtp.gmail.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'iccetconf2026@gmail.com';
    $mail->Password = 'juyq dfox zyod jvxn'; // ⚠️ App password only
    $mail->SMTPSecure = 'tls';
    $mail->Port = 587;

    $mail->setFrom('iccetconf2026@gmail.com', 'Conference Registration');
    $mail->addAddress('priyajass33@gmail.com');

    $mail->addAttachment(
        $_FILES['fileUpload']['tmp_name'],
        $_FILES['fileUpload']['name']
    );

    $mail->Subject = 'New Conference Registration';
   $mail->Body =
        "Name: {$_POST['fullname']}\n" .
        "Email: {$_POST['email']}\n" .
        "Mobile: {$_POST['mobile']}\n" .
        "Institution: {$_POST['institution']}\n" .
        "Country: {$_POST['country']}\n" .
        "Category: {$_POST['category']}\n" .
        "Presentation: {$_POST['presentation']}\n";

   $mail->send();

    echo json_encode(["status" => "success"]);
    exit;

} catch (Exception $e) {
    echo json_encode([
        "status" => "failed",
        "error" => $mail->ErrorInfo
    ]);
    exit;
}

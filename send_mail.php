<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'phpmailer/src/Exception.php';
require 'phpmailer/src/PHPMailer.php';
require 'phpmailer/src/SMTP.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    $message = htmlspecialchars($_POST['message']);

    $mail = new PHPMailer(true);

    try {
        // SMTP settings
        $mail->isSMTP();
        $mail->Host = 'smtp.gmail.com';
        $mail->SMTPAuth = true;

        // 👉 Weka Gmail yako na App Password hapa
        $mail->Username = 'ubembetv@gmail.com';  
        $mail->Password = 'xxxxxxxxxxxxxxxx'; // ← weka App Password ya Gmail (si password ya kawaida)

        $mail->SMTPSecure = 'tls';
        $mail->Port = 587;

        // Sender and recipient
        $mail->setFrom($email, $name);
        $mail->addAddress('ubembetv@gmail.com'); // Email ya kupokea ujumbe

        // Content
        $mail->isHTML(true);
        $mail->Subject = "Ujumbe Mpya kutoka Ubembe TV Website";
        $mail->Body    = "<b>Jina:</b> $name <br>
                          <b>Email:</b> $email <br><br>
                          <b>Ujumbe:</b><br>$message";

        $mail->send();
        echo "<script>alert('✅ Ujumbe umetumwa kwa mafanikio!'); window.location.href='Contact.html';</script>";
    } catch (Exception $e) {
        echo "<script>alert('❌ Imeshindikana kutuma ujumbe: {$mail->ErrorInfo}'); window.location.href='Contact.html';</script>";
    }
}
?>

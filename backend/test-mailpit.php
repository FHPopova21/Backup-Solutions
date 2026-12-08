<?php

require __DIR__ . "/vendor/autoload.php";

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

$mail = new PHPMailer(true);

try {
    // SMTP настройки само за локален тест
    $mail->isSMTP();
    $mail->Host = "127.0.0.1";
    $mail->Port = 1025;
    $mail->SMTPAuth = false;
    $mail->SMTPAutoTLS = false;

    // Имейл съобщение
    $mail->CharSet = "UTF-8";
    $mail->setFrom("noreply@example.test", "Backup Solutions TEST");
    $mail->addAddress("recipient@example.test");

    $mail->isHTML(false);
    $mail->Subject = "Тестово запитване - Backup Solutions";
    $mail->Body = "Здравейте!\n\nТова е първият ни тестов имейл от PHP.";

    $mail->send();

    echo "Имейлът е приет от Mailpit!";
} catch (Exception $e) {
    echo "SMTP грешка: " . $e->getMessage();
}

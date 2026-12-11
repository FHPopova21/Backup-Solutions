<?php

require_once __DIR__ . "/vendor/autoload.php";

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

function sendQuoteEmail(array $quote): bool
{
    if (!getenv("SMTP_HOST") || !getenv("SMTP_PORT")) {
        error_log("SMTP configuration is missing.");
        return false;
    }


    $fromEmail = getenv("SMTP_FROM_EMAIL");
    $toEmail = getenv("QUOTE_TO_EMAIL");

    if (
        !is_string($fromEmail) ||
        !filter_var($fromEmail, FILTER_VALIDATE_EMAIL) ||
        !is_string($toEmail) ||
        !filter_var($toEmail, FILTER_VALIDATE_EMAIL)
    ) {
        error_log("Invalid email configuration.");
        return false;
    }


    $mail = new PHPMailer(true);

    try {
        // 1. SMTP конфигурация - само за Mailpit
        $mail->isSMTP();
        $mail->Host = getenv("SMTP_HOST");
        $mail->Port = (int) getenv("SMTP_PORT");

        $smtpAuth = getenv("SMTP_AUTH") === "1";

        $mail->SMTPAuth = $smtpAuth;

        if ($smtpAuth) {
            // Реален SMTP сървър
            $username = getenv("SMTP_USERNAME");
            $password = getenv("SMTP_PASSWORD");

            if (
                !is_string($username) || $username === "" ||
                !is_string($password) || $password === ""
            ) {
                throw new Exception("Missing SMTP credentials.");
            }

            $mail->Username = $username;
            $mail->Password = $password;
            if ($mail->Port === 465) {
                $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
            } elseif ($mail->Port === 587) {
                $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
            } else {
                throw new Exception("Unsupported SMTP port.");
            }
        } else {
            // Разрешаваме SMTP без удостоверяване
            // единствено за локалния Mailpit
            if ($mail->Host !== "127.0.0.1" || $mail->Port !== 1025) {
                throw new Exception("Unauthenticated SMTP is not allowed.");
            }

            $mail->SMTPAutoTLS = false;
        }

        // 2. Подател и получател
        $mail->CharSet = "UTF-8";

        $mail->setFrom($fromEmail, "Backup Solutions");
        $mail->addAddress($toEmail);

        // Отговорите ще отиват към клиента
        $mail->addReplyTo(
            $quote["email"],
            $quote["fullName"]
        );

        // 3. Данните от запитването
        $name = $quote["fullName"];
        $company = $quote["company"] ?: "Не е посочена";
        $email = $quote["email"];
        $phone = $quote["phone"] ?: "Не е посочен";

        $serviceNames = [
            "video-surveillance" => "Видеонаблюдение",
            "networking" => "Изграждане на локални мрежи",
            "maintenance" => "Абонаментна поддръжка",
            "equipment" => "Комуникационно оборудване",
            "iot" => "IoT и интелигентна автоматизация"
        ];

        $service = $serviceNames[$quote["service"]] ?? "Друга услуга";
        $description = $quote["description"];

        // 4. Съдържание на имейла
        $mail->isHTML(false);

        $mail->Subject = "Ново запитване - Backup Solutions";

        $mail->Body =
            "НОВО ЗАПИТВАНЕ\n\n" .
            "Име: $name\n" .
            "Фирма: $company\n" .
            "Имейл: $email\n" .
            "Телефон: $phone\n" .
            "Услуга: $service\n\n" .
            "Описание на проекта:\n" .
            "$description\n";

        // 5. Изпращане
        $mail->send();

        return true;

    } catch (Exception $e) {

        error_log(
            "Quote email failed: " . $e->getMessage()
        );

        return false;
    }
}

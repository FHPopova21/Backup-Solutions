<?php

require_once __DIR__ . "/verify_turnstile.php";
require_once __DIR__ . "/send-quote-email.php";
require_once __DIR__ . "/rate-limit.php";

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

header("Content-Type: application/json; charset=utf-8");

$origin = $_SERVER["HTTP_ORIGIN"] ?? "";

$isLocal = in_array(
    $_SERVER["SERVER_NAME"] ?? "",
    ["localhost", "127.0.0.1"],
    true
);

if ($isLocal && $origin === "http://localhost:3000") {
    header("Access-Control-Allow-Origin: http://localhost:3000");
    header("Access-Control-Allow-Methods: POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");
    header("Vary: Origin");

    if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
        http_response_code(204);
        exit;
    }
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    header("Allow: POST");

    echo json_encode([
        "success" => false,
        "message" => "Методът не е разрешен!"
    ], JSON_UNESCAPED_UNICODE);

    exit;
}


$ip = $_SERVER["REMOTE_ADDR"] ?? "";

if ($ip === "") {
    http_response_code(503);

    echo json_encode([
        "success" => false,
        "message" => "Услугата временно не е достъпна."
    ], JSON_UNESCAPED_UNICODE);

    exit;
}

$rateLimit = checkRateLimit($ip, 5, 600);

if (!$rateLimit["allowed"]) {
    http_response_code(429);

    header("Retry-After: " . (int) $rateLimit["retryAfter"]);

    echo json_encode([
        "success" => false,
        "message" => "Твърде много опити. Моля, опитайте отново по-късно."
    ], JSON_UNESCAPED_UNICODE);

    exit;
}


$contentType = $_SERVER["CONTENT_TYPE"] ?? "";
$mimeType = strtolower(trim(explode(";", $contentType)[0]));

if ($mimeType !== "application/json") {
    http_response_code(415);
    echo json_encode([
        "success" => false,
        "message" => "Грешен формат на данните"
    ], JSON_UNESCAPED_UNICODE);

    exit;
}

// Прочитаме JSON от заявката
$maxBodySize = 8192;

$rawData = file_get_contents(
    "php://input",
    false,
    null,
    0,
    $maxBodySize + 1
);

if ($rawData === false) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Грешка при четене на данните."
    ], JSON_UNESCAPED_UNICODE);

    exit;
} elseif (strlen($rawData) > $maxBodySize) {
    http_response_code(413);
    echo json_encode([
        "success" => false,
        "message" => "Превишен размер на заявката"
    ], JSON_UNESCAPED_UNICODE);

    exit;
}

$data = json_decode($rawData, true);

// Проверяваме дали JSON е валиден
if (!is_array($data) || json_last_error() !== JSON_ERROR_NONE) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "Невалидни JSON данни."
    ], JSON_UNESCAPED_UNICODE);

    exit;
}

// Извличаме полетата
$fullName = $data["fullName"] ?? null;
$email = $data["email"] ?? null;

// Проверяваме дали са непразни текстови стойности
if (
    !is_string($fullName) ||
    trim($fullName) === "" ||
    !is_string($email) ||
    trim($email) === ""
) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "Името и имейлът са задължителни."
    ], JSON_UNESCAPED_UNICODE);

    exit;
}

$email = trim($email);

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "Невалиден имейл адрес."
    ], JSON_UNESCAPED_UNICODE);

    exit;
}

$nameLength = mb_strlen(trim($fullName));

if ($nameLength < 2 || $nameLength > 100) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Невалидно име."
    ], JSON_UNESCAPED_UNICODE);

    exit;
}

$service = $data["service"] ?? null;
$allowedServices = [
    "video-surveillance",
    "networking",
    "maintenance",
    "equipment",
    "iot"
];

if (
    !is_string($service) ||
    !in_array($service, $allowedServices, true)
) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Моля изберете услуга"
    ], JSON_UNESCAPED_UNICODE);

    exit;
}

$description = $data["description"] ?? null;

if (
    !is_string($description) ||
    mb_strlen(trim($description)) < 10 ||
    mb_strlen(trim($description)) > 2000
) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Моля опишете вашия казус"
    ], JSON_UNESCAPED_UNICODE);

    exit;
}

$phone = $data["phone"] ?? "";

if (
    !is_string($phone) ||
    mb_strlen(trim($phone)) > 30
) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "Невалиден телефонен номер."
    ], JSON_UNESCAPED_UNICODE);

    exit;
}

$company = $data["company"] ?? "";

if (
    !is_string($company) ||
    mb_strlen(trim($company)) > 150
) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "Невалидно име на фирма."
    ], JSON_UNESCAPED_UNICODE);

    exit;
}


$turnstileToken = $data["turnstileToken"] ?? null;

if (
    !is_string($turnstileToken) ||
    $turnstileToken === "" ||
    !verifyTurnstile($turnstileToken)
) {
    http_response_code(403);

    echo json_encode([
        "success" => false,
        "message" => "Неуспешна проверка за сигурност."
    ], JSON_UNESCAPED_UNICODE);

    exit;
}


$quote = [
    "fullName" => trim($data["fullName"]),
    "company" => trim($data["company"] ?? ""),
    "email" => trim($data["email"]),
    "phone" => trim($data["phone"] ?? ""),
    "service" => $data["service"],
    "description" => trim($data["description"])
];

// Опитваме да изпратим имейла.
$emailSent = sendQuoteEmail($quote);

if (!$emailSent) {
    http_response_code(502);

    echo json_encode([
        "success" => false,
        "message" => "Запитването не можа да бъде изпратено. Моля, опитайте отново."
    ], JSON_UNESCAPED_UNICODE);

    exit;
}

// Успех само ако SMTP сървърът е приел съобщението.
http_response_code(200);

echo json_encode([
    "success" => true,
    "message" => "Запитването е изпратено успешно!"
], JSON_UNESCAPED_UNICODE);


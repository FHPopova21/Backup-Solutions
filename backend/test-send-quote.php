<?php

require_once __DIR__ . "/send-quote-email.php";

$quote = [
    "fullName" => "Иван Иванов",
    "company" => "ABC",
    "email" => "ivan@example.com",
    "phone" => "089258295",
    "service" => "networking",
    "description" => "Изграждане на локална мрежа за офис."
];

$result = sendQuoteEmail($quote);

var_dump($result);

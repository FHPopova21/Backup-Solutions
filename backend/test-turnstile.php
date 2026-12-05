<?php

$token = "XXXX.DUMMY.TOKEN.XXXX";
$secret = getenv("TURNSTILE_SECRET_KEY");

$url = "https://challenges.cloudflare.com/turnstile/v0/siteverify";


$ch = curl_init($url);

curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => http_build_query([
        "secret" => $secret,
        "response" => $token
    ]),
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 5,
    CURLOPT_TIMEOUT => 10
]);

$result = curl_exec($ch);


var_dump($result);
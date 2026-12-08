<?php

function verifyTurnstile(string $token): bool
{
    $secret = getenv("TURNSTILE_SECRET_KEY");

    if ($token === "" || strlen($token) > 2048) {
        return false;
    }

    if (!is_string($secret) || $secret === "") {
        return false;
    }

    //adres na cloudflare api
    $url = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

    // създаване на cURL заявка
    $ch = curl_init($url);

    if ($ch === false) {
        return false;
    }


    //конфигуриране на ПОСТ заявка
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

    //изпращане на заявката 
    $result = curl_exec($ch);

    //проверка на http status
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);


    if ($result === false || $httpCode !== 200) {
        return false;
    }


    $data = json_decode($result, true);

    // Разрешени домейни
    $hostnames = getenv("TURNSTILE_ALLOWED_HOSTNAMES");

    if (!is_string($hostnames) || trim($hostnames) === "") {
        return false;
    }

    $allowedHostnames = array_map(
        "trim",
        explode(",", $hostnames)
    );

    // Проверяваме както успеха, така и домейна.
    return is_array($data)
        && ($data["success"] ?? false) === true
        && is_string($data["hostname"] ?? null)
        && in_array(
            $data["hostname"],
            $allowedHostnames,
            true
        );


}
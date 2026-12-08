<?php

require __DIR__ . "/verify_turnstile.php";

$result = verifyTurnstile("0x4AAAAAACJm36K5_D7nN05K");

var_dump($result);
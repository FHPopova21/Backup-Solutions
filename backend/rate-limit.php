<?php

function checkRateLimit(
    string $ip,
    int $maxRequests = 5,
    int $windowSeconds = 600
): array {
    $directory = getenv("RATE_LIMIT_DIR")
        ?: sys_get_temp_dir() . "/backup-solutions-rate-limit";

    // Създаваме частна директория за броячите.
    if (
        !is_dir($directory) &&
        !@mkdir($directory, 0700, true) &&
        !is_dir($directory)
    ) {
        return ["allowed" => false, "retryAfter" => 60];
    }

    // Не записваме IP адреса в името на файла.
    $filename = $directory . "/" . hash("sha256", $ip) . ".json";

    $file = @fopen($filename, "c+");

    if ($file === false) {
        return ["allowed" => false, "retryAfter" => 60];
    }

    try {
        if (!flock($file, LOCK_EX)) {
            return ["allowed" => false, "retryAfter" => 60];
        }

        rewind($file);
        $stored = stream_get_contents($file);
        $data = json_decode($stored ?: "{}", true);

        $now = time();
        $start = (int) ($data["start"] ?? 0);
        $count = (int) ($data["count"] ?? 0);

        // Започваме нов период, ако старият е изтекъл.
        if ($start <= 0 || $now - $start >= $windowSeconds) {
            $start = $now;
            $count = 0;
        }

        if ($count >= $maxRequests) {
            return [
                "allowed" => false,
                "retryAfter" => max(1, $windowSeconds - ($now - $start))
            ];
        }

        $count++;

        $json = json_encode([
            "start" => $start,
            "count" => $count
        ]);

        rewind($file);

        if (
            !ftruncate($file, 0) ||
            fwrite($file, $json) === false ||
            !fflush($file)
        ) {
            return ["allowed" => false, "retryAfter" => 60];
        }

        return ["allowed" => true, "retryAfter" => 0];

    } finally {
        flock($file, LOCK_UN);
        fclose($file);
    }
}

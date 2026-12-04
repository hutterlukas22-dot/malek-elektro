<?php
// Málek Elektro — příjem poptávky z webu. Odešle e-mail s přílohami a vrátí JSON.
// Požadavky: PHP 8+, funkční mail() (nebo nahradit PHPMailerem se SMTP). Nastavte konstanty níže.
declare(strict_types=1);

const TO       = 'jiri.malek@malek-elektro.cz';
const FROM     = 'web@malek-elektro.cz';          // adresa na stejné doméně kvůli SPF/DMARC
const MAX_FILES = 5;
const MAX_SIZE  = 10 * 1024 * 1024;
const ALLOWED   = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'application/pdf'];

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function out(int $code, array $data): never { http_response_code($code); echo json_encode($data, JSON_UNESCAPED_UNICODE); exit; }
function clean(string $k, int $max = 500): string { return mb_substr(trim(strip_tags((string)($_POST[$k] ?? ''))), 0, $max); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, ['ok' => false, 'error' => 'method']);
if (!empty($_POST['web'])) out(200, ['ok' => true, 'id' => 'OK']); // honeypot — tiše zahodit

// jednoduchý limit: 5 poptávek / 10 min z jedné IP
$ipFile = sys_get_temp_dir() . '/malek_' . md5($_SERVER['REMOTE_ADDR'] ?? '');
$hits = array_filter(json_decode(@file_get_contents($ipFile) ?: '[]', true) ?: [], fn($t) => $t > time() - 600);
if (count($hits) >= 5) out(429, ['ok' => false, 'error' => 'rate']);
$hits[] = time(); @file_put_contents($ipFile, json_encode(array_values($hits)));

$d = [
  'Služby'   => implode(', ', array_map(fn($s) => mb_substr(strip_tags((string)$s), 0, 80), (array)($_POST['sluzby'] ?? []))),
  'Objekt'   => clean('objekt', 60),
  'Lokalita' => clean('lokalita', 120),
  'Plocha'   => clean('plocha', 20),
  'Termín'   => clean('termin', 40),
  'Jméno'    => clean('jmeno', 120),
  'Telefon'  => clean('telefon', 40),
  'E-mail'   => clean('email', 160),
];
$popis = clean('popis', 5000);

if ($d['Služby'] === '' || $d['Lokalita'] === '' || mb_strlen($d['Jméno']) < 3
  || !filter_var($d['E-mail'], FILTER_VALIDATE_EMAIL) || !preg_match('/^[+\d][\d\s]{8,}$/', $d['Telefon'])
  || ($_POST['souhlas'] ?? '') !== 'ano') out(422, ['ok' => false, 'error' => 'validation']);

$id = 'P' . date('ymd') . '-' . strtoupper(substr(bin2hex(random_bytes(3)), 0, 4));

// přílohy
$files = [];
if (!empty($_FILES['prilohy']['name'][0])) {
  $n = count($_FILES['prilohy']['name']);
  if ($n > MAX_FILES) out(422, ['ok' => false, 'error' => 'files']);
  $finfo = new finfo(FILEINFO_MIME_TYPE);
  for ($i = 0; $i < $n; $i++) {
    if ($_FILES['prilohy']['error'][$i] !== UPLOAD_ERR_OK) continue;
    $tmp = $_FILES['prilohy']['tmp_name'][$i];
    $mime = $finfo->file($tmp);
    if ($_FILES['prilohy']['size'][$i] > MAX_SIZE || !in_array($mime, ALLOWED, true)) out(422, ['ok' => false, 'error' => 'files']);
    $files[] = ['name' => preg_replace('/[^\w.\-]+/u', '_', basename($_FILES['prilohy']['name'][$i])), 'mime' => $mime, 'data' => file_get_contents($tmp)];
  }
}

$text = "Nová poptávka z webu malek-elektro.cz ($id)\n\n";
foreach ($d as $k => $v) if ($v !== '') $text .= str_pad($k . ':', 11) . $v . "\n";
$text .= "\nPopis:\n" . ($popis ?: '—') . "\n";

$b = 'b' . bin2hex(random_bytes(8));
$headers = implode("\r\n", [
  'From: Web Málek Elektro <' . FROM . '>',
  'Reply-To: ' . $d['E-mail'],
  'MIME-Version: 1.0',
  "Content-Type: multipart/mixed; boundary=\"$b\"",
]);
$body = "--$b\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text));
foreach ($files as $f) {
  $body .= "--$b\r\nContent-Type: {$f['mime']}; name=\"{$f['name']}\"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"{$f['name']}\"\r\n\r\n" . chunk_split(base64_encode($f['data']));
}
$body .= "--$b--";

$subject = '=?UTF-8?B?' . base64_encode("Poptávka $id — {$d['Jméno']}, {$d['Lokalita']}") . '?=';
if (!mail(TO, $subject, $body, $headers, '-f' . FROM)) out(500, ['ok' => false, 'error' => 'mail']);

// potvrzení zákazníkovi
$confirm = "Dobrý den,\n\nděkujeme za poptávku ($id). Ozveme se vám obvykle do jednoho pracovního dne.\n\nJiří Málek\nMálek Elektro\n+420 721 552 498\nwww.malek-elektro.cz\n";
@mail($d['E-mail'], '=?UTF-8?B?' . base64_encode('Přijali jsme vaši poptávku — Málek Elektro') . '?=', $confirm,
  "From: Málek Elektro <" . FROM . ">\r\nReply-To: " . TO . "\r\nContent-Type: text/plain; charset=UTF-8", '-f' . FROM);

out(200, ['ok' => true, 'id' => $id]);

<?php
/**
 * VozTTS v3 — Backend PHP Unificado e leve sem banco de dados
 */

// Configurações de exibição de erros
ini_set('display_errors', 0);
error_reporting(E_ALL);

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// ── Diretorios ──
$base_dir = __DIR__;

// Helpers
function send_json($data, $code = 200) {
    header('Content-Type: application/json; charset=utf-8');
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function send_error($msg, $code = 400) {
    send_json(['detail' => $msg, 'error' => $msg], $code);
}

// ══════════════════════════════════════════════
// Rotas da API
// ══════════════════════════════════════════════
$route = isset($_GET['route']) ? $_GET['route'] : '';

// Limpar caracteres estranhos da rota
$route = trim(filter_var($route, FILTER_DEFAULT));

switch ($route) {
    case 'models':
        handle_models();
        break;
    case 'synthesize':
        handle_synthesize();
        break;
    case 'upload-pdf':
        handle_upload_pdf();
        break;
    default:
        send_error("Rota não encontrada: " . $route, 404);
}

// ── GET /api/models ──
function handle_models() {
    $models = [
        "faber-medium" => [
            "name" => "Edvanp",
            "gender" => "Masculino",
            "quality" => "medium",
            "description" => "Voz masculina clara e articulada",
            "model_file" => "pt_BR-faber-medium.onnx"
        ],
        "cadu-medium" => [
            "name" => "Jompis",
            "gender" => "Masculino",
            "quality" => "medium",
            "description" => "Voz masculina natural e fluida",
            "model_file" => "pt_BR-cadu-medium.onnx"
        ]
    ];
    send_json(["models" => $models]);
}

// ── POST /api/synthesize ──
function handle_synthesize() {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        send_error("Método não suportado", 405);
    }

    $raw_input = file_get_contents('php://input');
    $data = json_decode($raw_input, true);
    if (!$data) {
        send_error("JSON inválido");
    }

    $text = isset($data['text']) ? trim($data['text']) : '';
    if (empty($text)) {
        send_error("O texto não pode ser vazio");
    }

    $model = isset($data['model']) ? $data['model'] : 'faber-medium';
    if (!in_array($model, ['faber-medium', 'cadu-medium'])) {
        $model = 'faber-medium'; // Forçar um modelo válido do usuário
    }
    
    $speed = isset($data['speed']) ? (float)$data['speed'] : 1.0;
    $noise_scale = isset($data['noise_scale']) ? (float)$data['noise_scale'] : 0.667;
    $noise_w = isset($data['noise_w']) ? (float)$data['noise_w'] : 0.8;
    $sentence_silence = isset($data['sentence_silence']) ? (float)$data['sentence_silence'] : 0.3;
    $output_format = isset($data['output_format']) ? strtolower($data['output_format']) : 'mp3';
    if (!in_array($output_format, ['mp3', 'wav'])) {
        $output_format = 'mp3';
    }

    // Configurar o streaming do PHP para enviar o progresso em tempo real (NDJSON)
    header('Content-Type: application/x-ndjson; charset=utf-8');
    header('Cache-Control: no-cache');
    header('Connection: keep-alive');
    header('X-Accel-Buffering: no'); // Evita buffering no Nginx se houver proxy
    
    // Desativar buffering do PHP
    while (ob_get_level() > 0) {
        ob_end_flush();
    }
    ob_implicit_flush(true);

    $t0 = microtime(true);
    $aid = substr(uniqid(), -8);
    $ts = time();
    
    try {
        // 1. Verificar se a API local FastAPI está ativa
        $use_local_fastapi = false;
        $ch = @curl_init('http://localhost:8000/api/models');
        @curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        @curl_setopt($ch, CURLOPT_TIMEOUT, 1);
        @curl_exec($ch);
        $http_code = @curl_getinfo($ch, CURLINFO_HTTP_CODE);
        @curl_close($ch);
        if ($http_code === 200) {
            $use_local_fastapi = true;
        }

        if ($use_local_fastapi) {
            echo json_encode(["progress" => 15.0, "status" => "Conectando ao servidor local FastAPI..."]) . "\n";
            flush();
            
            $payload = [
                'text' => $text,
                'model' => $model,
                'speed' => $speed,
                'noise_scale' => $noise_scale,
                'noise_w' => $noise_w,
                'sentence_silence' => $sentence_silence,
                'output_format' => $output_format
            ];

            $ch = curl_init('http://localhost:8000/api/synthesize');
            curl_setopt($ch, CURLOPT_POST, true);
            curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
            curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, false); // Escreve direto na saída para streaming
            curl_setopt($ch, CURLOPT_WRITEFUNCTION, function($curl, $data_chunk) {
                echo $data_chunk;
                flush();
                return strlen($data_chunk);
            });
            
            $res = curl_exec($ch);
            curl_close($ch);
            exit;
        } else {
            // 2. Executar o binário de voz diretamente
            echo json_encode(["progress" => 20.0, "status" => "Executando síntese nativa..."]) . "\n";
            flush();

            // O sintetizador sempre gera áudio em formato WAV
            $actual_format = 'wav';
            $filepath = tempnam(sys_get_temp_dir(), 'piper_out') . '.wav';
            
            $model_path = get_model_path($model);

            echo json_encode(["progress" => 50.0, "status" => "Sintetizando áudio..."]) . "\n";
            flush();

            synthesize_via_piper_binary($text, $model_path, $filepath, $speed, $noise_scale, $noise_w, $sentence_silence);

            echo json_encode(["progress" => 90.0, "status" => "Gravando arquivo final..."]) . "\n";
            flush();
        }

        // Medir resultados finais
        $elapsed = microtime(true) - $t0;
        $fsize = filesize($filepath);
        $duration = get_audio_duration($filepath, $actual_format);
        $word_ts = get_word_timestamps($text, $duration);

        // Ler dados e apagar o arquivo temporário do servidor imediatamente
        $audio_data = file_get_contents($filepath);
        $audio_base64 = base64_encode($audio_data);
        @unlink($filepath);

        echo json_encode([
            "success" => true,
            "audio_url" => "",
            "audio_base64" => $audio_base64,
            "duration" => round($duration, 2),
            "processing_time" => round($elapsed, 3),
            "file_size" => $fsize,
            "format" => $actual_format,
            "id" => $aid,
            "word_timestamps" => $word_ts
        ]) . "\n";

    } catch (Exception $e) {
        if (isset($filepath) && file_exists($filepath)) {
            unlink($filepath);
        }
        echo json_encode(["error" => $e->getMessage()]) . "\n";
    }
}

// ── POST /api/upload-pdf ──
function handle_upload_pdf() {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        send_error("Método não suportado", 405);
    }

    if (!isset($_FILES['file'])) {
        send_error("Nenhum arquivo enviado");
    }

    $file = $_FILES['file'];
    if ($file['error'] !== UPLOAD_ERR_OK) {
        send_error("Erro de upload: " . $file['error']);
    }

    $filename = $file['name'];
    if (strtolower(pathinfo($filename, PATHINFO_EXTENSION)) !== 'pdf') {
        send_error("Apenas arquivos PDF são aceitos");
    }

    try {
        $pdf_content = file_get_contents($file['tmp_name']);
        if (!$pdf_content) {
            throw new Exception("Falha ao ler o arquivo temporário.");
        }

        $full_text = parse_pdf($pdf_content);
        if (empty($full_text)) {
            throw new Exception("O PDF não contém texto extraível ou está escaneado.");
        }

        $pages = count_pdf_pages($pdf_content);

        send_json([
            "success" => true,
            "text" => mb_substr($full_text, 0, 10000), // Limite amigável
            "pages" => $pages,
            "total_chars" => mb_strlen($full_text)
        ]);

    } catch (Exception $e) {
        send_error("Erro ao ler PDF: " . $e->getMessage(), 500);
    }
}



// ══════════════════════════════════════════════
// Algoritmo de Extração de Texto de PDF (Pure PHP)
// ══════════════════════════════════════════════
function parse_pdf($data) {
    $text = '';
    $pos = 0;
    while (($pos = strpos($data, 'stream', $pos)) !== false) {
        $pos += 6;
        if ($data[$pos] === "\r") $pos++;
        if ($data[$pos] === "\n") $pos++;
        
        $end = strpos($data, 'endstream', $pos);
        if ($end === false) break;
        
        $stream = substr($data, $pos, $end - $pos);
        $pos = $end + 9;
        
        // Descomprimir stream se estiver codificado em FlateDecode
        $decompressed = @gzuncompress($stream);
        if ($decompressed === false) {
            $decompressed = @gzinflate($stream);
            if ($decompressed === false) {
                $decompressed = @gzinflate(substr($stream, 2));
            }
        }
        
        $content = ($decompressed !== false) ? $decompressed : $stream;
        
        // Procurar blocos de texto BT ... ET
        preg_match_all('/BT(.*?)ET/is', $content, $bt_matches);
        foreach ($bt_matches[1] as $block) {
            // 1. Tj operator: (text) Tj
            preg_match_all('/\((.*?)\)\s*Tj/s', $block, $tj_matches);
            foreach ($tj_matches[1] as $match) {
                $text .= $match;
            }
            
            // 2. TJ operator: [ (text1) -120 (text2) ] TJ
            preg_match_all('/\[(.*?)\]\s*TJ/s', $block, $tj_array_matches);
            foreach ($tj_array_matches[1] as $arr_content) {
                preg_match_all('/\((.*?)\)/s', $arr_content, $str_matches);
                foreach ($str_matches[1] as $str) {
                    $text .= $str;
                }
                $text .= ' '; // Adicionar espaçamento de palavras
            }
            $text .= "\n";
        }
    }
    
    // Decodificar octal string do PDF (ex: \341 para letras acentuadas)
    $text = preg_replace_callback('/\\\\([0-7]{3})/', function($m) {
        return chr(octdec($m[1]));
    }, $text);
    
    // Decodificar caracteres especiais escapados do PDF
    $search = ['\\n', '\\r', '\\t', '\\v', '\\f', '\\(', '\\)', '\\\\'];
    $replace = ["\n", "\r", "\t", "\v", "\f", "(", ")", "\\"];
    $text = str_replace($search, $replace, $text);
    
    // Forçar codificação UTF-8
    if (!mb_check_encoding($text, 'UTF-8')) {
        $text = mb_convert_encoding($text, 'UTF-8', 'ISO-8859-1, Windows-1252');
    }
    
    // Higienizar múltiplos espaços e linhas
    $text = preg_replace('/ {2,}/', ' ', $text);
    $text = preg_replace('/\n{3,}/', "\n\n", $text);
    
    return trim($text);
}

function count_pdf_pages($pdf_content) {
    $count = preg_match_all('/\/Type\s*\/Page\b/i', $pdf_content, $matches);
    if ($count === 0 || $count === false) {
        $count = preg_match_all('/\/Count\s+(\d+)/i', $pdf_content, $matches);
        if ($count > 0) {
            return (int)$matches[1][0];
        }
        return 1;
    }
    return $count;
}

// ══════════════════════════════════════════════
// Cálculo de Duração de Áudio (Pure PHP)
// ══════════════════════════════════════════════
function get_audio_duration($path, $format = 'mp3') {
    if (!file_exists($path)) return 0;
    
    if ($format === 'wav') {
        $fp = fopen($path, 'rb');
        if (!$fp) return 0;
        fseek($fp, 20);
        $meta = unpack('vtype/vchannels/Vsamplerate/Vbyterate/vblockalign/vbitspersample', fread($fp, 16));
        fseek($fp, 40);
        $size_data = fread($fp, 4);
        fclose($fp);
        if (strlen($size_data) < 4) return 0;
        $data_size = unpack('Vsize', $size_data)['size'];
        if (!empty($meta['byterate'])) {
            return round($data_size / $meta['byterate'], 2);
        }
        return 0;
    } else {
        // Cálculo de duração de MP3 por Bitrate
        $fd = fopen($path, "rb");
        if (!$fd) return 0;
        
        $file_size = filesize($path);
        $offset = 0;
        
        // Ignorar cabeçalho ID3v2 se houver
        $header = fread($fd, 10);
        if (substr($header, 0, 3) === 'ID3') {
            $tag_size = ((ord($header[6]) & 0x7f) << 21) |
                        ((ord($header[7]) & 0x7f) << 14) |
                        ((ord($header[8]) & 0x7f) << 7) |
                        (ord($header[9]) & 0x7f);
            $offset = $tag_size + 10;
        }
        
        fseek($fd, $offset);
        
        $bitrates = [
            1 => [0, 32, 64, 96, 128, 160, 192, 224, 256, 320, 352, 384, 416, 448], // V1, L1
            2 => [0, 32, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320],    // V1, L2
            3 => [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 320],     // V1, L3
            4 => [0, 32, 48, 56, 64, 80, 96, 112, 128, 144, 160, 176, 192, 224, 256], // V2, L1
            5 => [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160]      // V2, L2/3
        ];
        
        $bitrate = 128; // Fallback se não detectar
        $found = false;
        
        while (!feof($fd) && ftell($fd) < $offset + 8192) {
            $b1 = ord(fread($fd, 1));
            if ($b1 === 0xFF) {
                $b2 = ord(fread($fd, 1));
                if (($b2 & 0xE0) === 0xE0) { // Sincronia de quadro MP3 encontrada!
                    $found = true;
                    $version = ($b2 & 0x18) >> 3; // 3 = V1, 2 = V2
                    $layer = ($b2 & 0x06) >> 1;   // 3 = L1, 2 = L2, 1 = L3
                    
                    $b3 = ord(fread($fd, 1));
                    $bitrate_index = ($b3 & 0xF0) >> 4;
                    
                    $list_idx = 3; 
                    if ($version === 3 && $layer === 3) $list_idx = 1;
                    elseif ($version === 3 && $layer === 2) $list_idx = 2;
                    elseif ($version === 3 && $layer === 1) $list_idx = 3;
                    elseif ($version !== 3 && $layer === 3) $list_idx = 4;
                    else $list_idx = 5;
                    
                    if (isset($bitrates[$list_idx][$bitrate_index])) {
                        $bitrate = $bitrates[$list_idx][$bitrate_index];
                    }
                    break;
                }
            }
        }
        fclose($fd);
        
        $audio_bytes = $file_size - $offset;
        if ($bitrate > 0) {
            return round(($audio_bytes * 8) / ($bitrate * 1000), 2);
        }
        return 0;
    }
}

// ══════════════════════════════════════════════
// Estimativa de Timestamps (Pure PHP)
// ══════════════════════════════════════════════
function get_word_timestamps($text, $duration) {
    $words = preg_split('/\s+/u', $text);
    $words = array_filter($words, function($w) { return trim($w) !== ''; });
    $words = array_values($words);
    
    if (empty($words)) {
        return [];
    }
    
    $word_weights = [];
    foreach ($words as $w) {
        $clean_w = preg_replace('/[^\w]/u', '', $w);
        if (empty($clean_w)) {
            $weight = 1.0;
        } else {
            $weight = mb_strlen($clean_w) * 0.5;
        }
        
        $last_char = mb_substr($w, -1);
        if (in_array($last_char, [',', '.', '?', '!', ':', ';'])) {
            $weight *= 1.5;
        }
        
        $word_weights[] = ['word' => $w, 'weight' => $weight];
    }
    
    $total_weight = array_sum(array_column($word_weights, 'weight'));
    if ($total_weight == 0) $total_weight = 1.0;
    
    $timestamps = [];
    $curr = 0.0;
    foreach ($word_weights as $w) {
        $dur = ($w['weight'] / $total_weight) * $duration;
        $timestamps[] = [
            'word' => $w['word'],
            'start' => round($curr, 3),
            'end' => round($curr + $dur, 3)
        ];
        $curr += $dur;
    }
    return $timestamps;
}

// ══════════════════════════════════════════════
// Text Chunking para Google Translate (limite 200)
// ══════════════════════════════════════════════
function split_text_into_chunks($text, $max_len = 180) {
    // Normalizar espaçamento
    $text = preg_replace('/\s+/u', ' ', $text);
    
    // Expressão para separar por palavras e pontuações de forma segura em UTF-8
    $words = preg_split('/(\s+)/u', $text, -1, PREG_SPLIT_DELIM_CAPTURE);
    
    $chunks = [];
    $current = '';
    
    foreach ($words as $word) {
        if (mb_strlen($current . $word) > $max_len) {
            $trimmed = trim($current);
            if (!empty($trimmed)) {
                $chunks[] = $trimmed;
            }
            $current = $word;
        } else {
            $current .= $word;
        }
    }
    
    $trimmed = trim($current);
    if (!empty($trimmed)) {
        $chunks[] = $trimmed;
    }
    
    return $chunks;
}

// ── Funções de execução direta do Piper ──
function get_model_path($model) {
    $filename = ($model === 'faber-medium') ? 'pt_BR-faber-medium.onnx' : 'pt_BR-cadu-medium.onnx';
    $path = __DIR__ . '/models/' . $filename;
    if (file_exists($path)) {
        return $path;
    }
    throw new Exception("Modelo ONNX '{$filename}' não encontrado na pasta 'models/'.");
}

function ensure_linux_dependencies() {
    if (strtoupper(substr(PHP_OS, 0, 3)) === 'WIN') {
        return;
    }
    
    $bin_dir = __DIR__ . '/bin';
    if (!is_dir($bin_dir)) {
        return;
    }
    
    $symlinks = [
        'libpiper_phonemize.so.1' => 'libpiper_phonemize.so.1.1.0',
        'libpiper_phonemize.so' => 'libpiper_phonemize.so.1.1.0',
        'libespeak-ng.so.1' => 'libespeak-ng.so.1.1.51',
        'libespeak-ng.so' => 'libespeak-ng.so.1.1.51',
        'libonnxruntime.so.1' => 'libonnxruntime.so.1.14.1',
        'libonnxruntime.so' => 'libonnxruntime.so.1.14.1'
    ];
    
    foreach ($symlinks as $link => $target) {
        $link_path = $bin_dir . '/' . $link;
        $target_path = $bin_dir . '/' . $target;
        
        if (file_exists($target_path) && !file_exists($link_path)) {
            if (function_exists('symlink')) {
                @symlink($target, $link_path);
            } else {
                @copy($target_path, $link_path);
            }
        }
    }
}

function synthesize_via_piper_binary($text, $model_path, $output_wav_path, $speed, $noise_scale, $noise_w, $sentence_silence) {
    if (!function_exists('proc_open')) {
        throw new Exception("A função PHP 'proc_open' está desabilitada nas configurações de segurança do seu servidor (Hostinger). Por favor, acesse o painel de controle da Hostinger (hPanel -> Configurações do PHP -> Funções Desabilitadas) e remova 'proc_open' da lista para permitir a síntese de voz nativa.");
    }
    
    $length_scale = 1.0 / max(0.5, min(2.0, $speed));
    
    if (strtoupper(substr(PHP_OS, 0, 3)) === 'WIN') {
        // Windows (Laragon Local) - Executar piper.exe de bin/ ou raiz
        $possible_win_paths = [
            __DIR__ . '/bin/piper.exe',
            __DIR__ . '/piper.exe',
            'piper.exe'
        ];
        $piper_bin = 'piper.exe';
        foreach ($possible_win_paths as $path) {
            if (file_exists($path)) {
                $piper_bin = '"' . $path . '"';
                break;
            }
        }
        
        $cmd = "$piper_bin --model " . escapeshellarg($model_path) . 
               " --output_file " . escapeshellarg($output_wav_path) . 
               " --length-scale $length_scale" .
               " --noise-scale $noise_scale" .
               " --noise-w $noise_w" .
               " --sentence-silence $sentence_silence";
    } else {
        // Linux (Hostinger)
        ensure_linux_dependencies();
        
        $possible_paths = [
            __DIR__ . '/bin/piper',
            __DIR__ . '/piper',
            'piper'
        ];
        
        $piper_bin = null;
        foreach ($possible_paths as $path) {
            if (file_exists($path)) {
                $piper_bin = $path;
                @chmod($piper_bin, 0755);
                break;
            }
        }
        
        if (!$piper_bin) {
            throw new Exception("Executável standalone do sintetizador não encontrado na pasta raiz ou na subpasta 'bin/'.");
        }
        
        $cmd = "$piper_bin --model " . escapeshellarg($model_path) . 
               " --output_file " . escapeshellarg($output_wav_path) . 
               " --length-scale $length_scale" .
               " --noise-scale $noise_scale" .
               " --noise-w $noise_w" .
               " --sentence-silence $sentence_silence";
    }

    // Criar arquivo temporário para evitar corrupção de encoding no Windows
    $temp_text_file = tempnam(sys_get_temp_dir(), 'piper_in');
    file_put_contents($temp_text_file, $text);

    $descriptorspec = [
        0 => ["file", $temp_text_file, "r"], // Redirecionar stdin a partir do arquivo temporário
        1 => ["pipe", "w"],
        2 => ["pipe", "w"]
    ];

    // Configurar o ambiente para forçar o UTF-8 e passar a pasta bin para o loader de libs do Linux
    $env = [
        'PYTHONIOENCODING' => 'utf-8',
        'PYTHONUTF8' => '1',
        'LANG' => 'pt_BR.UTF-8',
        'LC_ALL' => 'pt_BR.UTF-8',
        'SystemRoot' => getenv('SystemRoot'),
        'PATH' => getenv('PATH'),
        'LD_LIBRARY_PATH' => __DIR__ . '/bin'
    ];

    $process = proc_open($cmd, $descriptorspec, $pipes, null, $env);
    if (is_resource($process)) {
        $stdout = stream_get_contents($pipes[1]);
        fclose($pipes[1]);

        $stderr = stream_get_contents($pipes[2]);
        fclose($pipes[2]);

        $return_value = proc_close($process);
        @unlink($temp_text_file); // Excluir o arquivo temporário

        if ($return_value === 0 && file_exists($output_wav_path) && filesize($output_wav_path) > 0) {
            return true;
        } else {
            throw new Exception("Erro ao executar sintetizador de voz (Código $return_value): " . $stderr);
        }
    } else {
        @unlink($temp_text_file);
        throw new Exception("Falha ao iniciar o processo de síntese.");
    }
}

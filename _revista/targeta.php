<?php
// Conserva l'enquadrament original i deixa un marge per a la capçalera.
$bytes = stream_get_contents(STDIN);
$type = getimagesizefromstring($bytes);
if (!$type || !in_array($type['mime'], ['image/png', 'image/jpeg', 'image/webp', 'image/avif'], true)) {
    throw new RuntimeException('Format de la imatge de portada desconegut.');
}

$image = new Imagick();
$image->readImageBlob($bytes);
$image->setIteratorIndex(0);
$image->autoOrient();
$brand = $argv[1] === 'marca';
$image->thumbnailImage($brand ? 1040 : 1200, $brand ? 495 : 630, true);

$card = new Imagick();
$card->newImage(1200, 630, 'white', 'jpeg');
$card->compositeImage($image, Imagick::COMPOSITE_OVER,
    intdiv(1200 - $image->getImageWidth(), 2), intdiv(630 - $image->getImageHeight(), 2));
$card->setImageCompressionQuality(86);
echo $card->getImageBlob();

window.addEventListener('DOMContentLoaded', () => {

    // 1. 蝶々 (butterfly) の設定：画面全体のどこかに逃げる
    const butterflies = document.querySelectorAll('.butterfly');
    
    butterflies.forEach(butterfly => {
        // 初期位置
        moveRandom(butterfly, 50, 850, 100, 450);

        // マウスが乗ったら逃げる
        butterfly.addEventListener('mouseover', () => {
            moveRandom(butterfly, 50, 850, 100, 450);
        });
    });

    // 2. 小さな生きもの (foo) の設定：窓の範囲 (360, 190) 〜 (850, 320) の中で逃げる
    const foos = document.querySelectorAll('.foo');
    
    foos.forEach(foo => {
        // 初期位置を窓の中に配置 (画像のサイズ分、最大値を少し小さくしています)
        moveRandom(foo, 360, 800, 190, 280);

        // マウスが乗ったら窓の中で逃げる
        foo.addEventListener('mouseover', () => {
            moveRandom(foo, 360, 800, 190, 280);
        });
    });
});

/**
 * 指定された範囲内で要素をランダムな位置に移動させる関数
 */
function moveRandom(element, minX, maxX, minY, maxY) {
    const randomX = Math.floor(Math.random() * (maxX - minX + 1)) + minX;
    const randomY = Math.floor(Math.random() * (maxY - minY + 1)) + minY;
    
    element.style.left = randomX + 'px';
    element.style.top = randomY + 'px';
}
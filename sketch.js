let inputText;   // 文字輸入框
let slider;      // 大小滑桿
let button;      // 跳動開關按鈕
let sel;         // 下拉選單
let iframeDiv;   // 網頁容器 Div
let myIframe;    // 內部的 iframe 標籤

let isJumping = false; // 控制跳動狀態

// 指定的色票陣列
let colorList = ['#00f3ff', '#ff00ff', '#39ff14', '#ffe600']; // 賽博朋克霓虹配色

function setup() {
  // 建立全螢幕畫布
  createCanvas(windowWidth, windowHeight);
  
  // --- 建立控制列容器 (為了方便排版) ---
  let controlsDiv = createDiv('');
  controlsDiv.position(10, 10); // 設定在左上角，預留一些邊距
  // 使用 Flexbox 讓元件水平排列、垂直置中、間距 20px
  controlsDiv.style('display', 'flex');
  controlsDiv.style('align-items', 'center');
  controlsDiv.style('gap', '20px');

  // 1. 建立文字輸入框
  inputText = createInput('Hello'); // 預設文字
  // 雖然需求提及寬高為50px，但為了讓文字能被看見，寬度設為 200，高度設為 50
  inputText.size(200, 50); 
  inputText.style('font-size', '30px'); // 文字方框輸入文字大小 30px
  inputText.style('background-color', '#000'); // 黑色背景
  inputText.style('color', '#00f3ff'); // 霓虹藍文字
  inputText.style('border', '1px solid #00f3ff'); // 霓虹藍邊框
  inputText.parent(controlsDiv); // 放入容器

  // 2. 建立滑桿
  // 範圍 15-80，預設 30，間距 1
  slider = createSlider(15, 80, 30, 1);
  slider.style('width', '150px');
  slider.parent(controlsDiv); // 放入容器 (自然位於輸入框右邊)

  // 3. 建立跳動開關按鈕
  button = createButton('跳動開關');
  button.size(100, 40); // 設定按鈕大小讓畫面平衡
  button.style('font-size', '16px');
  button.style('background-color', '#000'); // 黑色背景
  button.style('color', '#ff00ff'); // 霓虹粉文字
  button.style('border', '1px solid #ff00ff'); // 霓虹粉邊框
  button.style('cursor', 'pointer');
  button.mousePressed(toggleJump); // 綁定點擊事件
  button.parent(controlsDiv); // 放入容器 (位於滑桿右邊)

  // 4. 建立下拉式選單
  sel = createSelect();
  sel.size(120, 40);
  sel.style('background-color', '#000'); // 黑色背景
  sel.style('color', '#39ff14'); // 霓虹綠文字
  sel.style('border', '1px solid #39ff14'); // 霓虹綠邊框
  sel.style('font-size', '16px');
  sel.option('淡江教科系'); // 選項顯示名稱
  sel.option('淡江大學');
  sel.selected('淡江教科系'); // 預設選項
  sel.changed(updateIframeSrc); // 當選項改變時觸發
  sel.parent(controlsDiv); // 放入容器 (位於按鈕右邊)

  // --- 建立 Iframe 區域 ---
  
  // 建立外層 DIV
  iframeDiv = createDiv('');
  iframeDiv.id('myIframeDiv');
  // 使用 fixed 定位，讓它與視窗四周保持 200px 距離
  iframeDiv.style('position', 'fixed');
  iframeDiv.style('top', '200px');
  iframeDiv.style('left', '200px');
  iframeDiv.style('right', '200px');
  iframeDiv.style('bottom', '200px');
  iframeDiv.style('background-color', '#000000'); // 改為黑色背景
  iframeDiv.style('opacity', '0.95'); // 透明度 95%
  iframeDiv.style('z-index', '5'); // 確保在畫布上方
  iframeDiv.style('border', '2px solid #00f3ff'); // 霓虹藍邊框
  iframeDiv.style('box-shadow', '0 0 15px #00f3ff'); // 霓虹發光效果

  // 建立內層 Iframe
  myIframe = createElement('iframe');
  myIframe.parent(iframeDiv);
  myIframe.attribute('src', 'https://www.et.tku.edu.tw'); // 預設網址
  myIframe.style('width', '100%');
  myIframe.style('height', '100%');
  myIframe.style('border', 'none');
}

function draw() {
  background(10); // 改為深色背景，符合賽博朋克風格

  // 添加掃描線效果，增加復古螢幕感
  stroke(0, 255, 0, 20); // 半透明的霓虹綠
  strokeWeight(1.5);
  for (let i = 0; i < height; i += 4) {
    line(0, i, width, i);
  }
  noStroke(); // 繪製文字前關閉描邊

  textFont('Courier New'); // 改為等寬字體，增加科技感
  let txt = inputText.value();
  let ts = slider.value(); // 取得滑桿數值
  textSize(ts);
  
  // 計算文字寬度與間隔
  let txtWidth = textWidth(txt);
  // 如果沒輸入文字，給一個最小寬度避免無窮迴圈
  if (txtWidth === 0) txtWidth = 20; 
  let xSpacing = txtWidth + 10; // 文字水平間隔

  // 垂直間隔：題目要求排與排間隔 50px (這裡解讀為文字高度 + 50px)
  let ySpacing = ts + 50; 

  let colorIdx = 0; // 用來計算顏色的索引

  // 雙重迴圈繪製文字
  // Y 從 100 開始
  for (let y = 100; y < height; y += ySpacing) {
    for (let x = 0; x < width; x += xSpacing) {
      
      // 根據 01234... 的順序循環取用顏色
      let c = colorList[colorIdx % colorList.length];
      fill(c);
      // 加入發光效果
      drawingContext.shadowBlur = 15;
      drawingContext.shadowColor = c;
      noStroke();

      let xOff = 0;
      let yOff = 0;

      // 處理跳動邏輯
      if (isJumping) {
        // 計算文字與滑鼠距離
        let d = dist(mouseX, mouseY, x, y);
        // 定義滑鼠影響範圍 (例如半徑 400px)
        let maxDist = 400;
        // 計算影響係數 (0 ~ 1)，距離越近越接近 1
        let interaction = map(d, 0, maxDist, 1, 0, true);

        // 隨時間變化的基礎波動 + 滑鼠互動帶來的強烈波動 (越靠近滑鼠晃動越大)
        xOff = sin(frameCount * 0.15 + y * 0.05) * (5 + 50 * interaction);
        yOff = cos(frameCount * 0.15 + x * 0.05) * (5 + 50 * interaction);
      }

      text(txt, x + xOff, y + yOff);
      
      colorIdx++; // 下一個文字換下一個顏色
    }
  }

  // 添加畫面雜訊/錯位 (Glitch) 效果
  if (random(1) > 0.95) { // 5% 的機率觸發
    let x = random(width);
    let y = random(height);
    let w = random(50, 200);
    let h = random(2, 10);
    copy(x, y, w, h, x + random(-20, 20), y + random(-2, 2), w, h);
  }
}

// 視窗大小改變時重設畫布
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

// 按鈕開關函式
function toggleJump() {
  isJumping = !isJumping;
}

// 下拉選單更新 Iframe 函式
function updateIframeSrc() {
  let item = sel.value();
  if (item === '淡江大學') {
    myIframe.attribute('src', 'https://www.tku.edu.tw');
  } else if (item === '淡江教科系') {
    myIframe.attribute('src', 'https://www.et.tku.edu.tw');
  }
}

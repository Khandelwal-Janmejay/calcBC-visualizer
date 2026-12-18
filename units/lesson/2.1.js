// add input elements
const x1Point = document.getElementById('x1Point');
const x2Point = document.getElementById('x2Point');

// out output elements
const x1Value = document.getElementById('x1Value');
const x2Value = document.getElementById('x2Value');
const averageRate = document.getElementById('averageRate');
const instantaneousRate = document.getElementById('instantaneousRate');

// canvas setup
const limitCanvas = document.getElementById('limitCanvas');
const ctx = limitCanvas.getContext('2d');
// Event listeners
x1Point.addEventListener('input', x1PointInput);
x2Point.addEventListener('input', x2PointInput);

function x1PointInput() {
    const xValue = parseFloat(x1Point.value);
    x1Value.textContent = xValue.toFixed(2);
    render();
}

function x2PointInput() {
    const xValue = parseFloat(x2Point.value);
    x2Value.textContent = xValue.toFixed(2);
    render();
}

function updatePosition() {
    // Update the position of the graph based on the slider value
    drawGraphPaper();
    drawFunction();
    let y_val = mathematicalFunction(parseFloat(x1Point.value));
    let y_val2 = mathematicalFunction(parseFloat(x2Point.value));
    // draw a point on the graph at (xValue, y_val)
    const canvasX1 = (parseFloat(x1Point.value) + 10) * 20;
    const canvasY1 = limitCanvas.height / 2 - y_val * 20;

    const canvasX2 = (parseFloat(x2Point.value) + 10) * 20;
    const canvasY2 = limitCanvas.height / 2 - y_val2 * 20;
    ctx.fillStyle = '#0000ff';
    ctx.beginPath();
    ctx.arc(canvasX1, canvasY1, 5, 0, Math.PI * 2);
    ctx.arc(canvasX2, canvasY2, 5, 0, Math.PI * 2);
    ctx.fill();
}

function drawTangentLine(x) {
    const func = getFunction();
    const slope = derivativeAt(func, x); // Already returns a number
    const y = func(x);                   // Call the JS function directly

    // Calculate the y-intercept of the tangent line: b = y - mx
    const b = y - slope * x;

    // Draw the tangent line across [-10, 10]
    const xStart = -10;
    const xEnd = 10;
    const yStart = slope * xStart + b;
    const yEnd = slope * xEnd + b;

    ctx.strokeStyle = '#00ff00';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo((xStart + 10) * 20, limitCanvas.height / 2 - yStart * 20);
    ctx.lineTo((xEnd + 10) * 20, limitCanvas.height / 2 - yEnd * 20);
    ctx.stroke(); // Actually renders the line on the canvas
}
function getFunction() {
    return (x) => 0.5 * x ** 2 - 2 * x - 7;
}

function derivativeAt(func, x, h = 1e-5) {
  return (func(x + h) - func(x - h)) / (2 * h);
}
function drawGraphPaper() {
    ctx.clearRect(0, 0, limitCanvas.width, limitCanvas.height);
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;

    // Draw vertical lines
    for (let x = 0; x <= limitCanvas.width; x += 20) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, limitCanvas.height);
        ctx.stroke();
    }

    // Draw horizontal lines
    for (let y = 0; y <= limitCanvas.height; y += 20) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(limitCanvas.width, y);
        ctx.stroke();
    }

    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(0, limitCanvas.height / 2);
    ctx.lineTo(limitCanvas.width, limitCanvas.height / 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(limitCanvas.width / 2, 0);
    ctx.lineTo(limitCanvas.width / 2, limitCanvas.height);
    ctx.stroke();
}

function drawSecantLine(x2) {
    const x1 = parseFloat(x1Point.value);
    const y1 = mathematicalFunction(x1);
    const y2 = mathematicalFunction(x2);

    // draw full sec line, covering all range, not just 2 points
    let slope = (y2 - y1) / (x2 - x1);
    const b = y1 - slope * x1;
    const xStart = -10;
    const xEnd = 10;
    const yStart = slope * xStart + b;
    const yEnd = slope * xEnd + b;
    // drawl ine
    ctx.strokeStyle = '#0000ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo((xStart + 10) * 20, limitCanvas.height / 2 - yStart * 20);
    ctx.lineTo((xEnd + 10) * 20, limitCanvas.height / 2 - yEnd * 20);
    ctx.stroke();
}
//make the function so domain and range fit in -10 to 10 for x and -10 to 10 for y
// make the hole of a function visible by drawing a small circle at the hole's location
function drawFunction() {
    ctx.strokeStyle = '#ff0000';
    ctx.lineWidth = 2;
    ctx.beginPath();

    const holes = [];
    let firstPoint = true;

    for (let step = -100; step <= 100; step++) {
        const x = step / 10; // avoids floating-point drift so exact 2 is hit
        const y = mathematicalFunction(x);

        if (Number.isNaN(y)) {
            const leftY = mathematicalFunction(x - 0.01);
            const rightY = mathematicalFunction(x + 0.01);
            if (!Number.isNaN(leftY) && !Number.isNaN(rightY)) {
                holes.push({ x, y: (leftY + rightY) / 2 });
            }
            firstPoint = true;
            continue;
        }

        const canvasX = (x + 10) * 20;
        const canvasY = limitCanvas.height / 2 - y * 20;

        if (firstPoint) {
            ctx.moveTo(canvasX, canvasY);
            firstPoint = false;
        } else {
            ctx.lineTo(canvasX, canvasY);
        }
    }
    ctx.stroke();

    // Draw open circles at detected holes
    for (const hole of holes) {
        const holeX = (hole.x + 10) * 20;
        const holeY = limitCanvas.height / 2 - hole.y * 20;

        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#ff0000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(holeX, holeY, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }
}
function mathematicalFunction(x) {
    return ((0.5 * Math.pow(x, 2) - 2 * x - 7));
}

function updateRates() {
    const x1 = parseFloat(x1Point.value);
    const x2 = parseFloat(x2Point.value);
    const func = getFunction();

    // Calculate average rate of change
    const y1 = func(x1);
    const y2 = func(x2);
    const averageRateOfChange = (y2 - y1) / (x2 - x1);
    averageRate.textContent = averageRateOfChange.toFixed(4);

    // Calculate instantaneous rate of change at x1
    const instantaneousRateOfChange = derivativeAt(func, x1);
    instantaneousRate.textContent = instantaneousRateOfChange.toFixed(4);
}
function render(){
    updatePosition();
    drawFunction();
    drawTangentLine(parseFloat(x1Point.value));
    drawSecantLine(parseFloat(x2Point.value));
    updateRates()
}
drawGraphPaper()

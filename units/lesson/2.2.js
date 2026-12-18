// add input elements
const x1Point = document.getElementById('x1Point');

// out output elements
const derivative = document.getElementById('derivative');
const yVal = document.getElementById('yVal');
const x1Value = document.getElementById('x1Value');

// canvas setup
const limitCanvas = document.getElementById('limitCanvas');
const ctx = limitCanvas.getContext('2d');

// Event listeners
x1Point.addEventListener('input', x1PointInput);

function x1PointInput() {
    const xValue = parseFloat(x1Point.value);
    x1Value.textContent = xValue.toFixed(2);
    drawTangentLine(xValue);
    updateValues();
}

function updatePosition() {
    // Update the position of the graph based on the slider value
    drawGraphPaper();
    drawFunction();
    let y_val = mathematicalFunction(parseFloat(x1Point.value));
    let y2_val = derivativeFunction(parseFloat(x1Point.value));
    // draw a point on the graph at (xValue, y_val)
    const canvasX1 = (parseFloat(x1Point.value) + 10) * 20;
    const canvasY1 = limitCanvas.height / 2 - y_val * 20;

    const canvasX2 = (parseFloat(x1Point.value) + 10) * 20;
    const canvasY2 = limitCanvas.height / 2 - y2_val * 20;
    ctx.fillStyle = '#0000ff';
    ctx.beginPath();
    ctx.arc(canvasX1, canvasY1, 5, 0, Math.PI * 2);
    ctx.arc(canvasX2, canvasY2, 5, 0, Math.PI * 2);
    ctx.fill();
}

function drawTangentLine(x) {
    updatePosition();
    drawFunction()
    // Calculate the slope of the tangent line: m = f'(x)
    const slope = derivativeFunction(x);
    const y = mathematicalFunction(x);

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

//make the function so domain and range fit in -10 to 10 for x and -10 to 10 for y
// make the hole of a function visible by drawing a small circle at the hole's location
function drawFunction() {
    ctx.lineWidth = 2;

    const holes = [];
    const colors = ['#ff0000', '#ff8800'];
    let firstPoint = true;
    functions = [mathematicalFunction, derivativeFunction];
    for (let i = 0; i < 2; i++){
        ctx.strokeStyle = colors[i];
        ctx.beginPath();           // ✅ Reset path for each function
        let firstPoint = true;     // ✅ Reset start point for each function

        for (let step = -100; step <= 100; step++) {
            const x = step / 10; // avoids floating-point drift so exact 2 is hit
            const y = functions[i](x);

            if (Number.isNaN(y)) {
                const leftY = functions[i](x - 0.01);
                const rightY = functions[i](x + 0.01);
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
}
function mathematicalFunction(x) {
    return ((0.5 * Math.pow(x, 2) - 2 * x - 7));
}

function updateValues() {
    const xValue = parseFloat(x1Point.value);
    const yValue = derivativeFunction(xValue);
    const slope = derivativeFunction(xValue);

    yVal.textContent = yValue.toFixed(2);
    derivative.textContent = slope.toFixed(2);
}
function derivativeFunction(x) {
    return (x - 2);
}
drawGraphPaper()

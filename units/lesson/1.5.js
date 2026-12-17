// add input elements
const limitSlider = document.getElementById('limitSlider');

// out output elements
const limitValue = document.getElementById('limitValue');
const limitCanvas = document.getElementById('limitCanvas');
const ctx = limitCanvas.getContext('2d');
const valueDisplay = document.getElementById('yValue');

// Event listeners
limitSlider.addEventListener('input', limitsSliderInput);

function limitsSliderInput() {
    const xValue = parseFloat(limitSlider.value);
    limitValue.textContent = xValue.toFixed(2);
    // Calculate the y value using the mathematical function
    let yValue = mathematicalFunction(xValue);
    valueDisplay.textContent = yValue.toFixed(3);
    drawGraphPaper();
    updatePosition(xValue);
}

function updatePosition(xValue) {
    // Update the position of the graph based on the slider value
    drawGraphPaper();
    drawFunction();
    let y_val = mathematicalFunction(xValue);
    // draw a point on the graph at (xValue, y_val)
    const canvasX = (xValue + 10) * 20;
    const canvasY = limitCanvas.height / 2 - y_val * 20;

    ctx.fillStyle = '#0000ff';
    ctx.beginPath();
    ctx.arc(canvasX, canvasY, 5, 0, Math.PI * 2);
    ctx.fill();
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

//make hte function so domain and range fit in -10 to 10 for x and -10 to 10 for y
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
    return 0.02 * Math.pow(x, 3) - 1.5 * x;
}

drawGraphPaper();
drawFunction();
// DOM element references
const form = document.getElementById('windowCalcForm');
const numWindowsInput = document.getElementById('numWindows');
const windowTypeInput = document.getElementById('windowType');
const heightInput = document.getElementById('height');
const widthInput = document.getElementById('width');
const installationCostInput = document.getElementById('installationCost');
const gstRateInput = document.getElementById('gstRate');

const calculateBtn = document.getElementById('calculateBtn');
const costPerWindowOutput = document.getElementById('costPerWindow');
const totalWindowsCostOutput = document.getElementById('totalWindowsCost');
const totalInstallationCostOutput = document.getElementById('totalInstallationCost');
const gstAmountOutput = document.getElementById('gstAmount');
const finalTotalCostOutput = document.getElementById('finalTotalCost');
const messageBox = document.getElementById('messageBox');

// Define price per square meter based on window type
const PRICE_PER_SQM = {
    standard: 1000,
    premium: 1500,
    custom: 2000
};

// Function to show a message in the message box
const showMessage = (message, isError = true) => {
    messageBox.textContent = message;
    messageBox.classList.remove('hidden', 'bg-red-100', 'text-red-700', 'bg-green-100', 'text-green-700');
    if (isError) {
        messageBox.classList.add('bg-red-100', 'text-red-700');
    } else {
        messageBox.classList.add('bg-green-100', 'text-green-700');
    }
};

// Main calculation function
const calculateCost = () => {
    messageBox.classList.add('hidden');
    
    const numWindows = parseFloat(numWindowsInput.value);
    const height = parseFloat(heightInput.value);
    const width = parseFloat(widthInput.value);
    const windowType = windowTypeInput.value;
    const installationCost = parseFloat(installationCostInput.value);
    const gstRate = parseFloat(gstRateInput.value);

    // Input validation
    if (isNaN(numWindows) || numWindows <= 0 || isNaN(height) || height <= 0 || isNaN(width) || width <= 0 || isNaN(installationCost) || isNaN(gstRate) || gstRate < 0) {
        showMessage("Please enter valid, non-zero numbers for all fields. GST Rate cannot be negative.");
        return;
    }

    // Calculate area of one window
    const area = height * width;

    // Get prices based on selections
    const pricePerSqM = PRICE_PER_SQM[windowType];

    // Calculate costs
    const productCostPerWindow = (area * pricePerSqM);
    const totalWindowsCost = productCostPerWindow * numWindows;
    const totalInstallationCost = installationCost * numWindows;
    const subTotal = totalWindowsCost + totalInstallationCost;
    const gstAmount = subTotal * (gstRate / 100);
    const finalTotalCost = subTotal + gstAmount;

    // Display results, formatted
    costPerWindowOutput.innerText = `₹${productCostPerWindow.toFixed(2)}`;
    totalWindowsCostOutput.innerText = `₹${totalWindowsCost.toFixed(2)}`;
    totalInstallationCostOutput.innerText = `₹${totalInstallationCost.toFixed(2)}`;
    gstAmountOutput.innerText = `₹${gstAmount.toFixed(2)}`;
    finalTotalCostOutput.innerText = `₹${finalTotalCost.toFixed(2)}`;
};

// Add event listener to the calculate button
calculateBtn.addEventListener('click', calculateCost);

// Run calculation on initial load
window.onload = () => {
    calculateCost();
};

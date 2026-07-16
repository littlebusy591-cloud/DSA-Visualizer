let steps = [];


function draw(array, firstIndex = -1, secondIndex = -1) {

    const container = document.getElementById("arr");
    container.innerHTML = "";

    array.forEach((value, index) => {

        const box = document.createElement("div");
        box.className = "box";

        
        if (index === firstIndex || index === secondIndex) {
            box.classList.add("active");
        }

        box.textContent = value;
        container.appendChild(box);

    });

}


function start() {


    let array = document
        .getElementById("nums")
        .value
        .split(",")
        .map(Number);

    steps = [];


    for (let i = 0; i < array.length - 1; i++) {

        for (let j = 0; j < array.length - i - 1; j++) {

        
            steps.push({
                message: `Compare ${array[j]} and ${array[j + 1]}`,
                array: [...array],
                first: j,
                second: j + 1
            });

        
            if (array[j] > array[j + 1]) {

                [array[j], array[j + 1]] =
                [array[j + 1], array[j]];
                steps.push({
                    message: `Swap ${array[j]} and ${array[j + 1]}`,
                    array: [...array],
                    first: j,
                    second: j + 1
                });

            }

        }

    }

    steps.push({
        message: "Array Sorted Successfully",
        array: [...array]
    });

    let currentStep = 0;

    function showNextStep() {

        if (currentStep >= steps.length) {
            return;
        }

        const step = steps[currentStep];

        document.getElementById("msg").innerHTML =
            `
            <strong>${step.message}</strong><br>
            Best Case : O(n)<br>
            Average Case : O(n²)<br>
            Worst Case : O(n²)<br>
            Space Complexity : O(1)
            `;

        draw(step.array, step.first, step.second);

        currentStep++;

        setTimeout(showNextStep, 1000);

    }

    showNextStep();

}

// Initial Array
draw([5, 2, 8, 1, 7]);
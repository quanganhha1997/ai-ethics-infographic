// Usage Pie Chart
const usageCanvas = document.getElementById('usageChart');
if (usageCanvas) {
    const usageCtx = usageCanvas.getContext('2d');

    new Chart(usageCtx, {
        type: 'doughnut',
        data: {
            labels: [
                'Explaining Concepts',
                'Summaries',
                'Brainstorming Ideas',
                'Paraphrasing',
                'Drafting Parts',
                'Full Assignments',
                'Coding Help'
            ],
            datasets: [{
                data: [25, 18, 15, 12, 12, 5, 13],
                backgroundColor: [
                    '#5dade2',
                    '#3498db',
                    '#85c1e9',
                    '#aed6f1',
                    '#d6eaf8',
                    '#a3e4d7',
                    '#f9e79f'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        padding: 10,
                        font: {
                            size: 10
                        }
                    }
                }
            }
        }
    });
}

// Ethics Slider
const slider = document.getElementById('ethicsSlider');
const result = document.getElementById('sliderResult');

function updateSlider() {
    if (!slider || !result) return;

    const value = Number(slider.value);

    result.classList.remove(
        'slider-result--tool',
        'slider-result--gray',
        'slider-result--cheating'
    );

    if (value < 30) {
        result.textContent = 'Learning Tool – Example: AI explains a concept; you write your own notes.';
        result.classList.add('slider-result--tool');
    } else if (value < 60) {
        result.textContent = 'Gray Area – Example: AI rewrites your paragraph or suggests an outline.';
        result.classList.add('slider-result--gray');
    } else {
        result.textContent = 'Likely Cheating – Example: AI writes the essay or solves homework you don’t understand.';
        result.classList.add('slider-result--cheating');
    }
}

if (slider) {
    slider.addEventListener('input', updateSlider);
    updateSlider();
}

// Generic card toggler (Core Issues + Fairness mini-cards)
function toggleCard(cardEl) {
    const content = cardEl.querySelector('.hidden-content');
    if (!content) return;
    content.classList.toggle('show');
}

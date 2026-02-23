import { Progress } from "./progress.js";

const ring = document.querySelector(".progress-arc");
// const valueText = document.querySelector(".progress-value");
const progressContainer = document.querySelector(".progress-container");
const valueInput = document.querySelector(".progress-input");
const animateInput = document.querySelector("#toggle-animation");
const hideInput = document.querySelector("#toggle-hide");

const defaultValue = 0;
valueInput.value = defaultValue;

const progress = new Progress(progressContainer, ring, defaultValue);

const handleInput = () => {
	let value = Number.parseInt(valueInput.value, 10);
	if (value < 0) {
		value = 0;
		valueInput.value = value;
	}

	if (value > 100) {
		value = 100;
		valueInput.value = value;
	}

	if (Number.isNaN(value)) {
		value = 0;
	}

	valueInput.value = value;
	// valueText.textContent = `${value}%`;
	progress.setValue(value);
};

valueInput.addEventListener("change", handleInput);
valueInput.addEventListener("input", handleInput);

animateInput.addEventListener("change", () => {
	if (animateInput.checked) {
		hideInput.disabled = true;
	} else {
		hideInput.disabled = false;
	}
	progress.setAnimated();
});

hideInput.addEventListener("change", () => {
	if (hideInput.checked) {
		animateInput.disabled = true;
	} else {
		animateInput.disabled = false;
	}
	progress.setHidden();
});

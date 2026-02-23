export class Progress {
	constructor(element, ring, defaultValue) {
		this.element =
			typeof element === "string" ? document.querySelector(element) : element;

		this.ring = typeof ring === "string" ? document.querySelector(ring) : ring;

		if (!this.element) {
			throw new Error("Progress element not found");
		}

		if (!this.ring) {
			throw new Error("Progress ring not found");
		}

		this.radius = this.ring.r.baseVal.value;
		this.circleLength = 2 * Math.PI * this.radius;
		this.defaultValue = defaultValue ?? 0;

		this._value = this.defaultValue;
		this._state = "normal";
		this._hidden = false;
		this._animated = false;

		this._init();
	}

	_scaleValue(value) {
		value = Number.parseInt(value, 10);
		return Math.max(0, Math.min(100, value));
	}

	_updateRing() {
		const progressLength =
			this.circleLength - (this._value / 100) * this.circleLength;
		this.ring.style.strokeDashoffset = progressLength;
	}

	_setState(state) {
		if (["normal", "animated", "hidden"].includes(state)) {
			this._state = state;
		}
		return this;
	}

	_init() {
		this.ring.style.strokeDasharray = this.circleLength;
		this.ring.style.strokeDashoffset = this.circleLength;
		this._updateRing();
	}

	setValue(value) {
		this._value = this._scaleValue(value);
		this._updateRing();
		return this;
	}

	setAnimated() {
		if (this._hidden && !this._animated) {
			return this;
		}

		this._animated = !this._animated;
		if (this._animated && !this._hidden) {
			this._setState("animated");
			this.element.classList.add("animated");
		} else {
			this._setState("normal");
			this.element.classList.remove("animated");
		}
		return this;
	}

	setHidden() {
		if (this._animated && !this._hidden) {
			return this;
		}

		this._hidden = !this._hidden;
		if (this._hidden) {
			this._setState("hidden");
			this.element.classList.add("hidden");
		} else {
			this._setState("normal");
			this.element.classList.remove("hidden");
		}
		return this;
	}

	getState() {
		return this._state;
	}

	getValue() {
		return this._value;
	}
}

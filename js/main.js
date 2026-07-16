const inps = document.querySelectorAll("#ctrls input");

console.log(inps);

function changeVar() {
    const unit = this.dataset.unit || '';
    document.documentElement.style.setProperty(`--${this.name}`, this.value + unit);
}

inps.forEach(x => x.addEventListener("change", changeVar));
inps.forEach(x => x.addEventListener("mousemove", changeVar));
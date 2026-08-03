class FloatingTest extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        .circle {
          position: fixed;
          right: 20px;
          bottom: 20px;
          width: 70px;
          height: 70px;
          background: red;
          border-radius: 50%;
          z-index: 999999;
          pointer-events: none;
        }
      </style>

      <div class="circle"></div>
    `;
  }
}

customElements.define("floating-test", FloatingTest);

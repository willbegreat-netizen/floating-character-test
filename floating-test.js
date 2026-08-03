class FloatingTest extends HTMLElement {
  connectedCallback() {

    this.style.display = "block";
    this.style.width = "100%";
    this.style.height = "100vh";

    this.innerHTML = `
      <style>
        .circle {
          position: fixed;
          right:20px;
          bottom:20px;
          width:70px;
          height:70px;
          background:red;
          border-radius:50%;
          z-index:999999;
        }

        .text {
          position:fixed;
          right:20px;
          bottom:110px;
          background:black;
          color:white;
          padding:10px;
          z-index:999999;
        }
      </style>

      <div class="text">
        JS RUNNING
      </div>

      <div class="circle"></div>
    `;
  }
}

customElements.define("floating-test", FloatingTest);

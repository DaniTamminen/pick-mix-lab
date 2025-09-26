// scripts.js

// Ensure the DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // Bootstrap handles the mobile nav toggle automatically,
  // since we included bootstrap.bundle.js (which has Popper).
  // No extra JS is required for that.

  // Hero Image Lightbox/Modal
  const heroImg = document.querySelector("header img");
  const modal = document.createElement("div");

  // Build the modal container dynamically
  modal.innerHTML = `
    <div class="modal fade" id="heroModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content bg-transparent border-0 shadow-none">
          <div class="modal-body p-0 text-center">
            <img src="${heroImg.src}" alt="Enlarged candy image" class="img-fluid rounded">
          </div>
          <button type="button" class="btn-close position-absolute top-0 end-0 m-3" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  // When hero image is clicked, show the modal
  heroImg.style.cursor = "pointer";
  heroImg.addEventListener("click", function () {
    const heroModal = new bootstrap.Modal(document.getElementById("heroModal"));
    heroModal.show();
  });
});

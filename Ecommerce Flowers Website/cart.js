
document.addEventListener('DOMContentLoaded', function () {
  // Remove item
  document.querySelectorAll('.remove-btn').forEach(function(btn) {
    btn.addEventListener('click', function () {
      const cartRow = btn.closest('.cart-row');
      if (cartRow && !cartRow.classList.contains('header')) {
        cartRow.remove();
        updateCartSummary();
      }
    });
  });
  // Quantity buttons
  document.querySelectorAll('.cart-row').forEach(function(row) {
    if (row.classList.contains('header')) return;
    const minus = row.querySelector('.qty-controls button:first-child');
    const plus = row.querySelector('.qty-controls button:last-child');
    const qtySpan = row.querySelector('.qty-controls span');
    const priceEl = row.querySelector('.product-price');
    const subtotalEl = row.querySelector('.product-subtotal');

    minus.addEventListener('click', function() {
      let qty = parseInt(qtySpan.textContent, 10);
      if (qty > 1) {
        qty--;
        qtySpan.textContent = qty;
        subtotalEl.textContent = '$' + (parseFloat(priceEl.textContent.replace('$','')) * qty).toFixed(2);
        updateCartSummary();
      }
    });
    plus.addEventListener('click', function() {
      let qty = parseInt(qtySpan.textContent, 10);
      qty++;
      qtySpan.textContent = qty;
      subtotalEl.textContent = '$' + (parseFloat(priceEl.textContent.replace('$','')) * qty).toFixed(2);
      updateCartSummary();
    });
  });
  function updateCartSummary() {
    let subtotal = 0;
    document.querySelectorAll('.cart-row').forEach(function(row) {
      if (row.classList.contains('header')) return;
      const subtotalEl = row.querySelector('.product-subtotal');
      if (subtotalEl) {
        subtotal += parseFloat(subtotalEl.textContent.replace('$', '')) || 0;
      }
    });
    document.getElementById('subtotalAmount').textContent = '$' + subtotal.toFixed(2);
    // Shipping calculation
    const shippingForm = document.getElementById('shippingForm');
    let shipping = 0;
    if (shippingForm && shippingForm.shipping) {
      shipping = parseFloat(shippingForm.shipping.value) || 0;
    }
    document.getElementById('totalAmount').textContent = '$' + (subtotal + shipping).toFixed(2);
  }
  document.querySelectorAll('input[name="shipping"]').forEach(function (radio) {
    radio.addEventListener('change', updateCartSummary);
  });
  // Initialize amounts
  document.querySelectorAll('.cart-row').forEach(function(row){
    if(row.classList.contains('header')) return;
    const qtySpan = row.querySelector('.qty-controls span');
    const priceEl = row.querySelector('.product-price');
    const subtotalEl = row.querySelector('.product-subtotal');
    let qty = parseInt(qtySpan.textContent, 10);
    subtotalEl.textContent = '$' + (parseFloat(priceEl.textContent.replace('$','')) * qty).toFixed(2);
  });
  updateCartSummary();
});


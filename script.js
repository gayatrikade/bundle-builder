const addBtns = document.querySelectorAll('.add-btn');
const bundleList = document.querySelector('.bundle-list');
const subtotalEl = document.getElementById('subtotal');
const discountEl = document.getElementById('discount');
const totalEl = document.getElementById('total');

let selectedItems = [];

addBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const product = btn.closest('.product');
    const id = product.dataset.id;
    const name = product.dataset.name;
    const price = parseFloat(product.dataset.price);

    const index = selectedItems.findIndex(item => item.id === id);
    if (index === -1) {
      selectedItems.push({ id, name, price });
      btn.textContent = 'Added';
      btn.disabled = true;
    }

    updateBundle();
  });
});

function updateBundle() {
  bundleList.innerHTML = '';
  let subtotal = 0;

  selectedItems.forEach(item => {
    const div = document.createElement('div');
    div.className = 'bundle-item';
    div.innerHTML = `<span>${item.name}</span><span>$${item.price.toFixed(2)}</span>`;
    bundleList.appendChild(div);
    subtotal += item.price;
  });

  let discount = selectedItems.length >= 3 ? subtotal * 0.3 : 0;
  let total = subtotal - discount;

  subtotalEl.textContent = subtotal.toFixed(2);
  discountEl.textContent = discount.toFixed(2);
  totalEl.textContent = total.toFixed(2);
}
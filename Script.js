const products = [
  { id: 1, name: "DRKSHDW Pod Pants", price: 1290, category: "pants", img: "https://picsum.photos/id/1015/800/1000", desc: "Signature oversized fit with exaggerated pockets" },
  { id: 2, name: "Leather Ramones", price: 890, category: "shoes", img: "https://picsum.photos/id/106/800/1000", desc: "High-top leather sneakers" },
  { id: 3, name: "Mohair Cardigan", price: 1450, category: "top", img: "https://picsum.photos/id/201/800/1000", desc: "Distressed premium mohair blend" },
  { id: 4, name: "Oversized Bomber", price: 1850, category: "top", img: "https://picsum.photos/id/251/800/1000", desc: "Heavyweight nylon bomber jacket" },
  { id: 5, name: "Distressed Denim", price: 980, category: "pants", img: "https://picsum.photos/id/301/800/1000", desc: "Heavily distressed wide-leg denim" },
  { id: 6, name: "Crepe Sole Boots", price: 1250, category: "shoes", img: "https://picsum.photos/id/401/800/1000", desc: "Signature Rick Owens boots" },
];

let cart = [];
let selectedSize = "L";

function renderProducts(filtered = products) {
  const grid = document.getElementById('products-grid');
  grid.innerHTML = '';

  filtered.forEach(product => {
    const div = document.createElement('div');
    div.className = 'group bg-zinc-900 rounded-3xl overflow-hidden cursor-pointer card-hover';
    div.innerHTML = `
      <div class="relative">
        <img src="${product.img}" class="w-full aspect-[3/4] object-cover product-img">
      </div>
      <div class="p-6">
        <h3 class="text-xl font-semibold">${product.name}</h3>
        <p class="text-2xl font-mono mt-1">$${product.price}</p>
        <button onclick="addToCartFromGrid(${product.id}); event.stopImmediatePropagation()" 
                class="w-full mt-6 py-4 bg-white text-black font-medium rounded-2xl hover:bg-white/90">
          ADD TO CART
        </button>
      </div>
    `;
    div.onclick = () => showProductModal(product);
    grid.appendChild(div);
  });
}

function flyToCart(imgSrc, startRect) {
  const fly = document.createElement('img');
  fly.src = imgSrc;
  fly.className = 'fly-to-cart';
  fly.style.left = `${startRect.left}px`;
  fly.style.top = `${startRect.top}px`;
  document.body.appendChild(fly);

  const cartBtn = document.getElementById('cart-btn');
  const cartRect = cartBtn.getBoundingClientRect();

  gsap.to(fly, {
    x: cartRect.left - startRect.left + 25,
    y: cartRect.top - startRect.top + 15,
    scale: 0.2,
    rotation: 20,
    opacity: 0,
    duration: 0.9,
    ease: "power3.inOut",
    onComplete: () => fly.remove()
  });
}

function addToCart(product) {
  cart.push({ ...product, size: selectedSize });
  document.getElementById('cart-count').textContent = cart.length;

  const toast = document.createElement('div');
  toast.className = "fixed bottom-10 left-1/2 -translate-x-1/2 bg-white text-black px-8 py-4 rounded-2xl font-medium shadow-2xl z-[200]";
  toast.textContent = `${product.name} (${selectedSize}) добавлен`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

function addToCartFromGrid(id) {
  const product = products.find(p => p.id === id);
  const rect = event.currentTarget.closest('.group').querySelector('img').getBoundingClientRect();
  flyToCart(product.img, rect);
  addToCart(product);
}

function showProductModal(product) {
  document.getElementById('modal-image').src = product.img;
  document.getElementById('modal-name').textContent = product.name;
  document.getElementById('modal-price').textContent = `$${product.price}`;
  document.getElementById('modal-desc').textContent = product.desc;
  document.getElementById('product-modal').classList.remove('hidden');
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();

  // Size buttons
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSize = btn.dataset.size;
    });
  });

  // Add from modal
  document.getElementById('add-to-cart-modal').addEventListener('click', () => {
    const productId = Math.floor(Math.random() * 6) + 1;
    const product = products.find(p => p.id === productId);
    const rect = document.getElementById('modal-image').getBoundingClientRect();
    flyToCart(product.img, rect);
    addToCart(product);
    document.getElementById('product-modal').classList.add('hidden');
  });

  // Cart modal
  document.getElementById('cart-btn').addEventListener('click', () => {
    const modal = document.getElementById('cart-modal');
    const container = document.getElementById('cart-items');
    container.innerHTML = '';

    if (cart.length === 0) {
      container.innerHTML = `<p class="text-center py-12 text-white/50">Корзина пуста</p>`;
    } else {
      cart.forEach((item, i) => {
        const div = document.createElement('div');
        div.className = "flex gap-4 mb-6";
        div.innerHTML = `
          <img src="${item.img}" class="w-20 h-20 object-cover rounded-xl">
          <div class="flex-1">
            <h4 class="font-medium">${item.name}</h4>
            <p class="text-white/60">Size: ${item.size} • $${item.price}</p>
            <button onclick="removeFromCart(${i});" class="text-red-500 text-sm mt-2">Remove</button>
          </div>
        `;
        container.appendChild(div);
      });
    }
    document.getElementById('cart-total').textContent = '$' + cart.reduce((sum, item) => sum + item.price, 0);
    modal.classList.remove('hidden');
  });

  document.getElementById('close-modal').addEventListener('click', () => document.getElementById('product-modal').classList.add('hidden'));
  document.getElementById('close-cart').addEventListener('click', () => document.getElementById('cart-modal').classList.add('hidden'));
});

function removeFromCart(index) {
  cart.splice(index, 1);
  document.getElementById('cart-btn').click();
}
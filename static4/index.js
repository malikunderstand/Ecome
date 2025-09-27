   /********************************************************
   * Data: main categories + subcategories (8 main)
   ********************************************************/
  const categories = [
    {name: "Fashion", sub: ["Men's Clothing","Women's Clothing","Kids Wear","Footwear"]},
    {name: "Electronics", sub: ["Mobiles","Laptops","Tablets","Cameras"]},
    {name: "Home & Kitchen", sub: ["Furniture","Appliances","Decor","Kitchenware"]},
    {name: "Beauty & Health", sub: ["Makeup","Skincare","Supplements"]},
    {name: "Sports & Outdoors", sub: ["Fitness","Outdoor Gear","Cycling","Camping"]},
    {name: "Toys & Baby", sub: ["Baby Care","Educational Toys","Gadgets for Kids"]},
    {name: "Books & Stationery", sub: ["Fiction","Non-fiction","Office Supplies"]},
    {name: "Accessories", sub: ["Watches","Bags","Jewelry","Sunglasses"]}
  ];

  /********************************************************
   * Products: static defined list (no random)
   ********************************************************/
  const products = [
    { 
      id: 1, 
      title: "Men Office Suit", 
      price: 5, 
      cat: "Men's Clothing", 
      mainCat: "Fashion", 
      desc: "High-quality Dress — model A.", 
      img: "./image4/p.jfif" 
    },
    { 
      id: 2, 
      title: "Men Rough Suit", 
      price: 8, 
      cat: "Men's Clothing", 
      mainCat: "Fashion", 
      desc: "Popular Dress — model A.", 
      img: "./image4/p1.webp" 
    },
    { 
      id: 3, 
      title: "Women's Shirt", 
      price: 5, 
      cat: "Women's Clothing", 
      mainCat: "Fashion", 
      desc: "High-quality Dress — model A.", 
      img: "./image4/p2.webp"
    },
    { 
      id: 4, 
      title: "Women's Suit", 
      price: 8, 
      cat: "Women's Clothing", 
      mainCat: "Fashion", 
      desc: "New Popular Dress — model B.", 
      img: "./image4/p3.webp"
    },
    { 
      id: 5, 
      title: "Girls Dress", 
      price: 5, 
      cat: "Kids Wear", 
      mainCat: "Fashion", 
      desc: "High-quality Dress — model A.", 
      img: "./image4/p4.webp"
    },
    { 
      id: 6, 
      title: "Boy Dress", 
      price: 8, 
      cat: "Kids Wear", 
      mainCat: "Fashion", 
      desc: "New Popular Dress — model B.", 
      img: "./image4/p5.webp"
    },
        { 
      id: 7, 
      title: "Man Sandal", 
      price: 5, 
      cat: "Footwear", 
      mainCat: "Fashion", 
      desc: "High-quality FootWear — model A.", 
      img: "./image4/p6.jpg"
    },
    { 
      id: 8, 
      title: "Men Jogger", 
      price: 8, 
      cat: "Footwear", 
      mainCat: "Fashion", 
      desc: "New Popular Footwear — model B.", 
      img: "./image4/p7.jfif"
    },
     { 
      id: 9, 
      title: "Galaxy A53 5G", 
      price: 100, 
      cat: "Mobiles", 
      mainCat: "Electronics", 
      desc: "High-quality Mobile — model A.", 
      img: "./image4/p8.jfif"
    },
    { 
      id: 10, 
      title: "Q-Mobile m50", 
      price: 35, 
      cat: "Mobiles", 
      mainCat: "Electronics", 
      desc: "New Popular Mobile — model B.", 
      img: "./image4/p9.jfif"
    },
     { 
      id: 11, 
      title: "Dell Core I6", 
      price: 150, 
      cat: "Laptops", 
      mainCat: "Electronics", 
      desc: "High-quality Laptop — model A.", 
      img: "./image4/p10.jfif"
    },
    { 
      id: 12, 
      title: "Hp Core I6", 
      price: 180, 
      cat: "Laptops", 
      mainCat: "Electronics", 
      desc: "New Popular Laptop — model B.", 
      img: "./image4/p11.jfif"
    },
     { 
      id: 13, 
      title: "Oppo I-Pads", 
      price: 55, 
      cat: "Tablets", 
      mainCat: "Tablets", 
      desc: "High-quality I-Pads — model A.", 
      img: "./image4/p12.jfif"
    },
    { 
      id: 14, 
      title: "Vivo I-Pads", 
      price: 65, 
      cat: "Tablets", 
      mainCat: "Electronics", 
      desc: "New Popular I-Pads — model B.", 
      img: "./image4/p13.jfif"
    },
     { 
      id: 15, 
      title: "Camera", 
      price: 25, 
      cat: "Cameras", 
      mainCat: "Tablets", 
      desc: "High-quality Camera — model A.", 
      img: "./image4/p14.jfif"
    },
    { 
      id: 16, 
      title: "Camera", 
      price: 35, 
      cat: "Cameras", 
      mainCat: "Electronics", 
      desc: "New Popular Camera — model B.", 
      img: "./image4/p15.jfif"
    },
    { 
      id: 17, 
      title: "Decore", 
      price: 25, 
      cat: "Furniture", 
      mainCat: "Home & Kitchen", 
      desc: "High-quality Decore — model A.", 
      img: "./image4/p16.jpg"
    },
    { 
      id: 18, 
      title: "Double Bed", 
      price: 35, 
      cat: "Furniture", 
      mainCat: "Home & Kitchen", 
      desc: "New Popular Bed — model B.", 
      img: "./image4/p17.webp"
    },
     { 
      id: 19, 
      title: "Smart Air Fryer", 
      price: 25, 
      cat: "Appliances", 
      mainCat: "Home & Kitchen", 
      desc: "High-quality Appliance — model A.", 
      img: "./image4/p20.png"
    },
    { 
      id: 20, 
      title: "Electrical Cattle", 
      price: 35, 
      cat: "Appliances", 
      mainCat: "Home & Kitchen", 
      desc: "New Popular Appliance — model B.", 
      img: "./image4/p21.png"
    },
     { 
      id: 21, 
      title: "FootWear Table", 
      price: 25, 
      cat: "Decor", 
      mainCat: "Home & Kitchen", 
      desc: "High-quality Decore — model A.", 
      img: "./image4/p18.webp"
    },
    { 
      id: 22, 
      title: "Wall Decor", 
      price: 35, 
      cat: "Decore", 
      mainCat: "Home & Kitchen", 
      desc: "New Popular Decor — model B.", 
      img: "./image4/p19.webp"
    },
     { 
      id: 23, 
      title: "Revolution", 
      price: 25, 
      cat: "Makeup", 
      mainCat: "Beauty & Health", 
      desc: "High-quality Makeup — model A.", 
      img: "./image4/p22.webp"
    },
    { 
      id: 24, 
      title: "Revolution", 
      price: 35, 
      cat: "Makeup", 
      mainCat: "Beauty & Health", 
      desc: "New Popular Makeup — model B.", 
      img: "./image4/p23.webp"
    } ,
    { 
      id: 25, 
      title: "Mak's", 
      price: 25, 
      cat: "Skincare", 
      mainCat: "Beauty & Health", 
      desc: "High-quality Skincare — model A.", 
      img: "./image4/p24.webp"
    },
    { 
      id: 26, 
      title: "Anua - Peach 77 ", 
      price: 35, 
      cat: "Skincare", 
      mainCat: "Beauty & Health", 
      desc: "New Popular Skincare — model B.", 
      img: "./image4/p25.webp"
    } ,
    { 
      id: 27, 
      title: "HAIRtamin", 
      price: 25, 
      cat: "Supplements", 
      mainCat: "Beauty & Health", 
      desc: "High-quality Supplement — model A.", 
      img: "./image4/p26.webp"
    },
    { 
      id: 28, 
      title: "Caffeine 5% ", 
      price: 35, 
      cat: "Supplements", 
      mainCat: "Beauty & Health", 
      desc: "New Popular Supplement — model B.", 
      img: "./image4/p27.webp"
    },
    { 
      id: 29, 
      title: "Push-Up Rack", 
      price: 25, 
      cat: "Fitness", 
      mainCat: "Sports & Outdoors", 
      desc: "High-quality Fitness — model A.", 
      img: "./image4/p28.webp"
    },
    { 
      id: 30, 
      title: "Body Sclupt", 
      price: 35, 
      cat: "Fitness", 
      mainCat: "Sports & Outdoors",  
      desc: "New Popular Fitness — model B.", 
      img: "./image4/p29.webp"
    },
    { 
      id: 31, 
      title: "Foldable Chair", 
      price: 25, 
      cat: "Outdoor Gear", 
      mainCat: "Sports & Outdoors", 
      desc: "High-quality Outdoor Gear — model A.", 
      img: "./image4/p30.webp"
    },
    { 
      id: 32, 
      title: "WateProof Bag", 
      price: 35, 
      cat: "Outdoor Gear", 
      mainCat: "Sports & Outdoors",  
      desc: "New Popular Outdoor Gear — model B.", 
      img: "./image4/p31.webp"
    },
    { 
      id: 33, 
      title: "Water Bottle", 
      price: 25, 
      cat: "Cycling", 
      mainCat: "Sports & Outdoors", 
      desc: "High-quality Cycling — model A.", 
      img: "./image4/p32.jpg"
    },
    { 
      id: 34, 
      title: "mountain bike", 
      price: 35, 
      cat: "Cycling", 
      mainCat: "Sports & Outdoors",  
      desc: "New Popular Cycling — model B.", 
      img: "./image4/p33.png"
    },
    { 
      id: 35, 
      title: "Parachute Tent", 
      price: 25, 
      cat: "Camping", 
      mainCat: "Sports & Outdoors", 
      desc: "High-quality Camping — model A.", 
      img: "./image4/p34.webp"
    },
    { 
      id: 36, 
      title: "Air Pillow", 
      price: 35, 
      cat: "Camping", 
      mainCat: "Sports & Outdoors",  
      desc: "New Popular Camping — model B.", 
      img: "./image4/p35.webp"
    },
    { 
      id: 37, 
      title: "Baby Lotion", 
      price: 25, 
      cat: "Baby Care", 
      mainCat: "Toys & Baby", 
      desc: "High-quality baby care — model A.", 
      img: "./image4/p36.webp"
    },
    { 
      id: 38, 
      title: "Baby Rash", 
      price: 35, 
      cat: "Baby Care", 
      mainCat: "Toys & Baby",  
      desc: "New Popular baby care — model B.", 
      img: "./image4/p37.webp"
    },
    { 
      id: 39, 
      title: "Wooden Puzzle", 
      price: 25, 
      cat: "Educational Toys", 
      mainCat: "Toys & Baby", 
      desc: "High-quality Educational Toys — model A.", 
      img: "./image4/p38.png"
    },
    { 
      id: 40, 
      title: "Wooden Sticks", 
      price: 35, 
      cat: "Educational Toys", 
      mainCat: "Toys & Baby",  
      desc: "New Popular Educational Toys — model B.", 
      img: "./image4/p39.jpg"
    },
    {
    id: 41, 
      title: "Game Assortment", 
      price: 25, 
      cat: "Gadgets for Kids", 
      mainCat: "Toys & Baby", 
      desc: "High-quality Gadgets for Kids — model A.", 
      img: "./image4/p40.jpg"
    },
    { 
      id: 42, 
      title: "Baby Walker", 
      price: 35, 
      cat: "Gadgets for Kids", 
      mainCat: "Toys & Baby",  
      desc: "New Popular Gadgets for Kids — model B.", 
      img: "./image4/p41.webp"
    },
        { 
      id: 43, 
      title: "The three sphinxes, and other poems", 
      price: 25, 
      cat: "Fiction", 
      mainCat: "Books & Stationery", 
      desc: "High-quality Fiction — model A.", 
      img: "./image4/p42.avif"
    },
    { 
      id: 44, 
      title: "Black Hawk's Warpath", 
      price: 35, 
      cat: "Fiction", 
      mainCat: "Books & Stationery",  
      desc: "New Popular Fiction — model B.", 
      img: "./image4/p43.avif"
    },
    { 
      id: 45, 
      title: "Educated (Hardcover)", 
      price: 25, 
      cat: "Non-fiction", 
      mainCat: "Books & Stationery", 
      desc: "High-quality Non-fiction — model A.", 
      img: "./image4/p44.jpg"
    },
    { 
      id: 46, 
      title: "Night (Paperback)", 
      price: 35, 
      cat: "Non-fiction", 
      mainCat: "Books & Stationery",  
      desc: "New Popular Non-fiction — model B.", 
      img: "./image4/p45.jpg"
    },
    {
    id: 47, 
      title: "Table Flag", 
      price: 25, 
      cat: "Office Supplies", 
      mainCat: "Books & Stationery", 
      desc: "High-quality Office Supplies — model A.", 
      img: "./image4/p46.webp"
    },
    { 
      id: 48, 
      title: "Letter Tray Step", 
      price: 35, 
      cat: "Office Supplies", 
      mainCat: "Books & Stationery",  
      desc: "New Popular Office Supplies — model B.", 
      img: "./image4/p47.jpg"
    },
     {
    id: 49, 
      title: "Inspiro", 
      price: 25, 
      cat: "Watches", 
      mainCat: "Accessories", 
      desc: "High-quality Watches — model A.", 
      img: "./image4/p48.webp"
    },
    { 
      id: 50, 
      title: "Amore", 
      price: 35, 
      cat: "Watches", 
      mainCat: "Accessories",  
      desc: "New Popular Watches — model B.", 
      img: "./image4/p49.webp"
    },
    {
    id: 51, 
      title: "Carolina Bag", 
      price: 25, 
      cat: "Bags", 
      mainCat: "Accessories", 
      desc: "High-quality Bags — model A.", 
      img: "./image4/p50.webp"
    },
    { 
      id: 52, 
      title: "Rosa Tote Bag", 
      price: 35, 
      cat: "Bags", 
      mainCat: "Accessories",  
      desc: "New Popular Bags — model B.", 
      img: "./image4/p51.webp"
    },
    {
    id: 53, 
      title: "Diamond Ring (1/2 ct. tw.)", 
      price: 25, 
      cat: "Jewelry", 
      mainCat: "Accessories", 
      desc: "High-quality Jewelry — model A.", 
      img: "./image4/p52.webp"
    },
    { 
      id: 54, 
      title: "Diamond Ring (1/2 ct)", 
      price: 35, 
      cat: "Jewelry", 
      mainCat: "Accessories",  
      desc: "New Popular Jewelry — model B.", 
      img: "./image4/p53.jpg"
    },
    {
    id: 55, 
      title: "Ray-Ban", 
      price: 25, 
      cat: "Sunglasses", 
      mainCat: "Sunglasses", 
      desc: "High-quality Sunglasses — model A.", 
      img: "./image4/p54.avif"
    },
    { 
      id: 56, 
      title: "Prada", 
      price: 35, 
      cat: "Sunglasses", 
      mainCat: "Accessories",  
      desc: "New Popular Sunglasses — model B.", 
      img: "./image4/p55.avif"
    }                                                                                                                                                         
  ];
    /********************************************************
     * State: cart (localStorage), filters
     ********************************************************/
    let cart = [];

    function loadCartFromStorage(){
      try{ cart = JSON.parse(localStorage.getItem('cart')||'[]'); }catch(e){ cart = []; }
      updateCartUI();
    }
    function saveCart(){
      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartUI();
    }

    /********************************************************
     * Render: categories (accordion + dropdown optgroup)
     ********************************************************/
    function renderCategories(){
      // Dropdown (optgroup)
      const sel = document.getElementById('categorySelect');
      sel.innerHTML = '<option value="all">All Categories</option>';
      categories.forEach(cat=>{
        let group = `<optgroup label="${cat.name}">`;
        cat.sub.forEach(s=> group += `<option value="${s}">${s}</option>`);
        group += `</optgroup>`;
        sel.insertAdjacentHTML('beforeend', group);
      });

      // Accordion (single parent)
      const sec = document.getElementById('categorySection');
      sec.innerHTML = `<div class="accordion" id="categoryAccordion"></div>`;
      const acc = document.getElementById('categoryAccordion');
      categories.forEach((cat, i) => {
        const item = document.createElement('div');
        item.className = 'accordion-item';
        item.innerHTML = `
          <h2 class="accordion-header" id="heading${i}">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#catCollapse${i}" aria-expanded="false" aria-controls="catCollapse${i}">
              ${cat.name}
            </button>
          </h2>
          <div id="catCollapse${i}" class="accordion-collapse collapse" data-bs-parent="#categoryAccordion">
            <div class="accordion-body">
              ${cat.sub.map(s=>`<button class="btn btn-sm btn-outline-secondary subcat-btn me-1 mb-1" onclick="filterByCategory('${s}')">${s}</button>`).join('')}
            </div>
          </div>
        `;
        acc.appendChild(item);
      });
    }

    /********************************************************
     * Render: products grid
     ********************************************************/
    function renderProducts(list){
      const container = document.getElementById('productList');
      container.innerHTML = '';
      if(!list || list.length===0){
        container.innerHTML = '<div class="col-12"><div class="p-4 text-center text-muted">No products found.</div></div>';
        document.getElementById('productCount').innerText = 0;
        document.getElementById('listingTitle').innerText = 'No Products';
        return;
      }
      document.getElementById('productCount').innerText = list.length;
      list.forEach(p=>{
        const col = document.createElement('div');
        col.className = 'col-6 col-md-4 col-lg-3 mb-4';
        col.innerHTML = `
          <div class="card product-card h-100">
            <img src="${p.img}" class="card-img-top" alt="${p.title}">
            <div class="card-body d-flex flex-column">
              <h6 class="mb-1">${p.title} <span class="float-end price-pill">$${p.price}</span></h6>
              <div class="small text-muted mb-2">${p.mainCat} › ${p.cat}</div>
              <p class="small text-muted mb-3">${p.desc}</p>
              <div class="d-grid gap-2 mt-auto">
                <button class="btn btn-sm btn-outline-secondary" onclick="viewProduct(${p.id})">View</button>
                <button class="btn btn-sm btn-primary" onclick="addToCart(${p.id})"><i class="fa fa-cart-plus me-1"></i> Add to Cart</button>
              </div>
            </div>
          </div>
        `;
        container.appendChild(col);
      });
    }

    function viewProduct(id){
      const p = products.find(x=>x.id===id);
      if(!p) return;
      alert(`${p.title}\n\nPrice: $${p.price}\n\n${p.desc}`);
    }

    /********************************************************
     * Filtering, sorting, helpers
     ********************************************************/
    function applyFilters(){
      const q = (document.getElementById('searchInput').value || '').trim().toLowerCase();
      const cat = document.getElementById('categorySelect').value;
      const min = parseFloat(document.getElementById('minPrice').value) || 0;
      const max = parseFloat(document.getElementById('maxPrice').value);
      const maxVal = isFinite(max) ? max : Infinity;

      let list = products.filter(p=>{
        const matchText = p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.mainCat.toLowerCase().includes(q);
        const matchCat = (cat === 'all') ? true : (p.cat === cat);
        const matchPrice = (p.price >= min && p.price <= maxVal);
        return matchText && matchCat && matchPrice;
      });

      document.getElementById('listingTitle').innerText = cat === 'all' ? 'All Products' : `Category: ${cat}`;
      renderProducts(list);
    }

    function filterByCategory(subcat){
      document.getElementById('categorySelect').value = subcat;
      applyFilters();
      // open products area
      window.location.hash = '#products';
    }

    function resetFilters(){
      document.getElementById('searchInput').value = '';
      document.getElementById('categorySelect').value = 'all';
      document.getElementById('minPrice').value = '';
      document.getElementById('maxPrice').value = '';
      renderProducts(products);
      document.getElementById('listingTitle').innerText = 'All Products';
    }

    function sortBy(mode){
      let list = Array.from(document.querySelectorAll('#productList .card')).map(c=>{
        const title = c.querySelector('h6').innerText;
        // no need to map; we'll just sort products array and re-render using currently active filters:
        return title;
      });
      // simple: sort the products list and re-run current filters
      if(mode === 'price-asc') products.sort((a,b)=>a.price-b.price);
      if(mode === 'price-desc') products.sort((a,b)=>b.price-a.price);
      applyFilters();
    }

    /********************************************************
     * CART: add/remove/update, UI
     ********************************************************/
    function addToCart(id){
      const p = products.find(x=>x.id===id);
      if(!p) return;
      const existing = cart.find(i=>i.id===id);
      if(existing) existing.qty++;
      else cart.push({id:p.id, title:p.title, price:p.price, qty:1});
      saveCart();
      showToast(`${p.title} added to cart`);
    }

    function removeFromCart(id){
      cart = cart.filter(i=>i.id !== id);
      saveCart();
    }

    function changeQty(id, delta){
      const it = cart.find(i=>i.id===id);
      if(!it) return;
      it.qty += delta;
      if(it.qty <= 0) removeFromCart(id);
      saveCart();
    }

    function clearCart(){
      if(!confirm('Clear cart?')) return;
      cart = [];
      saveCart();
    }

    function updateCartUI(){
      const cdiv = document.getElementById('cartItems');
      cdiv.innerHTML = '';
      let total = 0;
      cart.forEach(it=>{
        total += it.price * it.qty;
        const row = document.createElement('div');
        row.className = 'd-flex justify-content-between align-items-center small mb-2';
        row.innerHTML = `
          <div style="flex:1">${it.title}</div>
          <div class="d-flex align-items-center gap-1">
            <button class="btn btn-sm btn-light" onclick="changeQty(${it.id},-1)">-</button>
            <div class="px-2">${it.qty}</div>
            <button class="btn btn-sm btn-light" onclick="changeQty(${it.id},1)">+</button>
          </div>
          <div class="px-2"><strong>$${(it.price*it.qty).toFixed(2)}</strong></div>
          <div><button class="btn btn-sm btn-danger" onclick="removeFromCart(${it.id})"><i class="fa fa-trash"></i></button></div>
        `;
        cdiv.appendChild(row);
      });
      document.getElementById('cartTotal').innerText = `$${total.toFixed(2)}`;
      document.getElementById('cartCount').innerText = cart.reduce((s,i)=>s+i.qty,0);
    }

    function checkout(){
      if(cart.length === 0){ alert('Cart is empty.'); return; }
      const total = cart.reduce((s,i)=>s + i.price*i.qty, 0);
      alert('Checkout Demo — Total: $' + total.toFixed(2) + '\n(This is a demo — integrate real payment flow.)');
      cart = [];
      saveCart();
    }

    /********************************************************
     * Small utilities: subscribe, contact, toast
     ********************************************************/
    function subscribe(){
      const email = (document.getElementById('subscribeEmail').value || '').trim();
      if(!email || !email.includes('@')){ alert('Enter a valid email'); return; }
      alert('Subscribed: ' + email);
      document.getElementById('subscribeEmail').value = '';
    }
    function miniSubscribe(){
      const email = (document.getElementById('miniSubscribeEmail').value || '').trim();
      if(!email || !email.includes('@')){ alert('Enter a valid email'); return; }
      alert('Subscribed: ' + email);
      document.getElementById('miniSubscribeEmail').value = '';
    }
    // function sendContact(){
    //   const name = (document.getElementById('contactName').value || '').trim();
    //   const email = (document.getElementById('contactEmail').value || '').trim();
    //   const msg = (document.getElementById('contactMsg').value || '').trim();
    //   if(!name || !email || !msg){ alert('Please fill all fields'); return; }
    //   alert('Message sent. Thank you, ' + name + '!');
    //   document.getElementById('contactForm').reset();
    // }

    // Simple toast at bottom-right
    function showToast(msg){
      const t = document.createElement('div');
      t.className = 'toast align-items-center text-bg-primary border-0 position-fixed bottom-0 end-0 m-3';
      t.setAttribute('role','alert');
      t.innerHTML = `<div class="d-flex"><div class="toast-body">${msg}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div>`;
      document.body.appendChild(t);
      const bs = new bootstrap.Toast(t, {delay: 2000});
      bs.show();
      t.addEventListener('hidden.bs.toast', ()=> t.remove());
    }

    /********************************************************
     * Init on DOM ready
     ********************************************************/
    document.addEventListener('DOMContentLoaded', ()=>{
      renderCategories();
      renderProducts(products);
      loadCartFromStorage();
    });

     // Back to Top
  let mybutton = document.getElementById("btn-back-to-top");
  window.onscroll = function() {scrollFunction()};
  function scrollFunction() {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
      mybutton.style.display = "block";
    } else {
      mybutton.style.display = "none";
    }
  }
  mybutton.addEventListener("click", function(){
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  });
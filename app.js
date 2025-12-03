let currentUser = null;
let users = JSON.parse(localStorage.getItem('users')) || [];
let products = JSON.parse(localStorage.getItem('products')) || [];
 

document.addEventListener('DOMContentLoaded', () => {
  initDataIfEmpty();
  bindCommonEvents();
  checkLoggedInUser();
  renderFeaturedMenu();
  renderCatalog();
  renderAdminAreaIfNeeded();
  renderProductListAdmin();
});
 

function initDataIfEmpty(){
  if (!products || products.length === 0) {
    products = [
      { id: 1, name: "Bubble Tea Original", description: "El clásico bubble tea con perlas", price: 75.00, category: "bubble-tea", votes: 12, img: "img/BubbleTeaOriginal.jpg" },
      { id: 2, name: "Latte Coreano 250ml", description: "Café con leche estilo coreano", price: 65.00, category: "bebida", votes: 8, img: "img/lattecoreano.jpg" },
      { id: 3, name: "Strawberry Cake", description: "Pastel de fresa coreano", price: 65.00, category: "postre", votes: 15, img: "img/pastelfresa.jpg" },
      { id: 4, name: "Matcha Bubble Tea", description: "Bubble tea con matcha premium", price: 85.00, category: "bubble-tea", votes: 10, img: "img/tp tea boba.jpg" }
    ];
    localStorage.setItem('products', JSON.stringify(products));
  }
 
  if(!users) users = JSON.parse(localStorage.getItem('users')) || [];
}
 

function bindCommonEvents(){
 
  const showLoginBtn = document.getElementById('showLoginBtn');
  const showRegisterBtn = document.getElementById('showRegisterBtn');
  if (showLoginBtn) showLoginBtn.addEventListener('click', showLoginModal);
  if (showRegisterBtn) showRegisterBtn.addEventListener('click', showRegisterModal);
 
  
  const addProductForm = document.getElementById('addProductForm');
  if (addProductForm) addProductForm.addEventListener('submit', handleAddProduct);
 
  
  const contactForm = document.getElementById('contactForm');
  if (contactForm) contactForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    alert('Gracias por tu mensaje. Te contactaremos pronto.');
    contactForm.reset();
  });
 

  const logoutBtnSmall = document.getElementById('logoutBtnSmall');
  if (logoutBtnSmall) logoutBtnSmall.addEventListener('click', handleLogout);
 
 
  const loginFormElement = document.getElementById('loginFormElement');
  if (loginFormElement) loginFormElement.addEventListener('submit', handleLogin);
 
  const registerFormElement = document.getElementById('registerFormElement');
  if (registerFormElement) registerFormElement.addEventListener('submit', handleRegister);
 
 
  document.addEventListener('click', function(e){
    if(e.target && e.target.matches('.vote-btn')){
      const id = parseInt(e.target.dataset.id);
      voteProduct(id);
    }
    if(e.target && e.target.matches('.edit-product')){
      const id = parseInt(e.target.dataset.id);
      promptEditProduct(id);
    }
    if(e.target && e.target.matches('.delete-product')){
      const id = parseInt(e.target.dataset.id);
      deleteProduct(id);
    }
  });
}
 

function handleLogin(e){
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const found = users.find(u => u.email === email && u.password === password);
  if(found){
    currentUser = found;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    alert('Inicio de sesión correcto. Bienvenido ' + found.name);
    checkLoggedInUser();
    renderAdminAreaIfNeeded();
    renderProductListAdmin();
    renderFeaturedMenu();
  } else {
    alert('Credenciales incorrectas');
  }
}
 
function handleRegister(e){
  e.preventDefault();
  const name = document.getElementById('registerName').value.trim();
  const email = document.getElementById('registerEmail').value.trim();
  const password = document.getElementById('registerPassword').value;
  if(!name || !email || !password){ alert('Completa todos los campos'); return; }
  const exists = users.some(u => u.email === email);
  if (exists) { alert('Ese correo ya está registrado'); return; }
  const isAdmin = users.length === 0;
  const newUser = { id: Date.now(), name, email, password, isAdmin };
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));
  alert('Registro completo. Ahora inicia sesión.');
 
  const reg = document.getElementById('registerFormElement');
  if(reg) reg.reset();
}
 
function handleLogout(){
  currentUser = null;
  localStorage.removeItem('currentUser');
  alert('Has cerrado sesión');
  checkLoggedInUser();
  renderAdminAreaIfNeeded();
}
 

function checkLoggedInUser(){
  const saved = localStorage.getItem('currentUser');
  if(saved){
    currentUser = JSON.parse(saved);
  } else {
    currentUser = null;
  }
 

  const authSection = document.getElementById('authSection');
  const userInfo = document.getElementById('userInfo');
  const userNameDisplay = document.getElementById('userNameDisplay');
  const adminQuick = document.getElementById('adminQuick');
 
  if(currentUser){
    if(authSection) authSection.style.display = 'none';
    if(userInfo) userInfo.style.display = 'block';
    if(userNameDisplay) userNameDisplay.textContent = currentUser.name;
    if(adminQuick) adminQuick.style.display = (currentUser.isAdmin ? 'block' : 'none');
  } else {
    if(authSection) authSection.style.display = 'block';
    if(userInfo) userInfo.style.display = 'none';
    if(adminQuick) adminQuick.style.display = 'none';
  }
}
 

function showLoginModal(){
  const loginForm = document.getElementById('loginFormElement');
  if(loginForm){ window.location.href = 'menu.html'; return; }
  const email = prompt('Correo:');
  if(!email) return;
  const pass = prompt('Contraseña:');
  if(!pass) return;
  const found = users.find(u => u.email === email && u.password === pass);
  if(found){
    currentUser = found;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    alert('Bienvenido ' + currentUser.name);
    checkLoggedInUser();
    renderAdminAreaIfNeeded();
  } else alert('Credenciales incorrectas');
}
 
function showRegisterModal(){
  const registerForm = document.getElementById('registerFormElement');
  if(registerForm){ window.location.href = 'menu.html'; return; }
  const name = prompt('Nombre completo:');
  if(!name) return;
  const email = prompt('Correo:');
  if(!email) return;
  const pass = prompt('Contraseña:');
  if(!pass) return;
  const exists = users.some(u => u.email === email);
  if(exists) { alert('Correo ya registrado'); return; }
  const isAdmin = users.length === 0;
  const newUser = { id: Date.now(), name, email, password: pass, isAdmin };
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));
  alert('Registro correcto. Inicia sesión ahora.');
}
 

function handleAddProduct(e){
  e.preventDefault();
  if(!currentUser || !currentUser.isAdmin){ alert('Solo admin puede agregar'); return; }
 
  const name = document.getElementById('productName').value.trim();
  const desc = document.getElementById('productDescription').value.trim();
  const price = parseFloat(document.getElementById('productPrice').value);
  const category = document.getElementById('productCategory').value;
 
 
  let imgVal = "";
  const imgInput = document.getElementById('productImage');
  if(imgInput) imgVal = imgInput.value.trim();
 
  if(!name || isNaN(price)) { alert('Completa nombre y precio'); return; }
 
  const newProduct = { id: Date.now(), name, description: desc, price, category, votes: 0, img: imgVal };
  products.push(newProduct);
  localStorage.setItem('products', JSON.stringify(products));
 
  document.getElementById('addProductForm').reset();
  renderCatalog();
  renderFeaturedMenu();
  renderProductListAdmin();
  alert('Producto agregado.');
}
 
function promptEditProduct(id){
  if(!currentUser || !currentUser.isAdmin){ alert('Solo admin puede editar'); return; }
  const p = products.find(x => x.id === id);
  if(!p) { alert('Producto no encontrado'); return; }
 
  const newName = prompt('Nombre:', p.name);
  if(newName === null) return;
 
  const newPrice = prompt('Precio:', p.price);
  if(newPrice === null) return;
 
  const newDesc = prompt('Descripción:', p.description);
  if(newDesc === null) return;
 
  
  const newImg = prompt('Ruta/URL de Imagen (deja vacío si no tiene):', p.img || "");
  if(newImg === null) return;
 
  p.name = newName.trim();
  p.price = parseFloat(newPrice) || p.price;
  p.description = newDesc.trim();
  p.img = newImg.trim();
 
  localStorage.setItem('products', JSON.stringify(products));
  renderCatalog();
  renderFeaturedMenu();
  renderProductListAdmin();
  alert('Producto actualizado.');
}
 
function deleteProduct(id){
  if(!currentUser || !currentUser.isAdmin){ alert('Solo admin puede eliminar'); return; }
  if(!confirm('Eliminar producto?')) return;
  products = products.filter(p => p.id !== id);
  localStorage.setItem('products', JSON.stringify(products));
  renderCatalog();
  renderFeaturedMenu();
  renderProductListAdmin();
}
 

function voteProduct(id){
  if(!currentUser){ alert('Debes iniciar sesión para votar'); return; }
  const p = products.find(x => x.id === id);
  if(!p) return;
  p.votes = (p.votes || 0) + 1;
  localStorage.setItem('products', JSON.stringify(products));
  renderFeaturedMenu();
  renderCatalog();
  renderProductListAdmin();
}
 

function renderFeaturedMenu(){
  const container = document.getElementById('featuredMenuItems');
  if(!container) return;
 
  const sorted = [...products].sort((a,b)=> (b.votes||0) - (a.votes||0));
  const top = sorted.slice(0,3);
 
  container.innerHTML = '';
 
  top.forEach(p => {
   
    let imageHtml;
    if (p.img && p.img.trim() !== "") {
       
        imageHtml = `<img src="${p.img}" alt="${p.name}" style="width:120px; height:90px; object-fit:cover; border-radius:10px;">`;
    } else {
       
        imageHtml = `
          <div style="width:120px; height:90px; background:#f2f2f2; border-radius:10px; display:flex; align-items:center; justify-content:center;">
            <span style="color:#999;">Sin foto</span>
          </div>`;
    }
 
    const col = document.createElement('div');
    col.className = 'col-12 mb-3';
    col.innerHTML = `
      <div class="d-flex gap-3 align-items-center">
        <div style="flex-shrink:0;">
          ${imageHtml}
        </div>
        <div>
          <h5 style="margin:0">${p.name}</h5>
          <div class="small text-muted">${p.description}</div>
          <div class="mt-2"><strong class="price">$${p.price.toFixed(2)}</strong></div>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}
 

function renderCatalog(){
  const container = document.getElementById('catalogItems');
  if(!container) return;
 
  container.innerHTML = '';
  if(products.length === 0){ container.innerHTML = '<p>No hay productos.</p>'; return; }
 
  products.forEach(p => {
  
    let imageHtml;
    if (p.img && p.img.trim() !== "") {
        imageHtml = `<img src="${p.img}" alt="${p.name}" style="width:100%; height:140px; object-fit:cover; border-radius:10px; margin-bottom:10px;">`;
    } else {
        imageHtml = `
        <div style="height:140px; background:#f6f6f6; border-radius:10px; margin-bottom:10px; display:flex; align-items:center; justify-content:center; color:#aaa;">
          Imagen
        </div>`;
    }
 
    const col = document.createElement('div');
    col.className = 'col-md-3 col-6';
    col.innerHTML = `
      <div class="menu-card">
        ${imageHtml}
        <h4>${p.name}</h4>
        <p class="small">${p.description}</p>
        <div class="d-flex justify-content-between align-items-center mt-2">
          <div class="price">$${p.price.toFixed(2)}</div>
          <div>
            <button class="btn btn-sm btn-outline-secondary vote-btn" data-id="${p.id}">👍 ${p.votes || 0}</button>
          </div>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}
 

function renderProductListAdmin(){
  const list = document.getElementById('productList');
  if(!list) return;
  list.innerHTML = '';
  if(products.length === 0){ list.innerHTML = '<p class="text-muted">No hay productos.</p>'; return; }
  products.forEach(p=>{
    const div = document.createElement('div');
    div.className = 'catalog-item mb-2';
    div.innerHTML = `
      <div class="d-flex justify-content-between align-items-center">
        <div>
          <strong>${p.name}</strong><br>
          <small class="text-muted">${p.description}</small>
        </div>
        <div class="text-end">
          <div class="mb-1"><span class="price">$${p.price.toFixed(2)}</span></div>
          <small class="text-muted">Votos: ${p.votes||0}</small>
          <div class="mt-2">
            <button class="btn btn-sm btn-warning edit-product" data-id="${p.id}">Editar</button>
            <button class="btn btn-sm btn-danger delete-product" data-id="${p.id}">Eliminar</button>
          </div>
        </div>
      </div>
    `;
    list.appendChild(div);
  });
}
 

function renderAdminAreaIfNeeded(){
  const adminSection = document.getElementById('adminSection');
  if(!adminSection) return;
  if(currentUser && currentUser.isAdmin){
    adminSection.style.display = 'block';
  } else {
    adminSection.style.display = 'none';
  }
}
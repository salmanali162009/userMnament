import { 
  auth, db, onAuthStateChanged, signOut, 
  collection, addDoc, getDocs, doc, getDoc, updateDoc, deleteDoc 
} from './firbase.js';

// ==========================================
// ELEMENTS SELECTORS
// ==========================================
const userTableBody = document.querySelector('#userTableBody');
const userModal = document.querySelector('#userModal');
const userForm = document.querySelector('#userForm');
const openAddModalBtn = document.querySelector('#openAddModalBtn');
const closeModalBtn = document.querySelector('#closeModalBtn');
const modalTitle = document.querySelector('#modalTitle');
const saveUserBtn = userForm.querySelector('button[type="submit"]'); // Loader ke liye selector

// Profile & Dropdown
const profileImg = document.querySelector('#profileImg');
const profileDropdown = document.querySelector('#profileDropdown');
const logoutBtn = document.querySelector('#logoutBtn');

// Form Inputs
const userIdInput = document.querySelector('#userId');
const fullNameInput = document.querySelector('#fullName');
const emailInput = document.querySelector('#userEmail');
const ageInput = document.querySelector('#userAge');
const cityInput = document.querySelector('#userCity');
const professionInput = document.querySelector('#userProfession');

// New Modern Modals Selectors
const viewUserModal = document.querySelector('#viewUserModal');
const viewModalBody = document.querySelector('#viewModalBody');
const closeViewModalBtn = document.querySelector('#closeViewModalBtn');

const deleteConfirmModal = document.querySelector('#deleteConfirmModal');
const cancelDeleteBtn = document.querySelector('#cancelDeleteBtn');
const confirmDeleteBtn = document.querySelector('#confirmDeleteBtn');

// Global Temporary Variable for Delete ID
let currentDeleteId = null;

// ==========================================
// AUTHENTICATION & SESSION PROTECTION
// ==========================================
onAuthStateChanged(auth, (user) => {
    if (user) {
        fetchAllUsers(); // Active session par data fetch karein
        if (user.photoURL != null) {
            profileImg.src = user.photoURL;
        }
    } else {
        window.location.replace('login.html'); // Logged out toh login page block
    }
});

// Dropdown Toggle
profileImg.addEventListener('click', () => profileDropdown.classList.toggle('hide'));

// Logout Process
logoutBtn.addEventListener('click', () => {
    signOut(auth).then(() => window.location.replace('login.html'));
});

// ==========================================
// FORM MODAL OPEN / CLOSE (Add / Edit Form)
// ==========================================
openAddModalBtn.addEventListener('click', () => {
    userForm.reset();
    userIdInput.value = ''; 
    modalTitle.innerText = "Add New User";
    userModal.classList.add('show');
});

closeModalBtn.addEventListener('click', () => userModal.classList.remove('show'));

// Close View Details Modal
closeViewModalBtn.addEventListener('click', () => viewUserModal.classList.remove('show-modal'));

// Close Delete Confirmation Modal
cancelDeleteBtn.addEventListener('click', () => {
    deleteConfirmModal.classList.remove('show-modal');
    currentDeleteId = null;
});

// ==========================================
// 1. FETCH & DISPLAY USERS
// ==========================================
async function fetchAllUsers() {
    userTableBody.innerHTML = `<tr><td colspan="6" style="text-align:center;">Loading users data...</td></tr>`;
    try {
        const querySnapshot = await getDocs(collection(db, "users_list"));
        userTableBody.innerHTML = "";
        
        if (querySnapshot.empty) {
            userTableBody.innerHTML = `<tr><td colspan="6" style="text-align:center;">No records found.</td></tr>`;
            return;
        }

        querySnapshot.forEach((doc) => {
            const data = doc.data();
            const id = doc.id;
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${data.fullName}</td>
                <td>${data.email}</td>
                <td>${data.age}</td>
                <td>${data.city}</td>
                <td>${data.profession}</td>
                <td class="action-btns">
                    <button class="btn-view" data-id="${id}"><i class="ri-eye-line"></i> View</button>
                    <button class="btn-edit" data-id="${id}"><i class="ri-edit-line"></i> Edit</button>
                    <button class="btn-delete" data-id="${id}"><i class="ri-delete-bin-line"></i> Delete</button>
                </td>
            `;
            userTableBody.appendChild(tr);
        });

        handleTableActions();
    } catch (error) {
        console.error("Data fetch error: ", error);
        userTableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; color: red;">Failed to load data.</td></tr>`;
    }
}

// ==========================================
// 2. CREATE & UPDATE LOGIC (with Button Loader)
// ==========================================
userForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Loader Active Start
    saveUserBtn.disabled = true;
    const originalBtnText = saveUserBtn.innerText;
    saveUserBtn.innerText = "Saving..."; 

    const userData = {
        fullName: fullNameInput.value,
        email: emailInput.value,
        age: parseInt(ageInput.value),
        city: cityInput.value,
        profession: professionInput.value
    };
    const id = userIdInput.value;

    try {
        if (id === '') {
            await addDoc(collection(db, "users_list"), userData);
        } else {
            await updateDoc(doc(db, "users_list", id), userData);
        }
        
        // Reset Loader & State
        saveUserBtn.disabled = false;
        saveUserBtn.innerText = originalBtnText;

        userModal.classList.remove('show');
        userForm.reset();
        fetchAllUsers();
    } catch (error) {
        // Reset Loader on error
        saveUserBtn.disabled = false;
        saveUserBtn.innerText = originalBtnText;
        alert("Operation failed: " + error.message);
    }
});

// ==========================================
// 3. MODERN MODALS HANDLERS (View & Delete Click)
// ==========================================
function handleTableActions() {
    
    // A. View Details Action (Modern Popup)
    document.querySelectorAll('.btn-view').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const docSnap = await getDoc(doc(db, "users_list", e.currentTarget.dataset.id));
            if (docSnap.exists()) {
                const u = docSnap.data();
                
                // Dynamically build layout in the custom body grid
                viewModalBody.innerHTML = `
                    <div class="info-row"><span class="info-label">Full Name:</span> <span class="info-value">${u.fullName}</span></div>
                    <div class="info-row"><span class="info-label">Email:</span> <span class="info-value">${u.email}</span></div>
                    <div class="info-row"><span class="info-label">Age:</span> <span class="info-value">${u.age} yrs</span></div>
                    <div class="info-row"><span class="info-label">City:</span> <span class="info-value">${u.city}</span></div>
                    <div class="info-row"><span class="info-label">Profession:</span> <span class="info-value">${u.profession}</span></div>
                `;
                
                // Open Modern Center Modal
                viewUserModal.classList.add('show-modal');
            }
        });
    });

    // B. Edit Action (Fills standard form modal)
    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = e.currentTarget.dataset.id;
            const docSnap = await getDoc(doc(db, "users_list", id));
            if (docSnap.exists()) {
                const u = docSnap.data();
                userIdInput.value = id;
                fullNameInput.value = u.fullName;
                emailInput.value = u.email;
                ageInput.value = u.age;
                cityInput.value = u.city;
                professionInput.value = u.profession;
                modalTitle.innerText = "Edit User Details";
                userModal.classList.add('show');
            }
        });
    });

    // C. Delete Intent (Triggers Modern Center Confirmation Popup)
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            currentDeleteId = e.currentTarget.dataset.id; // Store unique ID safely
            deleteConfirmModal.classList.add('show-modal'); // Open Confirm Popup
        });
    });
}

// ==========================================
// 4. ACTUAL DELETE FIREBASE EXECUTION
// ==========================================
confirmDeleteBtn.addEventListener('click', async () => {
    confirmDeleteBtn.disabled = true;
    const originalBtnText = confirmDeleteBtn.innerText;
    confirmDeleteBtn.innerText = "Deleting...";
    if (currentDeleteId) {
        try {
            await deleteDoc(doc(db, "users_list", currentDeleteId));
            
            // Cleanup and close popup
            deleteConfirmModal.classList.remove('show-modal');
            currentDeleteId = null;
            
            fetchAllUsers(); // Table refresh
            // Reset Loader
            confirmDeleteBtn.disabled = false;
            confirmDeleteBtn.innerText = originalBtnText;
        } catch (error) {
            alert("Error deleting user: " + error.message);
            // Reset Loader
            confirmDeleteBtn.disabled = false;
            confirmDeleteBtn.innerText = originalBtnText;
        }
    }
});
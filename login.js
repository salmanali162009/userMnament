 import {auth,signInWithEmailAndPassword,provider,signInWithPopup,GoogleAuthProvider} from './firbase.js'

let form = document.querySelector('form');
let email = document.querySelector('.email');
let password = document.querySelector('#password');
let signupError = document.querySelector('.err')
let google  = document.querySelector('#google');
let logout = document.querySelector('.logout')
let profileImg = document.querySelector('#profileImg');
let passwordtype = document.querySelector('.passwordtype');
let loginBtn = document.querySelector('form button[type="submit"]') || document.querySelector('#loginBtn');

google.addEventListener('click',()=>{
  signInWithPopup(auth, provider)
  .then((result) => {
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const token = credential.accessToken;
    const user = result.user;
    const UID = user.uid;
    window.location.replace(`dashboard.html?uid=${UID}`)
    console.log(user);
  }).catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    const email = error.customData.email;
    const credential = GoogleAuthProvider.credentialFromError(error);
  });
})

passwordtype.addEventListener('click',()=>{
    if(password.type == 'text'){
        passwordtype.innerHTML = '<i class="ri-eye-close-line"></i>'
        password.type = 'password'
    }else{
        password.type = 'text'
        passwordtype.innerHTML = '<i class="ri-eye-line"></i>'

    }
})


form.addEventListener('submit',(e)=>{
     e.preventDefault();
     loginBtn.disabled = true;
    const originalBtnText = loginBtn.innerText;
    loginBtn.innerText = "Logging in...";

signInWithEmailAndPassword(auth,email.value.trim() , password.value.trim())
  .then(async(userCredential) => {

    const user = userCredential.user;
    const UID = user.uid;
    window.location.replace(`dashboard.html`)

}).catch((error) => {
        loginBtn.disabled = false;
        loginBtn.innerText = originalBtnText;

    const errorCode = error.code;
    const errorMessage = error.message;

console.log(errorCode);
if(errorCode == "auth/invalid-credential"){
    signupError.innerText = "Invalid Email or password"; 
  }
    signupError.classList.remove('hide');

  });

})




email.addEventListener('input',()=>{
  signupError.classList.add('hide')
})
password.addEventListener('input',()=>{
  signupError.classList.add('hide')
})

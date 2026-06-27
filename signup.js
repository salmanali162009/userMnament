import {auth,createUserWithEmailAndPassword,provider,signInWithPopup,GoogleAuthProvider} from './firbase.js'
let signupBtn = document.querySelector('#signupBtn');
let form = document.querySelector('form');
let email = document.querySelector('.email');
let password = document.querySelector('#password');
let signupError = document.querySelector('.err')
let google  = document.querySelector('#google');
let passwordtype = document.querySelector('.passwordtype');
google.addEventListener('click',()=>{
  signInWithPopup(auth, provider)
  .then((result) => {
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const token = credential.accessToken;
    const user = result.user;
    const UID = user.uid;
    window.location.replace(`dashboard.html`)
    console.log(user);

  }).catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    const email = error.customData.email;
    const credential = GoogleAuthProvider.credentialFromError(error);
    alert(errorMessage)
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
signupBtn.disabled = true;
    const originalBtnText = signupBtn.innerText;
    signupBtn.innerText = "Creating Account...";
createUserWithEmailAndPassword(auth,email.value.trim() , password.value.trim())
  .then(async(userCredential) => {

    const user = userCredential.user;
    const UID = user.uid;
    window.location.replace(`dashboard.html?uid=${UID}`)

}).catch((error) => {
  signupBtn.disabled = false;
        signupBtn.innerText = originalBtnText;
    const errorCode = error.code;
    const errorMessage = error.message;
console.log(errorCode,errorMessage);

 if(errorCode == "auth/email-already-in-use"){
    signupError.innerText = "Email already in use";
  }else if(errorCode == "auth/invalid-email"){
    signupError.innerText = "Invalid Email"; 
  }else if(errorCode == "auth/weak-password"){
      signupError.innerText = "Weak Password";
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







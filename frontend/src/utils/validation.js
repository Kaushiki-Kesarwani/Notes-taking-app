export const validateName = (name) =>{
    if(!name.trim()){
        return "Name is required";
    }

    if(name.length<2 || name.length>30){
        return "Name must be between 2 and 30 characters";
    }

    const nameRegex = /^[A-Za-z ]+$/;

    if(!nameRegex.test(name)){
        return "Name can only contain letters";
    }
    return null;
};

export const validateEmail = (email) =>{
if(!email.trim()){
    return "Email is required";
}
    const emailRegex =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailRegex.test(email)){
         return "Invalid email address";
    }

    return null;

}

export const validatePassword = (password) =>{
    if(!password){
    return "Password is required";
}

if(password.length < 8 || password.length > 20){
     return "Password must be between 8 and 20 characters";
}

  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter";
  }

  if (!/[a-z]/.test(password)) {
    return "Password must contain at least one lowercase letter";
  }

  if (!/[0-9]/.test(password)) {
    return "Password must contain at least one number";
  }

  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    return "Password must contain at least one special character";
  }

  return null;
}
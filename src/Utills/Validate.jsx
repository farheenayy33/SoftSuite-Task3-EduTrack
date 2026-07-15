import {
  usernameRegex,
  emailRegex,
  passwordRegex,
  SecretKeyRegex,
} from "./Regex";

export const validateUserSignUp = (UserData) => {
  console.log(UserData);
console.log("UserName:", UserData.UserName);
console.log("email:", UserData.email);
console.log("password:", UserData.password);
console.log("cpassword:", UserData.cpassword);
  if (!UserData) {
    return "UserData is undefined";
    
  }
  if (
    UserData.UserName.trim() === "" ||
    UserData.email.trim() === "" ||
    UserData.password.trim() === "" ||
    UserData.cpassword.trim() === ""
  ) {
    return "Please fill all fields";
  }

  if (!usernameRegex.test(UserData.UserName)) {
    return "Invalid Username";
  }

  if (!emailRegex.test(UserData.email)) {
    return "Invalid Email";
  }

  if (!passwordRegex.test(UserData.password)) {
    return "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character.";
  }

  if (!passwordRegex.test(UserData.cpassword)) {
    return "Invalid Confirm Password";
  }

  if (UserData.password !== UserData.cpassword) {
    return "Passwords do not match";
  }

  return "";
};

export const validateAdminSignUp = (AdminData) => {
  if (
    AdminData.AdminName.trim() === "" ||
    AdminData.email.trim() === "" ||
    AdminData.password.trim() === "" ||
    AdminData.cpassword.trim() === "" ||
    AdminData.adminID.trim() === ""
  ) {
    return "Please fill all fields";
  }

  if (!usernameRegex.test(AdminData.AdminName)) {
    return "Invalid Username";
  }

  if (!emailRegex.test(AdminData.email)) {
    return "Invalid Email";
  }

  if (!passwordRegex.test(AdminData.password)) {
    return "Invalid Password";
  }

  if (!passwordRegex.test(AdminData.cpassword)) {
    return "Invalid Confirm Password";
  }

  if (AdminData.password !== AdminData.cpassword) {
    return "Passwords do not match";
  }

  if (!SecretKeyRegex.test(AdminData.adminID)) {
    return "Invalid Secret Key";
  }

  return "";
};
export const validateTeacherSignUp = (TeacherData) => {
  if (
    TeacherData.TeacherName.trim() === "" ||
    TeacherData.email.trim() === "" ||
    TeacherData.password.trim() === "" ||
    TeacherData.cpassword.trim() === "" ||
    TeacherData.TeacherID.trim() === ""
  ) {
    return "Please fill all fields";
  }

  if (!usernameRegex.test(TeacherData.AdminName)) {
    return "Invalid Username";
  }

  if (!emailRegex.test(TeacherData.email)) {
    return "Invalid Email";
  }

  if (!passwordRegex.test(TeacherData.password)) {
    return "Invalid Password";
  }

  if (!passwordRegex.test(TeacherData.cpassword)) {
    return "Invalid Confirm Password";
  }

  if (TeacherData.password !== TeacherData.cpassword) {
    return "Passwords do not match";
  }

  if (!SecretKeyRegex.test(TeacherData.TeacherID)) {
    return "Invalid ID";
  }

  return "";
};

export const validateLogin = (LoginData) => {
  if (LoginData.email.trim() === "" || LoginData.password.trim() === "") {
    return "Please fill all fields";
  }

  if (!emailRegex.test(LoginData.email)) {
    return "Invalid Email";
  }

  if (!passwordRegex.test(LoginData.password)) {
    return "Invalid Password";
  }

  return "";
};

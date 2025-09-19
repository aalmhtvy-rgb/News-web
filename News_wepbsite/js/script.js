// التحقق من التواصل
document.getElementById("contactForm")?.addEventListener("submit", function(e){
    e.preventDefault();
    alert("تم إرسال رسالتك بنجاح ✅");
  });
  
  // التحقق من تسجيل الدخول
  document.getElementById("loginForm")?.addEventListener("submit", function(e){
    e.preventDefault();
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
  
    if(user === "admin" && pass === "1234"){
      alert("تم تسجيل الدخول بنجاح ✅");
      window.location.href = "index.html";
    } else {
      alert("خطأ: اسم المستخدم أو كلمة المرور غير صحيحة ❌");
    }
  });
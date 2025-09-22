// Hàm mã hóa Caesar Cipher
function encode(text, shift) {
  let result = "";
  shift = shift % 26; // Đảm bảo shift trong khoảng 0-25

  for (let i = 0; i < text.length; i++) {
    let char = text[i];

    if (char >= "A" && char <= "Z") {
      // Xử lý chữ hoa
      let charCode = char.charCodeAt(0);
      let shifted = ((charCode - 65 + shift) % 26) + 65;
      result += String.fromCharCode(shifted);
    } else if (char >= "a" && char <= "z") {
      // Xử lý chữ thường
      let charCode = char.charCodeAt(0);
      let shifted = ((charCode - 97 + shift) % 26) + 97;
      result += String.fromCharCode(shifted);
    } else {
      // Giữ nguyên các ký tự không phải chữ cái
      result += char;
    }
  }

  return result;
}

// Hàm giải mã Caesar Cipher
function decode(text, shift) {
  let result = "";
  shift = shift % 26; // Đảm bảo shift trong khoảng 0-25

  for (let i = 0; i < text.length; i++) {
    let char = text[i];

    if (char >= "A" && char <= "Z") {
      // Xử lý chữ hoa
      let charCode = char.charCodeAt(0);
      let shifted = charCode - 65 - shift;
      if (shifted < 0) {
        shifted = 26 + shifted; // Xử lý trường hợp âm
      }
      result += String.fromCharCode((shifted % 26) + 65);
    } else if (char >= "a" && char <= "z") {
      // Xử lý chữ thường
      let charCode = char.charCodeAt(0);
      let shifted = charCode - 97 - shift;
      if (shifted < 0) {
        shifted = 26 + shifted; // Xử lý trường hợp âm
      }
      result += String.fromCharCode((shifted % 26) + 97);
    } else {
      // Giữ nguyên các ký tự không phải chữ cái
      result += char;
    }
  }

  return result;
}

// Hàm xử lý khi người dùng nhấn nút "Thực hiện"
function processText() {
  // Lấy các giá trị từ form
  const inputText = document.getElementById("inputText").value;
  const shiftKey = parseInt(document.getElementById("shiftKey").value) || 0;
  const mode = document.querySelector('input[name="mode"]:checked').value;
  const resultElement = document.getElementById("result");
  const executeBtn = document.getElementById("executeBtn");

  // Kiểm tra nếu không có văn bản đầu vào
  if (!inputText.trim()) {
    alert("Vui lòng nhập văn bản cần xử lý!");
    return;
  }

  // Thêm hiệu ứng loading
  executeBtn.classList.add("loading");

  // Mô phỏng thời gian xử lý (cho hiệu ứng)
  setTimeout(() => {
    let result;

    // Thực hiện mã hóa hoặc giải mã
    if (mode === "encode") {
      result = encode(inputText, shiftKey);
    } else {
      result = decode(inputText, shiftKey);
    }

    // Hiển thị kết quả
    resultElement.value = result;

    // Xóa hiệu ứng loading
    executeBtn.classList.remove("loading");

    // Focus vào khu vực kết quả
    resultElement.focus();
    resultElement.select();
  }, 300);
}

// Hàm copy kết quả
function copyResult() {
  const resultElement = document.getElementById("result");
  if (resultElement.value.trim()) {
    resultElement.select();
    document.execCommand("copy");

    // Hiển thị thông báo đã copy (có thể thêm toast notification)
    const originalPlaceholder = resultElement.placeholder;
    resultElement.placeholder = "Đã sao chép vào clipboard!";
    setTimeout(() => {
      resultElement.placeholder = originalPlaceholder;
    }, 2000);
  }
}

// Sự kiện khi DOM đã tải xong
document.addEventListener("DOMContentLoaded", function () {
  // Gắn sự kiện cho nút "Thực hiện"
  document.getElementById("executeBtn").addEventListener("click", processText);

  // Cho phép nhấn Enter trong textarea để thực hiện
  document
    .getElementById("inputText")
    .addEventListener("keydown", function (e) {
      if (e.ctrlKey && e.key === "Enter") {
        processText();
      }
    });

  // Cho phép nhấn Enter trong input khóa để thực hiện
  document.getElementById("shiftKey").addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      processText();
    }
  });

  // Thêm sự kiện double-click vào kết quả để copy
  document.getElementById("result").addEventListener("dblclick", copyResult);

  // Thêm tooltip cho kết quả
  const resultElement = document.getElementById("result");
  resultElement.title = "Double-click để sao chép kết quả";

  // Focus vào textarea đầu vào khi trang tải
  document.getElementById("inputText").focus();
});

// Test functions (có thể xóa trong production)
console.log("Test encode:", encode("hello world!", 30)); // Kết quả: "lipps asvph!"
console.log("Test decode:", decode("lipps asvph!", 30)); // Kết quả: "hello world!"

function calculate(value) {
  let selectOne = document.getElementById("one").value;
  let selectTwo = document.getElementById("two").value;
  console.log(selectOne, selectTwo);
  if (selectOne == "c" && selectTwo == "f") {
    if (value == "c_to_f") {
      let f = document.getElementById("first");
      let g = document.getElementById("second");
      if (f.value) {
        let x = parseInt(f.value);
        console.log(x);
        g.value = f.value * (9 / 5) + 32;
      } else {
        g.value = "";
      }
    } else if (value == "f_to_c") {
      let s = document.getElementById("second");
      let g = document.getElementById("first");
      if (s.value) {
        let x = parseInt(s.value);
        console.log(x);
        g.value = (x - 32) / (9 / 5);
      } else {
        g.value = "";
      }
    }
  } else if (selectOne == "f" && selectTwo == "c") {
    if (value == "c_to_f") {
      let f = document.getElementById("first");
      let g = document.getElementById("second");
      if (f.value) {
        let x = parseInt(f.value);
        console.log(x);
        g.value = (x - 32) / (9 / 5);
      } else {
        g.value = "";
      }
    } else if (value == "f_to_c") {
      let s = document.getElementById("second");
      let g = document.getElementById("first");
      if (s.value) {
        let x = parseInt(s.value);
        console.log(x);
        g.value = f.value * (9 / 5) + 32;
      } else {
        g.value = "";
      }
    }
  }
  
}

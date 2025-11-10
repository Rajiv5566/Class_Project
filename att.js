// Convert attendance list into an array
let attendanceList = `2023851868
2023830615
2023436674
2023380437
2023483231
2023440206
2023290396
2023269075
2023334846
2023379941
2023496085
2023252387
2023419441
2023446602
2023535514
2023425476
2023440054
2023385623
2023834930
2023467910
2023248038
2023444890
2023497509
2023544807
2023573735
2023463608
2023363416
2023412370
2023354258
2023001032
2023369332
2023847192
2023567320
2023326294
2023258702
2023469776
2024509694
2023333245
2023378540
2023250925
2023566902
2023499588
2023443886
2023311662
2023428136
2023379758
2023307574
2023379375
2023406545
2023322829
2023250701
2023232522
2023593924
`.trim().split("\n"); // Convert multiline string into an array

// Declare listFromPortal array
let listFromPortal = [];

// Get all elements with class "present" and process
Array.prototype.slice
  .call(document.getElementsByClassName("present"))
  .forEach((ele) => {
    // Extract ID and store in listFromPortal array
    let studentId = ele.value.split("::")[0].trim();
    listFromPortal.push(studentId);

    // Check if studentId exists in attendanceList and click
    if (attendanceList.includes(studentId)) {
      ele.click();
    }
  });

let _medf030 = {
  print: async (that, canvasURL, tagArr, strTags, report_path, report_name) => {
    try {      
      let excel = null;
      let exceljs =  require("@/plugins/exceljs.js");
      if(!!exceljs) {
        exceljs = exceljs.default;
      }
      await exceljs.createWorkbook(that, report_path);
      let worksheet = exceljs.worksheet();
      exceljs.setWorksheet("Sheet1");      
      tagArr.unshift("crt_dt");      
      const startRow = 22;
      const startCol = 1;
      const startRowData = 23;
      const startColData = 1;      
      
      const dso = { type: "grid", selpro: "mes_sel_medf030_inquiry_rpt", para: [ strTags, that.dt_to, that.dt_from, that.selectedFactory ] };
      let result = await that._dsoCall(dso, 'select', false);
      // console.log("result:", result)

      let id = exceljs.insertImageBase64(that, canvasURL);
      let sheet = exceljs.worksheet();
      // console.log("id", id)
      sheet.addImage(id, {
          tl:{col: 1, row: 1 },
          br:{col: 26, row: 18 }
      });

      if(tagArr.length) {
        for (let index = 0; index <= tagArr.length; index++) {
          const element = tagArr[index];
          let _cell = exceljs.getCellByIndex(that, startRow, startCol + index)
          _cell.value = element === "crt_dt" ? "Time" : element;
          _cell.font = { color: { argb: "000000" }, name: 'Times New Roman', size: 12, bold: true }
          _cell.border = {
            right: { style: "thin", color: { argb: "000000" } },
            top: { style: "thin", color: { argb: "000000" } },
            left: { style: "thin", color: { argb: "000000" } },
            bottom: { style: "thin", color: { argb: "000000" } },
          }
          _cell.alignment = { vertical: 'middle', horizontal: 'center' }
        }
      }

      if(result.length) {
        for (let i = 0; i < result.length; i++) {
          const elA = result[i];
          // console.log("element:", element)
          for (let j = 0; j < tagArr.length; j++) {
            const elB = tagArr[j];
            let _cell = exceljs.getCellByIndex(that, startRowData + i, startColData + j);      
            // console.log("_cell:", _cell)
            _cell.value = elA[`${elB}`] ? elB !== "crt_dt" ? parseFloat(elA[`${elB}`].replace(/["']/g, "")) : elA[`${elB}`] : ""; 
            _cell.font = { color: { argb: "000000" }, name: 'Times New Roman', size: 11 }
            _cell.border = {
              right: { style: "thin", color: { argb: "000000" } },
              top: { style: "thin", color: { argb: "000000" } },
              left: { style: "thin", color: { argb: "000000" } },
              bottom: { style: "thin", color: { argb: "000000" } },
            }            
          }
        }
      }
      
      exceljs.dowloadWorkbook(that, `${report_name}.xlsx`);      
    } catch (error) {
      console.log("print meyn140-catch exception:", error.message)
    }
  }
}

export default _medf030;
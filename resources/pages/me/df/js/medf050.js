let _medf050 = {
  print: async (that, canvasURL, strTags, report_path, report_name) => {
    try {      
      let excel = null;
      let exceljs =  require("@/plugins/exceljs.js");
      if(!!exceljs) {
        exceljs = exceljs.default;
      }
      await exceljs.createWorkbook(that, report_path);
      let worksheet = exceljs.worksheet();
      exceljs.setWorksheet("Sheet1");
      let headerRowData = strTags.split(',');
      headerRowData.unshift("crt_dt");
      // console.log("headerRowData:", headerRowData)
      const startRow = 22;
      const startCol = 1;
      const startRowData = 23;
      const startColData = 1;

      const dso = { type: "grid", selpro: "mes_sel_meyn140_ctd_history_rpt", para: [ "0", that.full_limit, strTags, that.dt_to, that.dt_from ] };
      let result = await that._dsoCall(dso, 'select', false);
      // console.log("result:", result)

      let id = exceljs.insertImageBase64(that, canvasURL);
      let sheet = exceljs.worksheet();
      // console.log("id", id)
      sheet.addImage(id, {
          tl:{col: 1, row: 1 },
          br:{col: 26, row: 18 }
      });

      if(headerRowData.length) {
        for (let index = 0; index <= headerRowData.length; index++) {
          const element = headerRowData[index];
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
          for (let j = 0; j < headerRowData.length; j++) {
            const elB = headerRowData[j];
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

      /* if(result && result.length) {
        exceljs.insertImage(that, canvasURL, exceljs.getCellByAddress(that, "A2"));
        exceljs.dowloadWorkbook(that, `${report_name}.xlsx`);
      } else {
        that.showNotification("warning", that.$t("no_data_found"), "", 4000);
        return;
      } */
    } catch (error) {
      console.log("print meyn140-catch exception:", error.message)
    }
  }
}

export default _medf050;
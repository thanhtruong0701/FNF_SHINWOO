let _1041090 = {
  print: async (that, reportInfo, param) => {
      let pa = param;
     
      let excel = [];
      let report_no = reportInfo["CODE"];
      let report_path = reportInfo.REPORT_PATH;
      let report_extension = reportInfo.EXTENSION;
      let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;
      var today = new Date();
      let reportHeader = {
        USER_NAME: that.user.USER_NAME,
        REPORT_DT: String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()
      };
      switch(report_no) { 
        case "01": {
          
          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [
                { range: "A1:H3", data: reportHeader},//header
              ],
              insertRows: [
                {
                  startRow: 5,
                  proc: "HR_RPT_1041090_INS_ENENTS",
                  params: pa,
                  dateColumns: ["JOIN_DT"],
                },
              ],
              
            },
          ];
          break;
        }

      }
      
      if(!report_path) {
        that.showNotification( "danger", that.$t("please_select_report"), "", 4000 );
        return;
      }

      that.isProcessing = true;

      const res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
      if(res && res.size > 0){
        that._ExcelSaveAs(res, report_name); 
      } else {
        that.showNotification( "danger", that.$t("fail_to_export_report"), "", 4000 );
      }
      that.isProcessing = false;
  },

}

export default _1041090;
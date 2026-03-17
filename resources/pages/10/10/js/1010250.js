let rpt1010250 = {
    print: async (that, reportInfo, p_search) => {
        let p_param = [...p_search];

        p_param.push(that.selectedWGroup);
        p_param.push(that.selectedJoinFrom);
        p_param.push(that.selectedJoinTo);
        p_param.push(that.selectedFromContract);
        p_param.push(that.selectedToContract);
        let report_no = reportInfo["CODE"];

        let report_path = reportInfo.REPORT_PATH;
        let report_name = reportInfo.NAME+reportInfo.EXTENSION;
        let report_extension = reportInfo.EXTENSION;



        let reportHeader = {};
        let excel = [];
        var today = new Date();
        reportHeader={
          USER_NAME: that.user.USER_NAME,
          REPORT_DT:String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()
        };

        switch(report_no) { 
        case "01": {
            if(report_extension ===".xlsx") {
              excel = [
                //sheet1
                {

                    sheet: 1,
                    insertRange: [
                            { range: "A1:AK3", data: reportHeader },
                            
                        ],
                insertRows: [
                  {   
                    startRow: 6, proc: "HR_RPT_1010250_EMPADDRESS", params: [...p_param], imageColumns: ["BASE64"], dateColumns: [ "JOIN_DT","BIRTH_DT","ISSUE_DT"] , stringColumns: [ "EMP_ID","PERSON_ID","SOCIAL_NO" ],
                  }
                ],
                    
                },
              ];
            } 

            break;
          }
          


          default: report_path=""; break;
        }

        if(!report_path) {
          that.showNotification( "danger", that.$t("please_select_report"), "", 4000 );
          return;
        }

        that.isProcessing = true;

        let res = null;
        if(report_extension === ".xlsx") {
          res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
        }
        

        if(res && res.size > 0){
          that._ExcelSaveAs(res, report_name); 
        } else {
          that.showNotification( "danger", that.$t("fail_to_export_report"), "", 4000 );
        }

        that.isProcessing = false;
    },

}

export default rpt1010250;
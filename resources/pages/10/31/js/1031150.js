import { stubString } from "lodash-es";

let _1031150 = {
    print: async (that, reportInfo, p_search)  => {
        // let selectedEmps = selecteds ? selecteds.join(',') : '';
        let p_param = p_search;
        let p_tco_company_pk = [p_search[0]];
        let excel = [];
        let p_month = p_search[13];
        let report_no = reportInfo["CODE"];
        let report_path = reportInfo.REPORT_PATH;
        let report_extension = reportInfo.EXTENSION;
        let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;
        let reportHeader = {};
        reportHeader = {
            P_MONTH:p_month,
            USER_NAME: that.user.USER_NAME,
          };
       

        switch (report_no) {
            case "01": {
                excel = [
                    //sheet1
                    {
                        sheet: 1,
                        insertRange: [
                            // { range: "A2:O5", data: reportHeader },//header
                            { range: "A2:X6", proc: "HR_RPT_COMPANY_INFO", params: p_tco_company_pk },//header
                        ],
                        insertRows: [
                            {   
                              startRow: 10, proc: "HR_RPT_1031150_PROD_SAL_CUR", params: p_param, dateColumns: [] , stringColumns: [],
                            }
                          ],
                    },
                ];
                
              break;
            }

////////////////////////////////////////////////////////

            case "02": {
              excel = [
                  //sheet1
                  {
                      sheet: 1,
                      insertRange: [
                          // { range: "A1:V6", data: reportHeader },//header
                          { range: "A2:V6", proc: "HR_RPT_COMPANY_MONTH_INFO", params:[p_tco_company_pk,p_month]  },//header
                      ],
                      insertRows: [
                          {   
                            startRow: 11, proc: "HR_RPT_1031150_PROD_SAL_MON", params: p_param, dateColumns: [] , stringColumns: [],
                          }
                        ],
                  },
              ];
              
            break;
          }

          }

 /////////////////////////////////////////////////////////////////          
          if (!report_path) {
            that.showNotification(
              "danger",
              that.$t("please_select_report"),
              "",
              4000
            );
            return;
          }
    
          that.isProcessing = true;
    
          let res = null;
          if (report_extension === ".xlsx") {
            res = await that.$axios.$get("/dso/makereport", {
              responseType: "blob",
              params: { template: report_path, excel: JSON.stringify(excel) },
            });
          } else {
            res = await that.$axios.$get("/dso/makereport", {
              responseType: "blob",
              params: {
                template: report_path,
                doc: JSON.stringify(doc),
                reporttype: "word",
              },
            });
          }
    
          if (res && res.size > 0) {
            that._ExcelSaveAs(res, report_name);
          } else {
            that.showNotification(
              "danger",
              that.$t("fail_to_export_report"),
              "",
              4000
            );
          }
    
          that.isProcessing = false;
    }
};
export default _1031150;
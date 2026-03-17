import { stubString } from "lodash-es";
import moment from "moment"


let _1510070 = {
    print: async (that, reportInfo, p_search)  => {
        // let selectedEmps = selecteds ? selecteds.join(',') : '';
        let p_param = p_search;
        // let FROM_DT = [p_search[3]];

        let FROM_DT= (moment(String(that.selectedFromDate), "YYYYMMDD")).format("DD/MM/YYYY");
        let TO_DT = (moment(String(that.selectedToDate), "YYYYMMDD")).format("DD/MM/YYYY");

        let excel = [];
        //let p_month = p_search[13];
        let report_no = reportInfo["CODE"];
        let report_path = reportInfo.REPORT_PATH;
        let report_extension = reportInfo.EXTENSION;
        let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;
        let reportHeader = {};
        reportHeader = {
          FROM_DT:FROM_DT,
          TO_DT:TO_DT
            //USER_NAME: that.user.USER_NAME,
          };
       

        switch (report_no) {
            case "01": {
                excel = [
                    //sheet1
                    {
                        sheet: 1,
                        insertRange: [
                            { range: "A1:W2", data: reportHeader },//header
                            //{ range: "A2:X6", proc: "HR_RPT_COMPANY_INFO", params:[that.selectedCompany,that.selectedFromDate,that.selectedToDate]  },//header
                        ],
                        insertRows: [
                            {   
                              startRow: 5, proc: "HR_RPT_1510070_REC_STATUS", params: p_param, dateColumns: [] , stringColumns: [],
                              total: [
                                {   column: null, isDisplay: true, type: "SUM", text: that.$t("total"), isMerge: true, isGrandTotal: true , font: {  size: 18, bold: true } , merge: { from: 1, to: 14 }  }, //"Grand total: $[1] record(s) "
                              ]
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
                           { range: "A1:J3", data: reportHeader },//header
                          //{ range: "A2:V6", proc: "HR_RPT_COMPANY_MONTH_INFO", params:[that.selectedCompany,that.selectedFromDate,that.selectedToDate]  },//header
                      ],
                      insertRows: [
                          {   
                            startRow: 5, proc: "HR_RPT_1510070_REC_SUM_STATUS", params: p_param, dateColumns: [] , stringColumns: [],
                            total: [
                              {   column: null, isDisplay: true, type: "SUM", text: that.$t("total"), isMerge: true, isGrandTotal: true , font: {  size: 18, bold: true } , merge: { from: 1, to: 2 }  }, //"Grand total: $[1] record(s) "
                            ]
                          }
                        ],
                  },
              ];
              
            break;
          }

 ////////////////////////////////////////////////////////

            case "03": {
                excel = [
                    //sheet1
                    {
                        sheet: 1,
                      insertRange: [
                          //{ range: "A1:Q6", data: reportHeader },//header
                          { range: "A1:Q6", proc: "HR_RPT_COMPANY_MONTH_INFO", params:[that.selectedCompany,that.selectedFromDate,that.selectedToDate]  },//header
                      ],
                        insertRows: [
                            {   
                            startRow: 8, proc: "HR_RPT_1510070_REC_EMP_LIST", params: p_param, dateColumns: [] , stringColumns: [],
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
export default _1510070;
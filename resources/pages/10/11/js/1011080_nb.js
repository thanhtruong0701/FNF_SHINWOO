import { stubString } from "lodash-es";

let _1011082 = {
    print: async (that, reportInfo, p_search)  => {
        // let selectedEmps = selecteds ? selecteds.join(',') : '';
        let p_param = p_search;
        let p_tco_company_pk = [p_search[0]];
        let excel = [];
        let today = new Date();
        let sys_date = today.getDate()+ '/'+(today.getMonth()+1) +'/'+ today.getFullYear();
        let dd = today.getDate();
        let mm = today.getMonth()+1 ;
        let yyyy = today.getFullYear();
        let sys_mon_ye = (today.getMonth()+1) +'/'+ today.getFullYear();
        let b = p_search[5];
        let e = p_search[6];
        let begin_dt = b == '' ? '' :(b.substr (6,2)+'/'+b.substr (4,2)+'/'+b.substr (0,4));
        let end_dt = e == '' ? '' :(e.substr (6,2)+'/'+e.substr (4,2)+'/'+e.substr (0,4));
        let children_dt = '01/06' + today.getFullYear();
        let report_no = reportInfo["CODE"];
        let report_path = reportInfo.REPORT_PATH;
        let report_extension = reportInfo.EXTENSION;
        let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;
        let reportHeader = {};
        reportHeader = {
            // USER_NAME: that.user.USER_NAME,
            USER_ID: that.user.USER_ID,
            DDATE: sys_date,
            BEGIN_DT: begin_dt,
            END_DT: end_dt,
            CHILDREN_DT: children_dt,
            SYS_MONTH: sys_mon_ye,
            DD: dd,
            MM: mm,
            YYYY: yyyy

          };
       

        switch (report_no) {
            case "01": {
                excel = [
                    //sheet1
                    {
                        sheet: 1,
                        insertRange: [
                            { range: "A2:O5", data: reportHeader },//header
                            // { range: "A1:O5", proc: "HR_RPT_COMPANY_INFO", params: p_tco_company_pk },//header
                        ],
                        insertRows: [
                            {   
                              startRow: 9, proc: "hr_rpt_1011082_wt_allowance", params: p_param, dateColumns: [] , stringColumns: [],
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
                          { range: "A1:L6", data: reportHeader },//header
                      ],
                      insertRows: [
                          {   
                            startRow: 7, proc: "hr_rpt_1011082_children_under_6_age", params: p_param, dateColumns: [] , stringColumns: [],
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
                         { range: "A1:L12", data: reportHeader },//header
                    ],
                    insertRows: [
                        {   
                          startRow: 9, proc: "hr_rpt_1011082_children_under_10_age", params: p_param, dateColumns: [] , stringColumns: [],
                        }
                      ],
                },
            ];
            
          break;
        }
          
////////////////////////////////////////////////////////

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
export default _1011082;
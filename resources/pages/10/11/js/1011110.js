let _1011110 = {
  print: async (that, reportInfo, p_search)  => {
      // let selectedEmps = selecteds ? selecteds.join(',') : '';
      let p_param = p_search;
      let p_tco_company_pk = [p_search[0]];
      let excel = [];
      let today = new Date();
      let date = today.getDate()+ '/'+(today.getMonth()+1) +'/'+ today.getFullYear();
      let p_mon = p_search[1];
      let p_year = p_mon.substr (0,4);
      let p_month = p_mon.substr (4,2);
      let p_mon_ye = p_month +'/' + p_year

      let from = p_search[16];
      let to = p_search[17];
      let e_from ="";
      let e_to ="";
     

      if (!!from) {
        e_from = from.substr(6,2) +'/' + from.substr(4,2)+'/'+ from.substr(0,4);
      } 
      else {
        e_from = from;
      }

      if (!!from) {
        e_to = to.substr(6,2) +'/' + to.substr(4,2)+'/'+ to.substr(0,4);
      } 
      else {
        e_to = to;
      }

      let report_no = reportInfo["CODE"];
      let report_path = reportInfo.REPORT_PATH;
      let report_extension = reportInfo.EXTENSION;
      let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;
      let reportHeader = {};
      reportHeader = {
          // USER_NAME: that.user.USER_NAME,
          CRT_BY: that.user.USER_ID,
          SYS_DATE: date,
          MON: p_mon_ye,
          FROM: e_from,
          TO:e_to

        };
     


      switch (report_no) {
          case "01": {
              excel = [
                  //sheet1
                  {
                      sheet: 1,
                      insertRange: [
                           { range: "A1:O5", data: reportHeader },//header
                        //  { range: "A1:O5", proc: "HR_RPT_COMPANY_INFO", params: p_tco_company_pk },//header
                      ],
                      insertRows: [
                          {   
                            startRow: 7, proc: "hr_rpt_1011110_line_mapping_nb", params: p_param, dateColumns: [] , stringColumns: [],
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
                        { range: "A1:O5", data: reportHeader },//header
                    ],
                    insertRows: [
                        {   
                          startRow: 7, proc: "hr_rpt_1011110_line_mapping_mon_nb", params: p_param, dateColumns: [] , stringColumns: [],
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
                       { range: "A1:E5", data: reportHeader },//header
                  ],
                  insertRows: [
                      {   
                        startRow: 8, proc: "hr_rpt_1011110_line_mapping_mon_summary_nb", params: p_param, dateColumns: [] , stringColumns: [],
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
export default _1011110;

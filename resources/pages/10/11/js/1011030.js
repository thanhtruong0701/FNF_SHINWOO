let _1011030 = {
    print: async (that, reportInfo, p_search) => {
        let p_param = [...p_search];

        p_param.push(that.selectedContractType);
        p_param.push(that.selectedFromDate);
        p_param.push(that.selectedToDate);

        let report_no = reportInfo["CODE"];

        let report_path = reportInfo.REPORT_PATH;
        let report_name = reportInfo.NAME+reportInfo.EXTENSION;
        let report_extension = reportInfo.EXTENSION;



        let reportHeader = {};
        let excel = [];
        let doc = {};

        reportHeader={
          USER_NAME: that.user.USER_NAME
        };

        switch(report_no) { 
          case "01": {

            excel = [
              //sheet1
              {
                sheet: 1,
                insertRows: [
                  {   
                    sequence: "continue",
                    startRow: 3, proc: "hr_rpt_1010030_contract_list", params: [...p_param], imageColumns: ["BASE64"], dateColumns: [ "JOIN_DT", "BIRTH_DT", "START_PROBATION", "END_PROBATION" , "START_CONTRACT", "END_CONTRACT"] , stringColumns: [ "EMP_ID", "ID_NUM","OLD_ID" ],
                  }
                ],
              },
            ];

            break;
          }

          case "02": {
            if(report_extension ===".xlsx") {
              excel = [
                //sheet1
                {
                  sheet: 1,
                  insertRange2: [
                    {   
                      range: "A1:L174", proc: "hr_rpt_1010030_contract_list", params: [...p_param], imageColumns: ["BASE64"], dateColumns: [ "JOIN_DT", "BIRTH_DT", "START_PROBATION", "END_PROBATION" , "START_CONTRACT", "END_CONTRACT"] , stringColumns: [ "EMP_ID", "ID_NUM","OLD_ID" ],
                    }
                  ],
                },
              ];
            } else {
              let selectedEmp = that.$refs.idGrid.onSelectedData();//.map(q => q["PK"]);
              if(selectedEmp && !Array.isArray(selectedEmp) ) {
                selectedEmp = [selectedEmp];
              }
              selectedEmp = selectedEmp.map(q => q["PK"]);

              p_param = [selectedEmp.join(',')];
              doc = {
                KEY: "",
                proc: "hr_rpt_1010030_labour_contract_nocache",
                params: [...p_param],
              }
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
        } else {
          res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,doc: JSON.stringify(doc), reporttype:"word"  } }  );
        }
        

        if(res && res.size > 0){
          that._ExcelSaveAs(res, report_name); 
        } else {
          that.showNotification( "danger", that.$t("fail_to_export_report"), "", 4000 );
        }

        that.isProcessing = false;
    },

    print2: async (that, reportInfo, p_search) => {
        console.log('not define')
    },

    print3: async (that, reportInfo, p_search) => {
        console.log('not define')
    },

    print4: async (that, reportInfo, p_search) => {
        console.log('not define')
    },

    print5: async (that, reportInfo, p_search) => {
      let p_param5 = [...p_search];

      p_param5.push(that.selectedContractType5);
      p_param5.push(that.selectedFromDate5);
      p_param5.push(that.selectedToDate5);

      let report_no = reportInfo["CODE"];

      let report_path = reportInfo.REPORT_PATH;
      let report_name = reportInfo.NAME+reportInfo.EXTENSION;
      let report_extension = reportInfo.EXTENSION;



      let reportHeader = {};
      let excel = [];

      reportHeader={
        USER_NAME: that.user.USER_NAME
      };

      switch(report_no) { 
        case "01": {

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRows: [
                {   
                  startRow: 4, proc: "HR_RPT_1011030_PREPARATION_NO", params: [...p_param5], imageColumns: ["BASE64"], dateColumns: [ "JOIN_DT", "BIRTH_DT", "BEGIN_PROBATION", "END_PROBATION" , "BEGIN_CONTRACT", "END_CONTRACT"] , stringColumns: [ "EMP_ID", "ID_NUM","OLD_ID" ],
                }
              ],
            },
          ];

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


export default _1011030;
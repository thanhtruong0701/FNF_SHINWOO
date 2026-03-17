let _1011080 = {
    print: async (that, reportInfo, selecteds)  => {
        // let selectedEmps = selecteds ? selecteds.join(',') : '';
        let p_param = [...selecteds];
        p_param.push(that.selectedRegulationKind);
        p_param.push(that.selectedRegulationType);
        p_param.push(that.selectedFromDate);
        p_param.push(that.selectedToDate);
        let excel = [];
        let doc = {};

        let report_no = reportInfo["CODE"];
        let report_path = reportInfo.REPORT_PATH;
        let report_extension = reportInfo.EXTENSION;
        let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;
        let reportHeader = {};
        var today = new Date();
        reportHeader = {
          USER_ID: that.user.USER_ID,
          FROM_DT: that.selectedFromDate ,
          TO_DT: that.selectedToDate,
          REPORT_DT: String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()
        };
        switch (report_no) {


          case "01": {
            if (report_extension === ".xlsx") {
              excel = [
                //sheet1
                {
                  sheet: 1,
                  insertRange: [
                    { range: "A1:S6", data: reportHeader, dateColumns: ["FROM_DT", "TO_DT"]},//header
                  ],
                  insertRows: [
                    {
                      startRow: 9,
                      proc: "HR_RPT_SEL_1011080_WTA",
                      params: [...p_param],
                      dateColumns: ["JOIN_DT", "START_DT", "END_DT", "TEST_DATE", "REGISTER_DATE", "REGISTER_TIMES"],
                      stringColumns: ["ORG_NM", "GROUP_NM", "EMP_ID","FULL_NAME"],
                    },
                  ],
                },
              ];
            } else {
              let selectedEmp = that.$refs.idGrid.onSelectedData().map((q) => q["PK"]);
              pa = [selectedEmp.join(",")];
              doc = {KEY: "", proc: "HR_RPT_SEL_1011080_WTA", params: [...p_param],};
            }
  
            break;
          }
  
          default:
            report_path = "";
            break;
        }
  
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
    },
    print2: async (that, reportInfo, selecteds)  => {
      // let selectedEmps = selecteds ? selecteds.join(',') : '';
      let p_param = selecteds;
      let excel = [];
      let doc = {};

      let report_no = reportInfo["CODE"];
      let report_path = reportInfo.REPORT_PATH;
      let report_extension = reportInfo.EXTENSION;
      let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;
      let reportHeader = {};
      var today = new Date();
      reportHeader = {
        USER_ID: that.user.USER_ID,
        FROM_DT: that.selectedFromDate ,
        TO_DT: that.selectedToDate,
        REPORT_DT: String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()
      };
      switch (report_no) {


        case "01": {
          if (report_extension === ".xlsx") {
            excel = [
              //sheet1
              {
                sheet: 1,
                insertRange: [
                  { range: "A1:S6", data: reportHeader },//header
                ],
                insertRows: [
                  {
                    startRow: 9,
                    proc: "HR_SEL_1011080_WT_HIS",
                    params: [...p_param],

                    dateColumns: [
                      "JOIN_DT",
                      
                    ],
                    stringColumns: ["ORG_NM", "GROUP_NM", "EMP_ID","FULL_NAME"],
                  },
                ],
              },
            ];
          } else {
            let selectedEmp = that.$refs.idGrid2
              .onSelectedData()
              .map((q) => q["PK"]);
            pa = [selectedEmp.join(",")];
            console.log(pa);
            doc = {
              KEY: "",
              proc: "HR_SEL_1011080_WT_HIS",
              params: [...p_param],
            };
          }

          break;
        }

        default:
          report_path = "";
          break;
      }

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
export default _1011080;